// ============================================================
// NutriPlan IA — Motor de cálculo nutricional
// Fórmula de Mifflin-St Jeor + factores de actividad estándar
// ============================================================

const ACTIVITY_FACTORS = {
  sedentario: { f: 1.2, label: "Sedentario" },
  ligera: { f: 1.375, label: "Actividad ligera" },
  moderada: { f: 1.55, label: "Actividad moderada" },
  alta: { f: 1.725, label: "Actividad alta" },
  muy_activo: { f: 1.9, label: "Muy activo" },
};

const GOALS = {
  perder: { label: "Perder peso", emoji: "📉", adj: -0.18 },
  ganar: { label: "Ganar peso", emoji: "📈", adj: 0.12 },
  musculo: { label: "Ganar masa muscular", emoji: "💪", adj: 0.10 },
  mantener: { label: "Mantener el peso", emoji: "⚖️", adj: 0 },
  saludable: { label: "Alimentación saludable", emoji: "🥗", adj: 0 },
};

function computeNutrition(p) {
  // BMR — Mifflin-St Jeor
  const s = p.sex === "hombre" ? 5 : -161;
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + s;

  // Ajuste por entrenamientos adicionales
  let factor = ACTIVITY_FACTORS[p.activity].f;
  const maintenance = Math.round(bmr * factor);

  // Calorías objetivo
  const goal = GOALS[p.goal];
  let target = Math.round(maintenance * (1 + goal.adj));

  // Si el peso objetivo contradice el objetivo elegido, prioriza el peso objetivo
  const diff = p.targetWeight - p.weight;
  if (p.goal === "perder" && diff > 0) target = Math.round(maintenance * 1.1);
  if ((p.goal === "ganar" || p.goal === "musculo") && diff < 0) target = Math.round(maintenance * 0.85);
  // Límite de seguridad
  target = Math.max(target, p.sex === "hombre" ? 1500 : 1200);

  const delta = target - maintenance;

  // Proteína (g/kg según objetivo)
  let protPerKg = 1.6;
  if (p.goal === "perder") protPerKg = 2.0;
  if (p.goal === "musculo") protPerKg = 2.0;
  if (p.goal === "ganar") protPerKg = 1.8;
  const protein = Math.round(protPerKg * p.weight);

  // Grasas: 27% de las calorías
  const fat = Math.round((target * 0.27) / 9);

  // Carbohidratos: resto
  const carbs = Math.max(0, Math.round((target - protein * 4 - fat * 9) / 4));

  // Agua: 35 ml/kg
  const water = Math.round(p.weight * 35 / 100) / 10; // litros, 1 decimal

  // Ritmo hacia el peso objetivo (7700 kcal ≈ 1 kg)
  let weeks = null, ratePerWeek = null;
  if (Math.abs(diff) > 0.2 && Math.abs(delta) > 50) {
    ratePerWeek = Math.abs(delta) * 7 / 7700; // kg/semana
    weeks = Math.ceil(Math.abs(diff) / ratePerWeek);
  }

  // Fibra y azúcar orientativos
  const fiber = 30;
  const sugarMax = Math.round(target * 0.10 / 4);

  return { bmr: Math.round(bmr), maintenance, target, delta, protein, fat, carbs, water, weeks, ratePerWeek, fiber, sugarMax };
}

// Nombres de las comidas según número de comidas al día
function mealSlots(nMeals) {
  const slots = {
    3: ["Desayuno", "Comida", "Cena"],
    4: ["Desayuno", "Comida", "Merienda", "Cena"],
    5: ["Desayuno", "Media mañana", "Comida", "Merienda", "Cena"],
    6: ["Desayuno", "Media mañana", "Comida", "Merienda", "Cena", "Recena"],
  };
  return slots[nMeals] || slots[4];
}

const MEAL_EMOJI = { "Desayuno": "🌅", "Media mañana": "🍎", "Comida": "🍽️", "Merienda": "🥪", "Cena": "🌙", "Recena": "🌜" };

// Suma los totales de un día del diario
function diaryTotals(diary) {
  const t = { kcal: 0, p: 0, f: 0, c: 0, fib: 0, sug: 0 };
  for (const meal of Object.values(diary)) {
    for (const e of meal) {
      t.kcal += e.kcal; t.p += e.p; t.f += e.f; t.c += e.c;
      t.fib += e.fib || 0; t.sug += e.sug || 0;
    }
  }
  for (const k of Object.keys(t)) t[k] = Math.round(t[k] * 10) / 10;
  t.kcal = Math.round(t.kcal);
  return t;
}

// ============================================================
// Motor de planificación: elige recetas compatibles con el usuario
// ============================================================

function recipeAllowed(r, profile) {
  const diet = profile.dietType;
  if (diet === "vegana" && !r.tags.includes("vgn")) return false;
  if (diet === "vegetariana" && !r.tags.includes("veg") && !r.tags.includes("vgn")) return false;
  if (diet === "sin_gluten" && !r.tags.includes("sg")) return false;
  if (diet === "sin_lactosa" && !r.tags.includes("sl")) return false;

  // Ingredientes prohibidos, alergias, intolerancias y "no me gusta"
  const banned = []
    .concat(profile.dislikes || [], profile.banned || [], profile.allergies || [], profile.intolerances || [])
    .map(x => x.toLowerCase().trim()).filter(Boolean);
  if (banned.length) {
    const text = (r.name + " " + r.ing.map(i => i[0]).join(" ")).toLowerCase();
    for (const b of banned) {
      if (b && text.includes(b)) return false;
    }
  }
  // Tiempo de cocina
  if (profile.cookTime === "poco" && r.time > 20) return false;
  // Presupuesto
  if (profile.budget === "bajo" && r.budget > 2) return false;
  return true;
}

function pickRecipe(meal, profile, exclude = []) {
  let pool = RECIPE_DB.filter(r => r.meal === meal && recipeAllowed(r, profile) && !exclude.includes(r.id));
  // Si hay pocas opciones (dietas restrictivas), las cenas también pueden usar
  // recetas de comida y los snacks recetas de desayuno ligeras
  if (pool.length < 4 && meal === "cena") {
    pool = pool.concat(RECIPE_DB.filter(r => r.meal === "comida" && recipeAllowed(r, profile) && !exclude.includes(r.id)));
  }
  if (pool.length < 4 && meal === "snack") {
    pool = pool.concat(RECIPE_DB.filter(r => r.meal === "desayuno" && r.kcal <= 340 && recipeAllowed(r, profile) && !exclude.includes(r.id)));
  }
  if (!pool.length) pool = RECIPE_DB.filter(r => r.meal === meal && recipeAllowed(r, profile));
  if (!pool.length) pool = RECIPE_DB.filter(r => r.meal === meal);
  return pool[Math.floor(Math.random() * pool.length)];
}

// Genera un día de plan: asigna recetas a los huecos de comida del usuario
function generateDayPlan(profile, nutrition) {
  const slots = mealSlots(profile.mealsPerDay);
  const slotToType = (s) => {
    if (s === "Desayuno") return "desayuno";
    if (s === "Comida") return "comida";
    if (s === "Cena" || s === "Recena") return "cena";
    return "snack";
  };
  const used = [];
  const meals = slots.map(slot => {
    const r = pickRecipe(slotToType(slot), profile, used);
    if (r) used.push(r.id);
    return { slot, recipe: r };
  });
  return meals;
}

function generateWeekPlan(profile, nutrition) {
  const days = [];
  const names = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  let usedRecent = [];
  for (let i = 0; i < 7; i++) {
    const slots = mealSlots(profile.mealsPerDay);
    const slotToType = (s) => {
      if (s === "Desayuno") return "desayuno";
      if (s === "Comida") return "comida";
      if (s === "Cena" || s === "Recena") return "cena";
      return "snack";
    };
    const usedToday = [];
    const meals = slots.map(slot => {
      const r = pickRecipe(slotToType(slot), profile, usedToday.concat(usedRecent));
      if (r) { usedToday.push(r.id); }
      return { slot, recipe: r };
    });
    // Evita repetir las comidas principales del día anterior
    usedRecent = usedToday.slice(0, 4);
    days.push({ name: names[i], meals });
  }
  return days;
}

// Lista de la compra a partir de un plan semanal
function buildShoppingList(plan) {
  const map = {}; // cat -> { name -> count }
  const days = plan.type === "weekly" ? plan.days : [{ meals: plan.days[0].meals }];
  for (const day of days) {
    for (const m of day.meals) {
      if (!m.recipe) continue;
      for (const [name, qty, cat] of m.recipe.ing) {
        const c = SHOP_CATEGORIES.includes(cat) ? cat : "Otros";
        if (!map[c]) map[c] = {};
        if (!map[c][name]) map[c][name] = { count: 0, qty };
        map[c][name].count++;
      }
    }
  }
  return map;
}

// Buscador local + recetas por ingredientes disponibles
function searchLocalFoods(q) {
  q = q.toLowerCase().trim();
  if (!q) return [];
  return FOOD_DB.filter(f => f.n.toLowerCase().includes(q)).slice(0, 12);
}

function recipesByIngredients(list, profile) {
  const wanted = list.map(x => x.toLowerCase().trim()).filter(Boolean);
  const scored = RECIPE_DB
    .filter(r => recipeAllowed(r, profile))
    .map(r => {
      const text = r.ing.map(i => i[0].toLowerCase()).join(" ");
      const hits = wanted.filter(w => text.includes(w)).length;
      return { r, hits };
    })
    .filter(x => x.hits > 0)
    .sort((a, b) => b.hits - a.hits);
  return scored.slice(0, 6);
}

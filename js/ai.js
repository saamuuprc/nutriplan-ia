// ============================================================
// NutriPlan IA — Conexiones externas gratuitas
//  · Open Food Facts: buscador de alimentos y códigos de barras (sin clave)
//  · Google Gemini (nivel gratuito): visión de fotos y recetas generativas
// ============================================================

const OFF_SEARCH = "https://world.openfoodfacts.org/cgi/search.pl";
const OFF_PRODUCT = "https://world.openfoodfacts.org/api/v2/product/";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const AI = {
  // ---------- Open Food Facts ----------
  async searchFoods(query) {
    const url = `${OFF_SEARCH}?search_terms=${encodeURIComponent(query)}&action=process&json=1&page_size=15&fields=product_name,brands,nutriments,serving_size&lc=es&cc=es`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Error de red");
    const data = await res.json();
    return (data.products || [])
      .filter(p => p.product_name && p.nutriments && p.nutriments["energy-kcal_100g"] != null)
      .map(p => ({
        name: p.product_name + (p.brands ? ` (${p.brands.split(",")[0]})` : ""),
        kcal100: p.nutriments["energy-kcal_100g"] || 0,
        p100: p.nutriments.proteins_100g || 0,
        f100: p.nutriments.fat_100g || 0,
        c100: p.nutriments.carbohydrates_100g || 0,
        fib100: p.nutriments.fiber_100g || 0,
        sug100: p.nutriments.sugars_100g || 0,
        serving: p.serving_size || null,
      }));
  },

  async productByBarcode(code) {
    const res = await fetch(`${OFF_PRODUCT}${encodeURIComponent(code)}?fields=product_name,brands,nutriments,serving_size`);
    if (!res.ok) throw new Error("Error de red");
    const data = await res.json();
    if (data.status !== 1 || !data.product) return null;
    const p = data.product;
    const n = p.nutriments || {};
    return {
      name: p.product_name || "Producto sin nombre",
      brand: p.brands ? p.brands.split(",")[0] : "",
      kcal100: n["energy-kcal_100g"] || 0,
      p100: n.proteins_100g || 0,
      f100: n.fat_100g || 0,
      c100: n.carbohydrates_100g || 0,
      fib100: n.fiber_100g || 0,
      sug100: n.sugars_100g || 0,
      serving: p.serving_size || null,
    };
  },

  // ---------- Gemini (requiere clave gratuita del usuario) ----------
  hasKey() { return !!Store.getApiKey(); },

  async gemini(parts, expectJson = true) {
    const key = Store.getApiKey();
    if (!key) throw new Error("NO_KEY");
    const body = {
      contents: [{ parts }],
      generationConfig: expectJson ? { responseMimeType: "application/json", temperature: 0.7 } : { temperature: 0.7 },
    };
    const res = await fetch(`${GEMINI_URL}?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const t = await res.text();
      throw new Error("Error de la API de Gemini: " + res.status + " " + t.slice(0, 200));
    }
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return expectJson ? JSON.parse(text) : text;
  },

  // Reconoce un plato o alimentos a partir de una foto (base64 JPEG)
  async analyzePhoto(base64) {
    const prompt = `Analiza esta fotografía de comida. Identifica el plato o los alimentos visibles y estima la ración fotografiada.
Responde SOLO con JSON con esta forma exacta:
{"name":"nombre del plato en español","ingredients":["ingrediente 1","ingrediente 2"],"grams":350,"kcal":520,"protein":30,"fat":18,"carbs":55,"fiber":6,"sugar":8,"confidence":"alta|media|baja"}
Los valores nutricionales corresponden a la ración completa que se ve en la foto. Si no hay comida en la imagen, responde {"name":null}.`;
    return this.gemini([
      { text: prompt },
      { inline_data: { mime_type: "image/jpeg", data: base64 } },
    ]);
  },

  // Genera una receta con IA (para regenerar o para el generador por ingredientes)
  async generateRecipe({ profile, nutrition, mealType, ingredients, targetKcal }) {
    const banned = [].concat(profile.dislikes || [], profile.banned || [], profile.allergies || [], profile.intolerances || []).filter(Boolean);
    const prompt = `Eres un nutricionista. Crea UNA receta saludable en español.
Contexto del usuario:
- Objetivo: ${GOALS[profile.goal].label}
- Tipo de alimentación: ${profile.dietType}
- Calorías diarias objetivo: ${nutrition.target} kcal
- NUNCA uses estos ingredientes (alergias/prohibidos): ${banned.join(", ") || "ninguno"}
- Tiempo máximo de cocinado: ${profile.cookTime === "poco" ? "20 minutos" : profile.cookTime === "medio" ? "45 minutos" : "sin límite"}
- Presupuesto: ${profile.budget}
${mealType ? `- Tipo de comida: ${mealType}` : ""}
${targetKcal ? `- La receta debe aportar aproximadamente ${targetKcal} kcal por ración.` : ""}
${ingredients?.length ? `- USA principalmente estos ingredientes que el usuario tiene en casa: ${ingredients.join(", ")}` : ""}
Responde SOLO con JSON:
{"name":"...","emoji":"un emoji de comida","time":25,"kcal":500,"p":35,"f":15,"c":55,"ing":[["Ingrediente","cantidad","categoría"]],"steps":["paso 1","paso 2"]}
Las categorías válidas para ingredientes son: Frutas, Verduras, Carnes, Pescados, Lácteos, Cereales, Legumbres, Otros.`;
    return this.gemini([{ text: prompt }]);
  },
};

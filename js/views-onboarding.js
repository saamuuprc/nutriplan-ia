// ============================================================
// NutriPlan IA — Registro y cuestionario inicial
// ============================================================

const Onboarding = {
  step: 0,
  data: {
    email: "", name: "", age: null, sex: "hombre", height: null, weight: null, targetWeight: null,
    goal: null, activity: null, trainingsPerWeek: 3, trainingType: "",
    dislikes: [], banned: [], allergies: [], intolerances: [], dietType: "omnivora",
    mealsPerDay: 4, cookTime: "medio", budget: "medio",
  },

  render() {
    if (this.step === 0) return this.renderSplash();
    const steps = [null, this.stepAccount, this.stepPersonal, this.stepGoal, this.stepActivity, this.stepFood, this.stepHabits, this.stepResults];
    const view = document.getElementById("view");
    view.innerHTML = "";
    view.appendChild(steps[this.step].call(this));
    window.scrollTo(0, 0);
  },

  next() { this.step++; this.render(); },
  back() { this.step--; this.render(); },

  progressBar() {
    const pct = Math.round((this.step / 7) * 100);
    return `<div class="ob-progress"><div style="width:${pct}%"></div></div>`;
  },

  el(html) {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d;
  },

  renderSplash() {
    const view = document.getElementById("view");
    view.innerHTML = `
      <div class="splash">
        <div class="logo">🥗</div>
        <h1>NutriPlan IA</h1>
        <p class="sub">Tu asistente nutricional inteligente. Planes personalizados, seguimiento diario y recetas con IA. 100% gratis.</p>
        <button class="btn" id="start-btn" style="max-width:300px">Empezar 🚀</button>
      </div>`;
    view.querySelector("#start-btn").onclick = () => { this.step = 1; this.render(); };
  },

  // ---------- Paso 1: cuenta ----------
  stepAccount() {
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">👋</span><h1>Crea tu cuenta</h1>
      <p class="sub">Tus datos se guardan de forma segura en tu dispositivo.</p></div>
      <div class="card">
        <label class="field"><span class="lbl">Correo electrónico</span>
          <input type="email" id="ob-email" placeholder="tu@correo.com" value="${this.data.email}"></label>
        <label class="field"><span class="lbl">Contraseña</span>
          <input type="password" id="ob-pass" placeholder="Mínimo 6 caracteres"></label>
      </div>
      <button class="btn" id="ob-next">Continuar</button>
      <p class="sub" style="text-align:center;margin-top:12px">El inicio de sesión con Google llegará en una próxima versión.</p>`);
    d.querySelector("#ob-next").onclick = () => {
      const email = d.querySelector("#ob-email").value.trim();
      const pass = d.querySelector("#ob-pass").value;
      if (!/^\S+@\S+\.\S+$/.test(email)) return UI.toast("Introduce un correo válido");
      if (pass.length < 6) return UI.toast("La contraseña debe tener al menos 6 caracteres");
      this.data.email = email;
      this.next();
    };
    return d;
  },

  // ---------- Paso 2: datos personales ----------
  stepPersonal() {
    const dd = this.data;
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">📋</span><h1>Datos personales</h1>
      <p class="sub">Los necesitamos para calcular tus necesidades energéticas.</p></div>
      <div class="card">
        <label class="field"><span class="lbl">Nombre</span>
          <input type="text" id="ob-name" placeholder="Tu nombre" value="${dd.name}"></label>
        <div class="grid2">
          <label class="field"><span class="lbl">Edad</span>
            <input type="number" id="ob-age" placeholder="Años" min="14" max="99" value="${dd.age ?? ""}"></label>
          <label class="field"><span class="lbl">Sexo</span>
            <select id="ob-sex">
              <option value="hombre" ${dd.sex === "hombre" ? "selected" : ""}>Hombre</option>
              <option value="mujer" ${dd.sex === "mujer" ? "selected" : ""}>Mujer</option>
            </select></label>
        </div>
        <div class="grid2">
          <label class="field"><span class="lbl">Altura (cm)</span>
            <input type="number" id="ob-height" placeholder="175" min="120" max="230" value="${dd.height ?? ""}"></label>
          <label class="field"><span class="lbl">Peso actual (kg)</span>
            <input type="number" id="ob-weight" placeholder="75" min="30" max="300" step="0.1" value="${dd.weight ?? ""}"></label>
        </div>
        <label class="field"><span class="lbl">🎯 Peso objetivo (kg) — dato clave para tu dieta</span>
          <input type="number" id="ob-target" placeholder="70" min="30" max="300" step="0.1" value="${dd.targetWeight ?? ""}"></label>
      </div>
      <div class="grid2">
        <button class="btn ghost" id="ob-back">Atrás</button>
        <button class="btn" id="ob-next">Continuar</button>
      </div>`);
    d.querySelector("#ob-back").onclick = () => this.back();
    d.querySelector("#ob-next").onclick = () => {
      const name = d.querySelector("#ob-name").value.trim();
      const age = +d.querySelector("#ob-age").value;
      const height = +d.querySelector("#ob-height").value;
      const weight = +d.querySelector("#ob-weight").value;
      const target = +d.querySelector("#ob-target").value;
      if (!name) return UI.toast("Escribe tu nombre");
      if (!age || age < 14 || age > 99) return UI.toast("Introduce una edad válida");
      if (!height || height < 120) return UI.toast("Introduce una altura válida en cm");
      if (!weight || weight < 30) return UI.toast("Introduce un peso válido en kg");
      if (!target || target < 30) return UI.toast("El peso objetivo es obligatorio");
      Object.assign(dd, { name, age, height, weight, targetWeight: target, sex: d.querySelector("#ob-sex").value });
      this.next();
    };
    return d;
  },

  // ---------- Paso 3: objetivo ----------
  stepGoal() {
    const opts = Object.entries(GOALS).map(([k, g]) =>
      `<button class="optcard ${this.data.goal === k ? "on" : ""}" data-goal="${k}">
        <span class="emoji">${g.emoji}</span><span>${g.label}</span></button>`).join("");
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">🎯</span><h1>¿Cuál es tu objetivo?</h1></div>
      <div class="optlist">${opts}</div>
      <div class="grid2" style="margin-top:16px">
        <button class="btn ghost" id="ob-back">Atrás</button>
        <button class="btn" id="ob-next">Continuar</button>
      </div>`);
    d.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => {
      this.data.goal = b.dataset.goal;
      d.querySelectorAll("[data-goal]").forEach(x => x.classList.toggle("on", x === b));
    });
    d.querySelector("#ob-back").onclick = () => this.back();
    d.querySelector("#ob-next").onclick = () => {
      if (!this.data.goal) return UI.toast("Elige un objetivo");
      this.next();
    };
    return d;
  },

  // ---------- Paso 4: actividad ----------
  stepActivity() {
    const descs = {
      sedentario: "Trabajo de oficina, poco movimiento",
      ligera: "Caminatas o ejercicio suave 1-2 días",
      moderada: "Ejercicio 3-4 días por semana",
      alta: "Ejercicio intenso 5-6 días por semana",
      muy_activo: "Ejercicio diario intenso o trabajo físico",
    };
    const opts = Object.entries(ACTIVITY_FACTORS).map(([k, a]) =>
      `<button class="optcard ${this.data.activity === k ? "on" : ""}" data-act="${k}">
        <span class="emoji">${{ sedentario: "🛋️", ligera: "🚶", moderada: "🏃", alta: "🏋️", muy_activo: "🔥" }[k]}</span>
        <span>${a.label}<small>${descs[k]}</small></span></button>`).join("");
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">🏃</span><h1>Actividad física</h1></div>
      <div class="optlist">${opts}</div>
      <div class="card" style="margin-top:16px">
        <div class="grid2">
          <label class="field"><span class="lbl">Entrenamientos/semana</span>
            <input type="number" id="ob-trains" min="0" max="14" value="${this.data.trainingsPerWeek}"></label>
          <label class="field"><span class="lbl">Tipo de entrenamiento</span>
            <select id="ob-traintype">
              <option value="">Ninguno</option>
              <option value="fuerza">Fuerza / pesas</option>
              <option value="cardio">Cardio / running</option>
              <option value="mixto">Mixto</option>
              <option value="deporte">Deporte de equipo</option>
              <option value="otro">Otro</option>
            </select></label>
        </div>
      </div>
      <div class="grid2">
        <button class="btn ghost" id="ob-back">Atrás</button>
        <button class="btn" id="ob-next">Continuar</button>
      </div>`);
    d.querySelector("#ob-traintype").value = this.data.trainingType;
    d.querySelectorAll("[data-act]").forEach(b => b.onclick = () => {
      this.data.activity = b.dataset.act;
      d.querySelectorAll("[data-act]").forEach(x => x.classList.toggle("on", x === b));
    });
    d.querySelector("#ob-back").onclick = () => this.back();
    d.querySelector("#ob-next").onclick = () => {
      if (!this.data.activity) return UI.toast("Elige tu nivel de actividad");
      this.data.trainingsPerWeek = +d.querySelector("#ob-trains").value || 0;
      this.data.trainingType = d.querySelector("#ob-traintype").value;
      this.next();
    };
    return d;
  },

  // ---------- Paso 5: alimentación ----------
  stepFood() {
    const diets = [
      ["omnivora", "🍽️ Omnívora"], ["vegetariana", "🥚 Vegetariana"], ["vegana", "🌱 Vegana"],
      ["sin_gluten", "🌾 Sin gluten"], ["sin_lactosa", "🥛 Sin lactosa"], ["otra", "✳️ Otra"],
    ];
    const tagInput = (id, label, hint, list) => `
      <label class="field"><span class="lbl">${label}</span>
        <div class="row"><input type="text" id="${id}-in" placeholder="${hint}">
        <button class="btn small secondary" id="${id}-add" style="flex-shrink:0">Añadir</button></div>
        <div class="chips" id="${id}-chips" style="margin-top:8px">${list.map(x => `<button class="chip removable" data-v="${x}">${x} ✕</button>`).join("")}</div>
      </label>`;
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">🥦</span><h1>Tu alimentación</h1>
      <p class="sub">La IA nunca usará los ingredientes que marques aquí.</p></div>
      <div class="card">
        <span class="lbl" style="display:block;font-weight:700;font-size:.85rem;margin-bottom:8px">Tipo de alimentación</span>
        <div class="chips" id="ob-diets">${diets.map(([k, l]) => `<button class="chip ${this.data.dietType === k ? "on" : ""}" data-diet="${k}">${l}</button>`).join("")}</div>
      </div>
      <div class="card">
        ${tagInput("dislike", "🙅 Ingredientes que no te gustan", "Ej: brócoli", this.data.dislikes)}
        ${tagInput("banned", "🚫 Ingredientes que NUNCA deben aparecer", "Ej: cerdo", this.data.banned)}
        ${tagInput("allergy", "⚠️ Alergias", "Ej: frutos secos", this.data.allergies)}
        ${tagInput("intol", "😣 Intolerancias", "Ej: lactosa", this.data.intolerances)}
      </div>
      <div class="grid2">
        <button class="btn ghost" id="ob-back">Atrás</button>
        <button class="btn" id="ob-next">Continuar</button>
      </div>`);

    d.querySelectorAll("[data-diet]").forEach(b => b.onclick = () => {
      this.data.dietType = b.dataset.diet;
      d.querySelectorAll("[data-diet]").forEach(x => x.classList.toggle("on", x === b));
    });

    const wire = (id, arr) => {
      const refresh = () => {
        d.querySelector(`#${id}-chips`).innerHTML = arr.map(x => `<button class="chip removable" data-v="${x}">${x} ✕</button>`).join("");
        d.querySelectorAll(`#${id}-chips .chip`).forEach(c => c.onclick = () => {
          arr.splice(arr.indexOf(c.dataset.v), 1); refresh();
        });
      };
      const add = () => {
        const v = d.querySelector(`#${id}-in`).value.trim().toLowerCase();
        if (v && !arr.includes(v)) { arr.push(v); d.querySelector(`#${id}-in`).value = ""; refresh(); }
      };
      d.querySelector(`#${id}-add`).onclick = add;
      d.querySelector(`#${id}-in`).onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } };
      refresh();
    };
    wire("dislike", this.data.dislikes);
    wire("banned", this.data.banned);
    wire("allergy", this.data.allergies);
    wire("intol", this.data.intolerances);

    d.querySelector("#ob-back").onclick = () => this.back();
    d.querySelector("#ob-next").onclick = () => this.next();
    return d;
  },

  // ---------- Paso 6: hábitos ----------
  stepHabits() {
    const d = this.el(`
      ${this.progressBar()}
      <div class="ob-head"><span class="big-emoji">⏰</span><h1>Tus hábitos</h1></div>
      <div class="card">
        <label class="field"><span class="lbl">Comidas al día</span>
          <select id="ob-meals">
            ${[3, 4, 5, 6].map(n => `<option value="${n}" ${this.data.mealsPerDay === n ? "selected" : ""}>${n} comidas (${mealSlots(n).join(", ")})</option>`).join("")}
          </select></label>
        <label class="field"><span class="lbl">Tiempo disponible para cocinar</span>
          <select id="ob-cook">
            <option value="poco" ${this.data.cookTime === "poco" ? "selected" : ""}>Poco (menos de 20 min)</option>
            <option value="medio" ${this.data.cookTime === "medio" ? "selected" : ""}>Medio (20-45 min)</option>
            <option value="mucho" ${this.data.cookTime === "mucho" ? "selected" : ""}>Sin prisa (más de 45 min)</option>
          </select></label>
        <label class="field"><span class="lbl">Presupuesto para alimentación</span>
          <select id="ob-budget">
            <option value="bajo" ${this.data.budget === "bajo" ? "selected" : ""}>Ajustado 💶</option>
            <option value="medio" ${this.data.budget === "medio" ? "selected" : ""}>Medio 💶💶</option>
            <option value="alto" ${this.data.budget === "alto" ? "selected" : ""}>Alto 💶💶💶</option>
          </select></label>
      </div>
      <div class="grid2">
        <button class="btn ghost" id="ob-back">Atrás</button>
        <button class="btn" id="ob-next">Ver mi evaluación ✨</button>
      </div>`);
    d.querySelector("#ob-back").onclick = () => this.back();
    d.querySelector("#ob-next").onclick = () => {
      this.data.mealsPerDay = +d.querySelector("#ob-meals").value;
      this.data.cookTime = d.querySelector("#ob-cook").value;
      this.data.budget = d.querySelector("#ob-budget").value;
      this.next();
    };
    return d;
  },

  // ---------- Paso 7: evaluación nutricional ----------
  stepResults() {
    const n = computeNutrition(this.data);
    const g = GOALS[this.data.goal];
    const diff = this.data.targetWeight - this.data.weight;
    const deltaTxt = n.delta === 0
      ? "Sin déficit ni superávit: mantenimiento"
      : n.delta < 0 ? `Déficit de ${Math.abs(n.delta)} kcal/día` : `Superávit de ${n.delta} kcal/día`;
    const rhythm = n.weeks
      ? `A un ritmo de ~${(n.ratePerWeek).toFixed(2)} kg/semana alcanzarás tu peso objetivo (${this.data.targetWeight} kg) en unas <b>${n.weeks} semanas</b> 🎉`
      : `Tu plan está enfocado en ${g.label.toLowerCase()} manteniendo tu peso actual.`;

    const d = this.el(`
      <div class="ob-head" style="margin-top:20px"><span class="big-emoji">📊</span><h1>Tu evaluación nutricional</h1>
      <p class="sub">Hola ${this.data.name}, este es tu plan base calculado por la IA.</p></div>

      <div class="card" style="text-align:center">
        <p class="sub">Calorías diarias recomendadas</p>
        <div style="font-size:2.6rem;font-weight:800;color:var(--green-dark)">${n.target} <span style="font-size:1.1rem">kcal</span></div>
        <span class="badge">${deltaTxt}</span>
        <div class="divider"></div>
        <div class="stat-tiles">
          <div class="stat-tile"><div class="v">${n.maintenance}</div><div class="k">kcal mantenimiento</div></div>
          <div class="stat-tile"><div class="v">${n.bmr}</div><div class="k">kcal metabolismo basal</div></div>
          <div class="stat-tile"><div class="v">${n.water} L</div><div class="k">agua al día</div></div>
        </div>
      </div>

      <div class="card">
        <h2>Macronutrientes diarios</h2>
        <div class="stat-tiles">
          <div class="stat-tile"><div class="v">${n.protein} g</div><div class="k">Proteínas 🍗</div></div>
          <div class="stat-tile"><div class="v">${n.fat} g</div><div class="k">Grasas 🥑</div></div>
          <div class="stat-tile"><div class="v">${n.carbs} g</div><div class="k">Carbohidratos 🍚</div></div>
        </div>
      </div>

      <div class="tip-card"><div class="t">${g.emoji} Ritmo estimado</div><p>${rhythm}</p></div>

      <button class="btn" id="ob-finish">Empezar a usar NutriPlan 🥗</button>`);

    d.querySelector("#ob-finish").onclick = () => {
      const profile = { ...this.data, createdAt: todayStr() };
      Store.setProfile(profile);
      Store.addProgress({ date: todayStr(), weight: this.data.weight });
      App.go("home");
    };
    return d;
  },
};

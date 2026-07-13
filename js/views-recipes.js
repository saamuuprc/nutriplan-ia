// ============================================================
// NutriPlan IA — Generador de recetas
//   Modo 1: con los ingredientes que tienes en casa
//   Modo 2: recetas propuestas según tu plan nutricional
// ============================================================

const RecipesView = {
  mode: 1,
  pantry: [],
  results: [],

  render() {
    const view = document.getElementById("view");
    view.innerHTML = `
      <h1 style="margin-bottom:4px">🍳 Recetas</h1>
      <p class="sub" style="margin-bottom:14px">Recetas saludables adaptadas a tus preferencias y alergias.</p>
      <div class="grid2" style="margin-bottom:14px">
        <button class="btn ${this.mode === 1 ? "" : "secondary"}" id="mode1">🧺 Con lo que tengo</button>
        <button class="btn ${this.mode === 2 ? "" : "secondary"}" id="mode2">🎯 Para mi plan</button>
      </div>
      <div id="rec-body"></div>`;
    view.querySelector("#mode1").onclick = () => { this.mode = 1; this.render(); };
    view.querySelector("#mode2").onclick = () => { this.mode = 2; this.render(); };

    const body = view.querySelector("#rec-body");
    if (this.mode === 1) this.renderMode1(body);
    else this.renderMode2(body);
  },

  // ---------- Modo 1: ingredientes en casa ----------
  renderMode1(body) {
    body.innerHTML = `
      <div class="card">
        <span class="lbl" style="display:block;font-weight:700;font-size:.85rem;margin-bottom:8px">¿Qué tienes en la nevera?</span>
        <div class="row">
          <input type="text" id="pantry-in" placeholder="Ej: pollo, arroz, cebolla…">
          <button class="btn small secondary" id="pantry-add" style="flex-shrink:0">Añadir</button>
        </div>
        <div class="chips" id="pantry-chips" style="margin-top:10px"></div>
        <button class="btn" id="pantry-gen" style="margin-top:14px">✨ Generar recetas</button>
      </div>
      <div id="pantry-results"></div>`;

    const refresh = () => {
      body.querySelector("#pantry-chips").innerHTML =
        this.pantry.map(x => `<button class="chip removable" data-v="${x}">${x} ✕</button>`).join("");
      body.querySelectorAll("#pantry-chips .chip").forEach(c => c.onclick = () => {
        this.pantry.splice(this.pantry.indexOf(c.dataset.v), 1); refresh();
      });
    };
    const add = () => {
      const inEl = body.querySelector("#pantry-in");
      const v = inEl.value.trim().toLowerCase();
      if (v && !this.pantry.includes(v)) { this.pantry.push(v); inEl.value = ""; refresh(); }
    };
    body.querySelector("#pantry-add").onclick = add;
    body.querySelector("#pantry-in").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); add(); } };
    refresh();

    body.querySelector("#pantry-gen").onclick = async () => {
      if (!this.pantry.length) return UI.toast("Añade al menos un ingrediente");
      const profile = Store.getProfile();
      const resultsDiv = body.querySelector("#pantry-results");
      const local = recipesByIngredients(this.pantry, profile);

      resultsDiv.innerHTML = "";
      if (local.length) {
        resultsDiv.insertAdjacentHTML("beforeend", `<h2 style="margin:6px 0 10px">Recetas encontradas</h2>`);
        local.forEach(({ r, hits }) => resultsDiv.appendChild(this.recipeCard(r, `Usa ${hits} de tus ingredientes`)));
      }

      // Con IA generativa: crea una receta nueva a medida
      if (AI.hasKey()) {
        const holder = document.createElement("div");
        holder.innerHTML = `<div style="text-align:center;padding:14px"><span class="spin dark"></span><p class="sub" style="margin-top:8px">La IA está creando una receta con tus ingredientes…</p></div>`;
        resultsDiv.appendChild(holder);
        try {
          const n = computeNutrition(profile);
          const g = await AI.generateRecipe({ profile, nutrition: n, ingredients: this.pantry });
          holder.innerHTML = `<h2 style="margin:14px 0 10px">✨ Creada por IA para ti</h2>`;
          holder.appendChild(this.recipeCard({
            id: "ai" + Date.now(), name: g.name, emoji: g.emoji || "🍽️", meal: "comida",
            time: g.time || 25, kcal: Math.round(g.kcal), p: Math.round(g.p), f: Math.round(g.f), c: Math.round(g.c),
            tags: [], budget: 2, ing: g.ing || [], steps: g.steps || [],
          }, "Receta exclusiva generada por IA"));
        } catch {
          holder.innerHTML = local.length ? "" : `<p class="sub" style="text-align:center;padding:10px">⚠️ No se pudo contactar con la IA. Revisa tu clave en Perfil.</p>`;
        }
      } else if (!local.length) {
        resultsDiv.innerHTML = `<div class="empty"><span class="e">🤷</span>
          <p>No hay recetas locales con esos ingredientes.</p>
          <p class="sub" style="margin-top:8px">💡 Añade tu clave gratuita de IA en <b>Perfil</b> para que la IA invente recetas con cualquier ingrediente.</p></div>`;
      } else if (!AI.hasKey()) {
        resultsDiv.insertAdjacentHTML("beforeend",
          `<p class="sub" style="text-align:center;padding:8px">💡 Con una clave de IA (Perfil) también se generan recetas nuevas e ilimitadas.</p>`);
      }
    };
  },

  // ---------- Modo 2: propuestas para tu plan ----------
  renderMode2(body) {
    const profile = Store.getProfile();
    const n = computeNutrition(profile);
    const slots = mealSlots(profile.mealsPerDay);

    body.innerHTML = `
      <p class="sub" style="margin-bottom:12px">Sugerencias compatibles con tu objetivo de <b>${n.target} kcal</b> y tus preferencias:</p>
      <div id="m2-list"></div>
      <button class="btn secondary" id="m2-more" style="margin-top:6px">🔄 Ver otras propuestas</button>`;

    const listDiv = body.querySelector("#m2-list");
    const fill = () => {
      listDiv.innerHTML = "";
      const used = [];
      const types = ["desayuno", "comida", "cena", "snack"];
      const labels = { desayuno: "Para desayunar", comida: "Para comer", cena: "Para cenar", snack: "Para picar" };
      types.forEach(tp => {
        const r = pickRecipe(tp, profile, used);
        if (r) { used.push(r.id); listDiv.appendChild(this.recipeCard(r, labels[tp])); }
      });
    };
    fill();
    body.querySelector("#m2-more").onclick = fill;
  },

  // ---------- Tarjeta de receta reutilizable ----------
  recipeCard(r, subtitle) {
    const div = document.createElement("div");
    div.className = "plan-meal";
    div.innerHTML = `
      <div class="pm-head">
        <div class="pm-emoji">${r.emoji}</div>
        <div class="pm-info">
          <div class="type">${subtitle || ""}</div>
          <div class="name">${r.name}</div>
          <div class="meta">⏱️ ${r.time} min · 🔥 ${r.kcal} kcal · P ${r.p} g</div>
        </div>
        <span class="expand-arrow">▾</span>
      </div>
      <div class="pm-body hidden">
        <h4>🛒 Ingredientes</h4>
        <ul>${r.ing.map(i => `<li>${i[0]} — ${i[1]}</li>`).join("")}</ul>
        <h4>👨‍🍳 Elaboración</h4>
        <ol>${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>
        <div class="macros-inline">
          <span>🔥 ${r.kcal} kcal</span><span>P ${r.p} g</span><span>G ${r.f} g</span><span>H ${r.c} g</span>
        </div>
        <button class="btn small" style="margin-top:12px" data-add>➕ Añadir al diario de hoy</button>
      </div>`;
    div.querySelector(".pm-head").onclick = () => {
      div.querySelector(".pm-body").classList.toggle("hidden");
      div.querySelector(".expand-arrow").textContent = div.querySelector(".pm-body").classList.contains("hidden") ? "▾" : "▴";
    };
    div.querySelector("[data-add]").onclick = (ev) => {
      ev.stopPropagation();
      const profile = Store.getProfile();
      const slots = mealSlots(profile.mealsPerDay);
      const slot = r.meal === "desayuno" ? "Desayuno" : r.meal === "comida" ? "Comida" : r.meal === "cena" ? "Cena" : (slots.includes("Merienda") ? "Merienda" : slots[1]);
      Store.addEntry(todayStr(), slot, { name: r.name, grams: 0, kcal: r.kcal, p: r.p, f: r.f, c: r.c, fib: 0, sug: 0 });
      UI.toast(`✅ ${r.name} añadido a ${slot}`);
    };
    return div;
  },
};

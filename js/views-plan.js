// ============================================================
// NutriPlan IA — Planificador inteligente + lista de la compra
// ============================================================

const PlanView = {
  activeDay: 0,
  tab: "plan", // plan | shopping

  render() {
    const view = document.getElementById("view");
    const plan = Store.getPlan();

    view.innerHTML = `
      <h1 style="margin-bottom:4px">✨ Plan IA</h1>
      <p class="sub" style="margin-bottom:14px">Menús generados según tu perfil, alergias y objetivo.</p>
      <div class="grid2" style="margin-bottom:14px">
        <button class="btn ${this.tab === "plan" ? "" : "secondary"}" id="tab-plan">🍽️ Mi plan</button>
        <button class="btn ${this.tab === "shopping" ? "" : "secondary"}" id="tab-shop">🛒 Lista compra</button>
      </div>
      <div id="plan-body"></div>`;

    view.querySelector("#tab-plan").onclick = () => { this.tab = "plan"; this.render(); };
    view.querySelector("#tab-shop").onclick = () => { this.tab = "shopping"; this.render(); };

    const body = view.querySelector("#plan-body");
    if (this.tab === "shopping") return this.renderShopping(body, plan);
    this.renderPlan(body, plan);
  },

  renderPlan(body, plan) {
    if (!plan) {
      body.innerHTML = `
        <div class="empty"><span class="e">🤖</span>
        <p style="margin-bottom:16px">Todavía no tienes un plan. Genera uno adaptado a ti en un segundo.</p></div>
        <div class="grid2">
          <button class="btn" id="gen-day">📅 Plan diario</button>
          <button class="btn secondary" id="gen-week">🗓️ Plan semanal</button>
        </div>`;
    } else {
      const isWeek = plan.type === "weekly";
      const dayTabs = isWeek
        ? `<div class="day-tabs">${plan.days.map((d, i) =>
            `<button class="${i === this.activeDay ? "on" : ""}" data-day="${i}">${d.name.slice(0, 3)}</button>`).join("")}</div>`
        : "";
      const day = plan.days[Math.min(this.activeDay, plan.days.length - 1)];
      const totalK = day.meals.reduce((s, m) => s + (m.recipe?.kcal || 0), 0);
      const totalP = day.meals.reduce((s, m) => s + (m.recipe?.p || 0), 0);

      body.innerHTML = `
        ${dayTabs}
        <div class="row between" style="margin-bottom:10px">
          <span class="badge">Total: ~${totalK} kcal · ${totalP} g proteína</span>
        </div>
        <div id="plan-meals"></div>
        <div class="grid2" style="margin-top:10px">
          <button class="btn secondary" id="gen-day">🔄 Nuevo plan diario</button>
          <button class="btn secondary" id="gen-week">🔄 Nuevo plan semanal</button>
        </div>`;

      const mealsDiv = body.querySelector("#plan-meals");
      day.meals.forEach((m, mi) => mealsDiv.appendChild(this.mealCard(m, mi)));
      body.querySelectorAll("[data-day]").forEach(b => b.onclick = () => { this.activeDay = +b.dataset.day; this.render(); });
    }

    body.querySelector("#gen-day").onclick = () => this.generate("daily");
    body.querySelector("#gen-week").onclick = () => this.generate("weekly");
  },

  generate(type) {
    const profile = Store.getProfile();
    const n = computeNutrition(profile);
    const plan = type === "daily"
      ? { type, createdAt: todayStr(), days: [{ name: "Hoy", meals: generateDayPlan(profile, n) }] }
      : { type, createdAt: todayStr(), days: generateWeekPlan(profile, n) };
    Store.setPlan(plan);
    Store.setShopChecked({});
    this.activeDay = 0;
    this.tab = "plan";
    UI.toast(type === "daily" ? "✨ Plan diario generado" : "✨ Plan semanal generado");
    this.render();
  },

  mealCard(m, mi) {
    const div = document.createElement("div");
    div.className = "plan-meal";
    if (!m.recipe) {
      div.innerHTML = `<div class="pm-head"><div class="pm-info"><div class="name">Sin receta compatible para ${m.slot}</div></div></div>`;
      return div;
    }
    const r = m.recipe;
    div.innerHTML = `
      <div class="pm-head">
        <div class="pm-emoji">${r.emoji}</div>
        <div class="pm-info">
          <div class="type">${m.slot}</div>
          <div class="name">${r.name}</div>
          <div class="meta">⏱️ ${r.time} min · 🔥 ${r.kcal} kcal</div>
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
        <div class="grid2" style="margin-top:12px">
          <button class="btn small secondary regen">🔄 Regenerar</button>
          <button class="btn small add-diary">➕ Al diario</button>
        </div>
      </div>`;

    div.querySelector(".pm-head").onclick = () => {
      div.querySelector(".pm-body").classList.toggle("hidden");
      div.querySelector(".expand-arrow").textContent = div.querySelector(".pm-body").classList.contains("hidden") ? "▾" : "▴";
    };

    div.querySelector(".regen").onclick = async (ev) => {
      ev.stopPropagation();
      const profile = Store.getProfile();
      const plan = Store.getPlan();
      const day = plan.days[Math.min(this.activeDay, plan.days.length - 1)];
      const usedIds = day.meals.map(x => x.recipe?.id).filter(Boolean);

      // Con clave de Gemini: receta generada de verdad por IA; si no, otra de la base local
      if (AI.hasKey()) {
        const btn = ev.target;
        btn.innerHTML = `<span class="spin"></span>`;
        try {
          const n = computeNutrition(profile);
          const slotType = r.meal;
          const g = await AI.generateRecipe({ profile, nutrition: n, mealType: m.slot, targetKcal: r.kcal });
          day.meals[mi].recipe = {
            id: "ai" + Date.now(), name: g.name, meal: slotType, emoji: g.emoji || "🍽️",
            time: g.time || 20, kcal: Math.round(g.kcal), p: Math.round(g.p), f: Math.round(g.f), c: Math.round(g.c),
            tags: [], budget: 2, ing: g.ing || [], steps: g.steps || [],
          };
          Store.setPlan(plan);
          UI.toast("✨ Receta creada por IA");
          this.render();
          return;
        } catch (e) {
          UI.toast("⚠️ Error de IA, usando receta local");
        }
      }
      const newR = pickRecipe(r.meal, profile, usedIds);
      day.meals[mi].recipe = newR;
      Store.setPlan(plan);
      UI.toast("🔄 Receta cambiada");
      this.render();
    };

    div.querySelector(".add-diary").onclick = (ev) => {
      ev.stopPropagation();
      Store.addEntry(todayStr(), m.slot, {
        name: r.name, grams: 0, kcal: r.kcal, p: r.p, f: r.f, c: r.c, fib: 0, sug: 0,
      });
      UI.toast(`✅ ${r.name} añadido al diario de hoy`);
    };
    return div;
  },

  // ---------- Lista de la compra ----------
  renderShopping(body, plan) {
    if (!plan) {
      body.innerHTML = `<div class="empty"><span class="e">🛒</span><p>Genera primero un plan para crear tu lista de la compra automáticamente.</p></div>`;
      return;
    }
    const list = buildShoppingList(plan);
    const checked = Store.getShopChecked();
    let html = `<p class="sub" style="margin-bottom:12px">Generada a partir de tu ${plan.type === "weekly" ? "plan semanal" : "plan diario"}. Marca lo que ya tengas.</p>`;

    for (const cat of SHOP_CATEGORIES) {
      if (!list[cat]) continue;
      const items = Object.entries(list[cat]).map(([name, info]) => {
        const key = cat + "|" + name;
        const done = checked[key];
        return `<div class="shop-item ${done ? "done" : ""}" data-key="${key}">
          <input type="checkbox" ${done ? "checked" : ""}>
          <span style="flex:1">${name}</span>
          <span class="sub">${info.count > 1 ? "×" + info.count : info.qty}</span>
        </div>`;
      }).join("");
      html += `<div class="shop-cat"><h3>${SHOP_CAT_EMOJI[cat]} ${cat}</h3>${items}</div>`;
    }
    body.innerHTML = html;

    body.querySelectorAll(".shop-item").forEach(el => el.onclick = () => {
      const key = el.dataset.key;
      const c = Store.getShopChecked();
      c[key] = !c[key];
      Store.setShopChecked(c);
      el.classList.toggle("done", c[key]);
      el.querySelector("input").checked = c[key];
    });
  },
};

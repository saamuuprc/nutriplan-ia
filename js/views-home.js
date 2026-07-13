// ============================================================
// NutriPlan IA — Pantalla de inicio
// ============================================================

const HomeView = {
  render() {
    const profile = Store.getProfile();
    const n = computeNutrition(profile);
    const diary = Store.getDiary(todayStr());
    const t = diaryTotals(diary);
    const remaining = Math.max(0, n.target - t.kcal);
    const pct = Math.min(100, Math.round((t.kcal / n.target) * 100));

    // Progreso hacia peso objetivo
    const prog = Store.getProgress();
    const startW = prog.length ? prog[0].weight : profile.weight;
    const currentW = prog.length ? prog[prog.length - 1].weight : profile.weight;
    const targetW = profile.targetWeight;
    let wPct = 0;
    if (Math.abs(targetW - startW) > 0.1) {
      wPct = Math.round(((startW - currentW) / (startW - targetW)) * 100);
      wPct = Math.max(0, Math.min(100, wPct));
    } else wPct = 100;

    const tips = AI_TIPS[profile.goal] || AI_TIPS.saludable;
    const tip = tips[new Date().getDate() % tips.length];
    const water = Store.getWater(todayStr());

    const ring = (pctv) => {
      const r = 74, circ = 2 * Math.PI * r;
      const off = circ * (1 - pctv / 100);
      return `<svg width="170" height="170" viewBox="0 0 170 170">
        <circle cx="85" cy="85" r="${r}" fill="none" stroke="var(--border)" stroke-width="13"/>
        <circle cx="85" cy="85" r="${r}" fill="none" stroke="${pctv > 100 ? "var(--orange)" : "var(--green)"}" stroke-width="13"
          stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off}"/>
      </svg>`;
    };

    const macroBar = (label, val, max, color) => {
      const p = Math.min(100, Math.round((val / max) * 100));
      return `<div class="macro-bar">
        <div class="row"><span>${label}</span><span>${Math.round(val)} / ${max} g</span></div>
        <div class="track"><div class="fill" style="width:${p}%;background:${color}"></div></div>
      </div>`;
    };

    const view = document.getElementById("view");
    view.innerHTML = `
      <div class="row between" style="margin-bottom:16px">
        <div><h1>Hola, ${profile.name} 👋</h1><p class="sub">${fmtDate(todayStr())} · Objetivo: ${GOALS[profile.goal].label}</p></div>
      </div>

      <div class="card" style="text-align:center">
        <div class="ring-wrap">${ring(pct)}
          <div class="ring-center">
            <div class="big">${remaining}</div>
            <div class="lbl">kcal restantes</div>
          </div>
        </div>
        <div class="stat-tiles" style="margin-top:14px">
          <div class="stat-tile"><div class="v">${t.kcal}</div><div class="k">consumidas</div></div>
          <div class="stat-tile"><div class="v">${n.target}</div><div class="k">objetivo</div></div>
          <div class="stat-tile"><div class="v">${pct}%</div><div class="k">del día</div></div>
        </div>
      </div>

      <div class="card">
        <h2>Macronutrientes</h2>
        ${macroBar("🍗 Proteínas", t.p, n.protein, "var(--blue)")}
        ${macroBar("🥑 Grasas", t.f, n.fat, "var(--orange)")}
        ${macroBar("🍚 Carbohidratos", t.c, n.carbs, "var(--purple)")}
      </div>

      <div class="card">
        <div class="row between">
          <h2 style="margin:0">💧 Agua</h2>
          <span class="sub">${(water * 0.25).toFixed(2)} / ${n.water} L</span>
        </div>
        <div class="chips" style="margin-top:10px" id="water-glasses"></div>
      </div>

      <div class="card">
        <h2>🎯 Progreso hacia tu peso objetivo</h2>
        <div class="row between" style="font-size:.85rem;font-weight:700;margin-bottom:6px">
          <span>${currentW} kg</span><span class="sub">meta: ${targetW} kg</span>
        </div>
        <div class="macro-bar"><div class="track" style="height:12px"><div class="fill" style="width:${wPct}%;background:var(--green);height:12px"></div></div></div>
        <p class="sub">${wPct >= 100 ? "🎉 ¡Has alcanzado tu peso objetivo!" : `Has completado el ${wPct}% del camino. ¡Sigue así!`}</p>
      </div>

      <div class="tip-card"><div class="t">🤖 Consejo de tu IA nutricional</div><p>${tip}</p></div>

      <button class="btn" id="quick-add">➕ Registrar una comida</button>
    `;

    // Vasos de agua
    const glassesDiv = view.querySelector("#water-glasses");
    const totalGlasses = Math.ceil(n.water / 0.25);
    for (let i = 0; i < totalGlasses; i++) {
      const b = document.createElement("button");
      b.className = "chip" + (i < water ? " on" : "");
      b.textContent = "🥛";
      b.onclick = () => { Store.setWater(todayStr(), i < water ? i : i + 1); this.render(); };
      glassesDiv.appendChild(b);
    }

    view.querySelector("#quick-add").onclick = () => App.go("diary");
  },
};

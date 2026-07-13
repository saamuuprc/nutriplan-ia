// ============================================================
// NutriPlan IA — Diario de alimentación
// 5 formas de registrar: buscar, recientes, favoritos, código de barras, cámara IA
// ============================================================

const DiaryView = {
  date: null,
  activeMeal: null,

  render() {
    if (!this.date) this.date = todayStr();
    const profile = Store.getProfile();
    const n = computeNutrition(profile);
    const diary = Store.getDiary(this.date);
    const t = diaryTotals(diary);
    const slots = mealSlots(profile.mealsPerDay);

    const mealHtml = slots.map(slot => {
      const entries = diary[slot] || [];
      const mealKcal = Math.round(entries.reduce((s, e) => s + e.kcal, 0));
      const items = entries.map(e => `
        <div class="food-item">
          <div><div class="name">${e.name}</div><div class="detail">${e.grams ? e.grams + " g · " : ""}P ${e.p} · G ${e.f} · H ${e.c}</div></div>
          <div class="row"><span class="kcal">${Math.round(e.kcal)} kcal</span>
          <button class="del" data-meal="${slot}" data-id="${e.id}">🗑️</button></div>
        </div>`).join("");
      return `
        <div class="meal-section">
          <div class="meal-head">
            <h3>${MEAL_EMOJI[slot] || "🍽️"} ${slot}</h3>
            <div class="row"><span class="kcal">${mealKcal} kcal</span>
            <button class="btn small secondary" data-add-meal="${slot}">＋ Añadir</button></div>
          </div>
          ${items || `<p class="sub" style="padding:0 4px">Nada registrado todavía.</p>`}
        </div>`;
    }).join("");

    const view = document.getElementById("view");
    view.innerHTML = `
      <h1 style="margin-bottom:12px">📔 Diario</h1>
      <div class="date-nav">
        <button id="d-prev">‹</button>
        <span class="d">${fmtDate(this.date)}</span>
        <button id="d-next">›</button>
      </div>

      <div class="card">
        <div class="row between" style="margin-bottom:8px">
          <h3>Resumen del día</h3><span class="badge">${t.kcal} / ${n.target} kcal</span>
        </div>
        <div class="grid3" style="font-size:.8rem;text-align:center">
          <div><b style="color:var(--blue)">${t.p} g</b><br><span class="sub">Proteínas</span></div>
          <div><b style="color:var(--orange)">${t.f} g</b><br><span class="sub">Grasas</span></div>
          <div><b style="color:var(--purple)">${t.c} g</b><br><span class="sub">Carbohidr.</span></div>
        </div>
        <div class="divider"></div>
        <div class="grid2" style="font-size:.8rem;text-align:center">
          <div><b>${t.fib} g</b> <span class="sub">fibra</span></div>
          <div><b>${t.sug} g</b> <span class="sub">azúcares (máx. ${n.sugarMax} g)</span></div>
        </div>
      </div>

      ${mealHtml}
    `;

    view.querySelector("#d-prev").onclick = () => { this.date = this.shiftDate(-1); this.render(); };
    view.querySelector("#d-next").onclick = () => { this.date = this.shiftDate(1); this.render(); };
    view.querySelectorAll("[data-add-meal]").forEach(b => b.onclick = () => this.openAddModal(b.dataset.addMeal));
    view.querySelectorAll(".del").forEach(b => b.onclick = () => {
      Store.removeEntry(this.date, b.dataset.meal, b.dataset.id);
      this.render();
    });
  },

  shiftDate(days) {
    const d = new Date(this.date + "T12:00:00");
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  },

  // ---------- Modal para añadir comida ----------
  openAddModal(meal) {
    this.activeMeal = meal;
    const html = `
      <div class="modal-head"><h2>Añadir a ${meal}</h2><button onclick="UI.closeModal()">✕</button></div>
      <div class="addbar">
        <button id="am-search"><span class="i">🔍</span>Buscar</button>
        <button id="am-recent"><span class="i">🕐</span>Recientes</button>
        <button id="am-fav"><span class="i">⭐</span>Favoritos</button>
        <button id="am-barcode"><span class="i">📷</span>Código</button>
        <button id="am-camera"><span class="i">📸</span>Foto IA</button>
      </div>
      <div id="am-body">
        <label class="field"><input type="text" id="am-q" placeholder="Busca un alimento… (ej: arroz)"></label>
        <div id="am-results"></div>
      </div>`;
    const modal = UI.showModal(html);
    const body = modal.querySelector("#am-body");

    // --- Buscar (base local + Open Food Facts) ---
    const wireSearch = () => {
      body.innerHTML = `
        <label class="field"><input type="text" id="am-q" placeholder="Busca un alimento… (ej: arroz)"></label>
        <div id="am-results"></div>`;
      const input = body.querySelector("#am-q");
      const results = body.querySelector("#am-results");
      let timer = null;
      input.focus();
      input.oninput = () => {
        clearTimeout(timer);
        const q = input.value.trim();
        if (q.length < 2) { results.innerHTML = ""; return; }
        // Resultados locales instantáneos
        const local = searchLocalFoods(q).map(f => ({
          name: f.n, kcal100: f.kcal, p100: f.p, f100: f.f, c100: f.c, fib100: f.fib, sug100: f.sug,
        }));
        this.renderResults(results, local, meal);
        // Open Food Facts con retardo
        timer = setTimeout(async () => {
          results.insertAdjacentHTML("beforeend", `<div id="off-loading" style="text-align:center;padding:8px"><span class="spin dark"></span></div>`);
          try {
            const off = await AI.searchFoods(q);
            document.getElementById("off-loading")?.remove();
            const names = new Set(local.map(x => x.name.toLowerCase()));
            this.renderResults(results, local.concat(off.filter(x => !names.has(x.name.toLowerCase())).slice(0, 8)), meal);
          } catch { document.getElementById("off-loading")?.remove(); }
        }, 600);
      };
    };

    // --- Recientes / favoritos ---
    const wireList = (list, emptyMsg) => {
      if (!list.length) { body.innerHTML = `<div class="empty"><span class="e">🍽️</span>${emptyMsg}</div>`; return; }
      body.innerHTML = `<div id="am-results"></div>`;
      const results = body.querySelector("#am-results");
      results.innerHTML = list.map((f, i) => `
        <div class="search-result" data-i="${i}">
          <div><div class="name" style="font-weight:600;font-size:.92rem">${f.name}</div>
          <div class="detail" style="font-size:.76rem;color:var(--text-soft)">${f.grams ? f.grams + " g · " : ""}${Math.round(f.kcal)} kcal · P ${f.p} · G ${f.f} · H ${f.c}</div></div>
          <button class="btn small">＋</button>
        </div>`).join("");
      results.querySelectorAll(".search-result").forEach(el => el.onclick = () => {
        const f = list[+el.dataset.i];
        Store.addEntry(this.date, meal, { ...f });
        UI.closeModal(); UI.toast(`✅ ${f.name} añadido`);
        this.render();
      });
    };

    modal.querySelector("#am-search").onclick = wireSearch;
    modal.querySelector("#am-recent").onclick = () => wireList(Store.getRecents(), "Aún no hay alimentos recientes.");
    modal.querySelector("#am-fav").onclick = () => wireList(Store.getFavs(), "Marca alimentos con ⭐ al buscarlos para verlos aquí.");
    modal.querySelector("#am-barcode").onclick = () => {
      UI.closeModal();
      Scanner.openBarcodeModal((prod) => this.openPortionModal(meal, {
        name: prod.name + (prod.brand ? ` (${prod.brand})` : ""),
        kcal100: prod.kcal100, p100: prod.p100, f100: prod.f100, c100: prod.c100,
        fib100: prod.fib100, sug100: prod.sug100, serving: prod.serving,
      }));
    };
    modal.querySelector("#am-camera").onclick = () => {
      UI.closeModal();
      Scanner.openCameraModal((entry) => {
        Store.addEntry(this.date, meal, entry);
        UI.toast(`✅ ${entry.name} añadido al diario`);
        this.render();
      });
    };

    wireSearch();
  },

  renderResults(container, foods, meal) {
    container.querySelectorAll(".search-result").forEach(e => e.remove());
    foods.forEach(f => {
      const el = document.createElement("div");
      el.className = "search-result";
      const isFav = Store.isFav(f.name);
      el.innerHTML = `
        <div style="flex:1"><div style="font-weight:600;font-size:.92rem">${f.name}</div>
        <div style="font-size:.76rem;color:var(--text-soft)">${Math.round(f.kcal100)} kcal · P ${f.p100} · G ${f.f100} · H ${f.c100} <i>(por 100 g)</i></div></div>
        <button class="fav">${isFav ? "⭐" : "☆"}</button>`;
      el.querySelector(".fav").onclick = (ev) => {
        ev.stopPropagation();
        // Guarda como favorito la ración de 100 g
        const on = Store.toggleFav({ name: f.name, kcal: f.kcal100, p: f.p100, f: f.f100, c: f.c100, fib: f.fib100 || 0, sug: f.sug100 || 0, grams: 100 });
        ev.target.textContent = on ? "⭐" : "☆";
        UI.toast(on ? "Añadido a favoritos ⭐" : "Quitado de favoritos");
      };
      el.onclick = () => { UI.closeModal(); this.openPortionModal(meal, f); };
      container.appendChild(el);
    });
  },

  // ---------- Modal de cantidad ----------
  openPortionModal(meal, f) {
    const html = `
      <div class="modal-head"><h2>${f.name}</h2><button onclick="UI.closeModal()">✕</button></div>
      <p class="sub" style="margin-bottom:10px">${Math.round(f.kcal100)} kcal por 100 g ${f.serving ? "· ración: " + f.serving : ""}</p>
      <label class="field"><span class="lbl">Cantidad (gramos)</span>
        <input type="number" id="pm-grams" value="100" min="1" max="2000"></label>
      <div class="chips" style="margin-bottom:14px">
        ${[50, 100, 150, 200, 250].map(g => `<button class="chip" data-g="${g}">${g} g</button>`).join("")}
      </div>
      <div class="macros-inline" id="pm-macros"></div>
      <button class="btn" id="pm-add" style="margin-top:16px">➕ Añadir a ${meal}</button>`;
    const modal = UI.showModal(html);
    const gramsInput = modal.querySelector("#pm-grams");
    const macrosDiv = modal.querySelector("#pm-macros");

    const calc = () => {
      const g = +gramsInput.value || 0;
      const k = g / 100;
      const vals = {
        kcal: Math.round(f.kcal100 * k), p: Math.round(f.p100 * k * 10) / 10,
        f: Math.round(f.f100 * k * 10) / 10, c: Math.round(f.c100 * k * 10) / 10,
        fib: Math.round((f.fib100 || 0) * k * 10) / 10, sug: Math.round((f.sug100 || 0) * k * 10) / 10,
      };
      macrosDiv.innerHTML = `<span>🔥 ${vals.kcal} kcal</span><span>P ${vals.p} g</span><span>G ${vals.f} g</span><span>H ${vals.c} g</span>`;
      return vals;
    };
    gramsInput.oninput = calc;
    modal.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { gramsInput.value = b.dataset.g; calc(); });
    calc();

    modal.querySelector("#pm-add").onclick = () => {
      const g = +gramsInput.value || 100;
      const vals = calc();
      Store.addEntry(this.date, meal, { name: f.name, grams: g, ...vals });
      UI.closeModal();
      UI.toast(`✅ ${f.name} añadido`);
      this.render();
    };
  },
};

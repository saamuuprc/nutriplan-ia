// ============================================================
// NutriPlan IA — Perfil, progreso y ajustes
// ============================================================

const ProfileView = {
  render() {
    const p = Store.getProfile();
    const n = computeNutrition(p);
    const prog = Store.getProgress();
    const view = document.getElementById("view");

    view.innerHTML = `
      <h1 style="margin-bottom:14px">👤 Perfil</h1>

      <div class="card" style="text-align:center">
        <div style="font-size:3rem">${p.sex === "hombre" ? "🧑" : "👩"}</div>
        <h2 style="margin:6px 0 2px">${p.name}</h2>
        <p class="sub">${p.email}</p>
        <div class="stat-tiles" style="margin-top:12px">
          <div class="stat-tile"><div class="v">${p.weight} kg</div><div class="k">peso actual</div></div>
          <div class="stat-tile"><div class="v">${p.targetWeight} kg</div><div class="k">objetivo</div></div>
          <div class="stat-tile"><div class="v">${n.target}</div><div class="k">kcal/día</div></div>
        </div>
      </div>

      <div class="card">
        <h2>📈 Seguimiento del progreso</h2>
        <div class="chart-wrap" id="weight-chart"></div>
        <div class="grid2" style="margin-top:10px">
          <button class="btn secondary" id="log-weight">⚖️ Registrar peso</button>
          <button class="btn secondary" id="log-measures">📏 Medidas</button>
        </div>
        <p class="sub" id="ai-adjust-note" style="margin-top:10px"></p>
      </div>

      <div class="card">
        <h2>⚙️ Editar datos</h2>
        <div class="optlist">
          <button class="optcard" id="edit-personal"><span class="emoji">📋</span><span>Datos personales y pesos<small>Peso, altura, edad, peso objetivo…</small></span></button>
          <button class="optcard" id="edit-goal"><span class="emoji">🎯</span><span>Objetivo y actividad<small>${GOALS[p.goal].label} · ${ACTIVITY_FACTORS[p.activity].label}</small></span></button>
          <button class="optcard" id="edit-food"><span class="emoji">🥦</span><span>Preferencias alimentarias<small>Alergias, intolerancias, ingredientes vetados</small></span></button>
          <button class="optcard" id="edit-habits"><span class="emoji">⏰</span><span>Hábitos<small>${p.mealsPerDay} comidas · cocina: ${p.cookTime} · presupuesto: ${p.budget}</small></span></button>
        </div>
      </div>

      <div class="card">
        <h2>🤖 IA generativa (opcional y gratuita)</h2>
        <p class="sub" style="margin-bottom:10px">Con una clave gratuita de Google AI Studio, la app reconoce platos por foto y crea recetas ilimitadas. Consíguela en <b>aistudio.google.com/apikey</b> (1 minuto, sin tarjeta).</p>
        <label class="field"><span class="lbl">Clave de API de Gemini</span>
          <input type="password" id="api-key" placeholder="Pega aquí tu clave AIza…" value="${Store.getApiKey()}"></label>
        <button class="btn secondary" id="save-key">Guardar clave</button>
        <p class="sub" style="margin-top:8px">${AI.hasKey() ? "✅ IA generativa activada" : "○ Sin clave: la app funciona igualmente con su motor local"}</p>
      </div>

      <div class="card">
        <h2>ℹ️ Tu evaluación actual</h2>
        <div class="grid2" style="font-size:.85rem;gap:8px">
          <div>Mantenimiento: <b>${n.maintenance} kcal</b></div>
          <div>Objetivo: <b>${n.target} kcal</b></div>
          <div>Proteínas: <b>${n.protein} g</b></div>
          <div>Grasas: <b>${n.fat} g</b></div>
          <div>Carbohidratos: <b>${n.carbs} g</b></div>
          <div>Agua: <b>${n.water} L</b></div>
        </div>
        ${n.weeks ? `<p class="sub" style="margin-top:10px">🎯 Ritmo estimado: ${n.ratePerWeek.toFixed(2)} kg/semana → objetivo en ~${n.weeks} semanas</p>` : ""}
      </div>

      <button class="btn danger" id="reset-app">🗑️ Borrar todos los datos y empezar de nuevo</button>
    `;

    this.drawChart(view.querySelector("#weight-chart"), prog, p);
    this.aiAdjustNote(view.querySelector("#ai-adjust-note"), prog, p, n);

    view.querySelector("#log-weight").onclick = () => this.logWeightModal();
    view.querySelector("#log-measures").onclick = () => this.logMeasuresModal();
    view.querySelector("#edit-personal").onclick = () => this.editPersonalModal();
    view.querySelector("#edit-goal").onclick = () => this.editGoalModal();
    view.querySelector("#edit-food").onclick = () => this.editFoodModal();
    view.querySelector("#edit-habits").onclick = () => this.editHabitsModal();
    view.querySelector("#save-key").onclick = () => {
      Store.setApiKey(view.querySelector("#api-key").value.trim());
      UI.toast(Store.getApiKey() ? "✅ Clave guardada: IA activada" : "Clave eliminada");
      this.render();
    };
    view.querySelector("#reset-app").onclick = () => {
      if (confirm("¿Seguro? Se borrarán tu perfil, diario y progreso de este dispositivo.")) {
        Object.keys(localStorage).filter(k => k.startsWith("np_")).forEach(k => localStorage.removeItem(k));
        location.reload();
      }
    };
  },

  // Nota de la IA sobre ajuste automático de calorías
  aiAdjustNote(el, prog, p, n) {
    if (prog.length < 2) { el.textContent = "🤖 La IA ajustará tus calorías automáticamente según evolucione tu peso."; return; }
    const last = prog[prog.length - 1], first = prog[0];
    const weeksElapsed = Math.max(1, (new Date(last.date) - new Date(first.date)) / (7 * 864e5));
    const realRate = (last.weight - first.weight) / weeksElapsed;
    const wantLose = p.targetWeight < p.weight;
    if (wantLose && realRate > -0.1 && n.delta < 0) {
      el.innerHTML = "🤖 <b>Ajuste de la IA:</b> tu peso baja más lento de lo previsto. Al actualizar tu peso actual, tus calorías se recalculan automáticamente para mantener el déficit.";
    } else if (!wantLose && realRate < 0.05 && n.delta > 0) {
      el.innerHTML = "🤖 <b>Ajuste de la IA:</b> tu peso sube despacio. Registra tu peso semanalmente y la app recalculará el superávit necesario.";
    } else {
      el.innerHTML = `🤖 Ritmo real: <b>${realRate >= 0 ? "+" : ""}${realRate.toFixed(2)} kg/semana</b>. ¡La IA mantiene tu plan actual!`;
    }
  },

  // ---------- Gráfico de peso (SVG) ----------
  drawChart(el, prog, p) {
    if (prog.length < 2) {
      el.innerHTML = `<p class="sub">Registra tu peso cada semana para ver aquí tu evolución.</p>`;
      return;
    }
    const W = 460, H = 160, pad = 30;
    const ws = prog.map(x => x.weight).concat([p.targetWeight]);
    const min = Math.min(...ws) - 1, max = Math.max(...ws) + 1;
    const x = i => pad + (i / (prog.length - 1)) * (W - pad * 2);
    const y = w => H - pad - ((w - min) / (max - min)) * (H - pad * 2);
    const pts = prog.map((e, i) => `${x(i)},${y(e.weight)}`).join(" ");
    const ty = y(p.targetWeight);
    el.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%">
        <line x1="${pad}" y1="${ty}" x2="${W - pad}" y2="${ty}" stroke="var(--orange)" stroke-dasharray="5,4" stroke-width="1.5"/>
        <text x="${W - pad}" y="${ty - 5}" text-anchor="end" font-size="10" fill="var(--orange)">objetivo ${p.targetWeight} kg</text>
        <polyline points="${pts}" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linejoin="round"/>
        ${prog.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.weight)}" r="4" fill="var(--green)"/>
          <text x="${x(i)}" y="${y(e.weight) - 9}" text-anchor="middle" font-size="10" fill="var(--text-soft)">${e.weight}</text>`).join("")}
      </svg>`;
  },

  // ---------- Modales ----------
  logWeightModal() {
    const p = Store.getProfile();
    const modal = UI.showModal(`
      <div class="modal-head"><h2>⚖️ Registrar peso</h2><button onclick="UI.closeModal()">✕</button></div>
      <label class="field"><span class="lbl">Peso de hoy (kg)</span>
        <input type="number" id="w-val" step="0.1" min="30" max="300" value="${p.weight}"></label>
      <button class="btn" id="w-save">Guardar</button>`);
    modal.querySelector("#w-save").onclick = () => {
      const w = +modal.querySelector("#w-val").value;
      if (!w || w < 30) return UI.toast("Peso no válido");
      Store.addProgress({ date: todayStr(), weight: w });
      p.weight = w;
      Store.setProfile(p);   // recalcula automáticamente calorías y planes
      UI.closeModal();
      UI.toast("✅ Peso registrado. Calorías recalculadas.");
      this.render();
    };
  },

  logMeasuresModal() {
    const modal = UI.showModal(`
      <div class="modal-head"><h2>📏 Medidas corporales</h2><button onclick="UI.closeModal()">✕</button></div>
      <div class="grid2">
        <label class="field"><span class="lbl">Cintura (cm)</span><input type="number" id="m-waist"></label>
        <label class="field"><span class="lbl">Cadera (cm)</span><input type="number" id="m-hip"></label>
        <label class="field"><span class="lbl">Pecho (cm)</span><input type="number" id="m-chest"></label>
        <label class="field"><span class="lbl">Brazo (cm)</span><input type="number" id="m-arm"></label>
      </div>
      <label class="field"><span class="lbl">📷 Foto de progreso (opcional, se guarda en tu dispositivo)</span>
        <input type="file" id="m-photo" accept="image/*"></label>
      <button class="btn" id="m-save">Guardar medidas</button>`);
    modal.querySelector("#m-save").onclick = () => {
      const entry = { date: todayStr(), weight: Store.getProfile().weight };
      ["waist", "hip", "chest", "arm"].forEach(k => {
        const v = +modal.querySelector("#m-" + k).value;
        if (v) entry[k] = v;
      });
      const file = modal.querySelector("#m-photo").files[0];
      const save = () => {
        Store.addProgress(entry);
        UI.closeModal(); UI.toast("✅ Medidas guardadas"); this.render();
      };
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          // Miniatura pequeña para no llenar el almacenamiento
          const img = new Image();
          img.onload = () => {
            const c = document.createElement("canvas");
            const s = Math.min(1, 400 / Math.max(img.width, img.height));
            c.width = img.width * s; c.height = img.height * s;
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            entry.photo = c.toDataURL("image/jpeg", 0.7);
            save();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      } else save();
    };
  },

  editPersonalModal() {
    const p = Store.getProfile();
    const modal = UI.showModal(`
      <div class="modal-head"><h2>📋 Datos personales</h2><button onclick="UI.closeModal()">✕</button></div>
      <label class="field"><span class="lbl">Nombre</span><input type="text" id="e-name" value="${p.name}"></label>
      <div class="grid2">
        <label class="field"><span class="lbl">Edad</span><input type="number" id="e-age" value="${p.age}"></label>
        <label class="field"><span class="lbl">Altura (cm)</span><input type="number" id="e-height" value="${p.height}"></label>
        <label class="field"><span class="lbl">Peso actual (kg)</span><input type="number" step="0.1" id="e-weight" value="${p.weight}"></label>
        <label class="field"><span class="lbl">Peso objetivo (kg)</span><input type="number" step="0.1" id="e-target" value="${p.targetWeight}"></label>
      </div>
      <button class="btn" id="e-save">Guardar y recalcular</button>`);
    modal.querySelector("#e-save").onclick = () => {
      p.name = modal.querySelector("#e-name").value.trim() || p.name;
      p.age = +modal.querySelector("#e-age").value || p.age;
      p.height = +modal.querySelector("#e-height").value || p.height;
      const newW = +modal.querySelector("#e-weight").value;
      if (newW && newW !== p.weight) { p.weight = newW; Store.addProgress({ date: todayStr(), weight: newW }); }
      p.targetWeight = +modal.querySelector("#e-target").value || p.targetWeight;
      Store.setProfile(p);
      UI.closeModal(); UI.toast("✅ Datos guardados. Necesidades recalculadas."); this.render();
    };
  },

  editGoalModal() {
    const p = Store.getProfile();
    const modal = UI.showModal(`
      <div class="modal-head"><h2>🎯 Objetivo y actividad</h2><button onclick="UI.closeModal()">✕</button></div>
      <label class="field"><span class="lbl">Objetivo</span>
        <select id="e-goal">${Object.entries(GOALS).map(([k, g]) => `<option value="${k}" ${p.goal === k ? "selected" : ""}>${g.emoji} ${g.label}</option>`).join("")}</select></label>
      <label class="field"><span class="lbl">Actividad física</span>
        <select id="e-act">${Object.entries(ACTIVITY_FACTORS).map(([k, a]) => `<option value="${k}" ${p.activity === k ? "selected" : ""}>${a.label}</option>`).join("")}</select></label>
      <div class="grid2">
        <label class="field"><span class="lbl">Entrenos/semana</span><input type="number" id="e-trains" value="${p.trainingsPerWeek}"></label>
        <label class="field"><span class="lbl">Tipo</span>
          <select id="e-ttype">
            ${["", "fuerza", "cardio", "mixto", "deporte", "otro"].map(t => `<option value="${t}" ${p.trainingType === t ? "selected" : ""}>${t || "Ninguno"}</option>`).join("")}
          </select></label>
      </div>
      <button class="btn" id="e-save">Guardar y recalcular</button>`);
    modal.querySelector("#e-save").onclick = () => {
      p.goal = modal.querySelector("#e-goal").value;
      p.activity = modal.querySelector("#e-act").value;
      p.trainingsPerWeek = +modal.querySelector("#e-trains").value || 0;
      p.trainingType = modal.querySelector("#e-ttype").value;
      Store.setProfile(p);
      UI.closeModal(); UI.toast("✅ Objetivo actualizado. Plan recalculado."); this.render();
    };
  },

  editFoodModal() {
    const p = Store.getProfile();
    const diets = [["omnivora", "Omnívora"], ["vegetariana", "Vegetariana"], ["vegana", "Vegana"], ["sin_gluten", "Sin gluten"], ["sin_lactosa", "Sin lactosa"], ["otra", "Otra"]];
    const tagBlock = (id, label, arr) => `
      <label class="field"><span class="lbl">${label}</span>
        <div class="row"><input type="text" id="${id}-in"><button class="btn small secondary" id="${id}-add" style="flex-shrink:0">＋</button></div>
        <div class="chips" id="${id}-chips" style="margin-top:8px"></div></label>`;
    const modal = UI.showModal(`
      <div class="modal-head"><h2>🥦 Preferencias alimentarias</h2><button onclick="UI.closeModal()">✕</button></div>
      <label class="field"><span class="lbl">Tipo de alimentación</span>
        <select id="e-diet">${diets.map(([k, l]) => `<option value="${k}" ${p.dietType === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      ${tagBlock("ed-dislike", "🙅 No me gusta", p.dislikes)}
      ${tagBlock("ed-banned", "🚫 Nunca en mis menús", p.banned)}
      ${tagBlock("ed-allergy", "⚠️ Alergias", p.allergies)}
      ${tagBlock("ed-intol", "😣 Intolerancias", p.intolerances)}
      <button class="btn" id="e-save">Guardar y recalcular</button>`);

    const wire = (id, arr) => {
      const refresh = () => {
        modal.querySelector(`#${id}-chips`).innerHTML = arr.map(x => `<button class="chip removable" data-v="${x}">${x} ✕</button>`).join("");
        modal.querySelectorAll(`#${id}-chips .chip`).forEach(c => c.onclick = () => { arr.splice(arr.indexOf(c.dataset.v), 1); refresh(); });
      };
      const add = () => {
        const v = modal.querySelector(`#${id}-in`).value.trim().toLowerCase();
        if (v && !arr.includes(v)) { arr.push(v); modal.querySelector(`#${id}-in`).value = ""; refresh(); }
      };
      modal.querySelector(`#${id}-add`).onclick = add;
      modal.querySelector(`#${id}-in`).onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); add(); } };
      refresh();
    };
    wire("ed-dislike", p.dislikes); wire("ed-banned", p.banned);
    wire("ed-allergy", p.allergies); wire("ed-intol", p.intolerances);

    modal.querySelector("#e-save").onclick = () => {
      p.dietType = modal.querySelector("#e-diet").value;
      Store.setProfile(p);
      // Los planes existentes podrían contener recetas ya no válidas
      Store.setPlan(null);
      UI.closeModal(); UI.toast("✅ Preferencias guardadas. Genera un nuevo plan cuando quieras."); this.render();
    };
  },

  editHabitsModal() {
    const p = Store.getProfile();
    const modal = UI.showModal(`
      <div class="modal-head"><h2>⏰ Hábitos</h2><button onclick="UI.closeModal()">✕</button></div>
      <label class="field"><span class="lbl">Comidas al día</span>
        <select id="e-meals">${[3, 4, 5, 6].map(x => `<option value="${x}" ${p.mealsPerDay === x ? "selected" : ""}>${x} comidas</option>`).join("")}</select></label>
      <label class="field"><span class="lbl">Tiempo para cocinar</span>
        <select id="e-cook">
          <option value="poco" ${p.cookTime === "poco" ? "selected" : ""}>Poco (&lt;20 min)</option>
          <option value="medio" ${p.cookTime === "medio" ? "selected" : ""}>Medio (20-45 min)</option>
          <option value="mucho" ${p.cookTime === "mucho" ? "selected" : ""}>Sin prisa</option>
        </select></label>
      <label class="field"><span class="lbl">Presupuesto</span>
        <select id="e-budget">
          <option value="bajo" ${p.budget === "bajo" ? "selected" : ""}>Ajustado</option>
          <option value="medio" ${p.budget === "medio" ? "selected" : ""}>Medio</option>
          <option value="alto" ${p.budget === "alto" ? "selected" : ""}>Alto</option>
        </select></label>
      <button class="btn" id="e-save">Guardar</button>`);
    modal.querySelector("#e-save").onclick = () => {
      p.mealsPerDay = +modal.querySelector("#e-meals").value;
      p.cookTime = modal.querySelector("#e-cook").value;
      p.budget = modal.querySelector("#e-budget").value;
      Store.setProfile(p);
      UI.closeModal(); UI.toast("✅ Hábitos actualizados"); this.render();
    };
  },
};

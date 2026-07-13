// ============================================================
// NutriPlan IA — Persistencia local (localStorage)
// ============================================================

const Store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem("np_" + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem("np_" + key, JSON.stringify(value));
  },
  remove(key) { localStorage.removeItem("np_" + key); },

  // --- Perfil de usuario ---
  getProfile() { return this.get("profile"); },
  setProfile(p) { this.set("profile", p); },

  // --- Diario: { "2026-07-13": { desayuno: [entries], ... } } ---
  getDiary(dateStr) { return this.get("diary_" + dateStr, {}); },
  setDiary(dateStr, d) { this.set("diary_" + dateStr, d); },
  addEntry(dateStr, meal, entry) {
    const d = this.getDiary(dateStr);
    if (!d[meal]) d[meal] = [];
    entry.id = "e" + Date.now() + Math.floor(Math.random() * 999);
    d[meal].push(entry);
    this.setDiary(dateStr, d);
    this.pushRecent(entry);
    return entry;
  },
  removeEntry(dateStr, meal, id) {
    const d = this.getDiary(dateStr);
    if (d[meal]) d[meal] = d[meal].filter(e => e.id !== id);
    this.setDiary(dateStr, d);
  },

  // --- Recientes y favoritos ---
  getRecents() { return this.get("recents", []); },
  pushRecent(entry) {
    let r = this.getRecents().filter(x => x.name !== entry.name);
    r.unshift({ name: entry.name, kcal: entry.kcal, p: entry.p, f: entry.f, c: entry.c, fib: entry.fib || 0, sug: entry.sug || 0, grams: entry.grams });
    this.set("recents", r.slice(0, 25));
  },
  getFavs() { return this.get("favs", []); },
  toggleFav(food) {
    let favs = this.getFavs();
    const i = favs.findIndex(x => x.name === food.name);
    if (i >= 0) favs.splice(i, 1); else favs.unshift(food);
    this.set("favs", favs);
    return i < 0;
  },
  isFav(name) { return this.getFavs().some(x => x.name === name); },

  // --- Planes ---
  getPlan() { return this.get("plan"); },       // { type: 'daily'|'weekly', days: [...] }
  setPlan(p) { this.set("plan", p); },

  // --- Lista de la compra: { checked: { itemKey: true } } ---
  getShopChecked() { return this.get("shop_checked", {}); },
  setShopChecked(c) { this.set("shop_checked", c); },

  // --- Progreso: [{date, weight, waist?, hip?, chest?, arm?, thigh?, photo?}] ---
  getProgress() { return this.get("progress", []); },
  addProgress(entry) {
    const p = this.getProgress();
    p.push(entry);
    p.sort((a, b) => a.date.localeCompare(b.date));
    this.set("progress", p);
  },
  removeProgress(date) {
    this.set("progress", this.getProgress().filter(e => e.date !== date));
  },

  // --- Clave API Gemini (IA generativa, gratuita) ---
  getApiKey() { return this.get("gemini_key", ""); },
  setApiKey(k) { this.set("gemini_key", k); },

  // --- Agua ---
  getWater(dateStr) { return this.get("water_" + dateStr, 0); },
  setWater(dateStr, glasses) { this.set("water_" + dateStr, glasses); },
};

function todayStr(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function fmtDate(dateStr) {
  const d = new Date(dateStr + "T12:00:00");
  const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  if (dateStr === todayStr()) return "Hoy";
  if (dateStr === todayStr(-1)) return "Ayer";
  if (dateStr === todayStr(1)) return "Mañana";
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
}

// ============================================================
// NutriPlan IA — Núcleo: navegación, modales y arranque
// ============================================================

const UI = {
  showModal(html) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-overlay"><div class="modal">${html}</div></div>`;
    const overlay = root.querySelector(".modal-overlay");
    overlay.onclick = (e) => { if (e.target === overlay) { Scanner.stopVideo(); this.closeModal(); } };
    return root.querySelector(".modal");
  },
  closeModal() {
    document.getElementById("modal-root").innerHTML = "";
  },
  toast(msg, ms = 2200) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.add("hidden"), ms);
  },
};

const App = {
  current: "home",

  go(tab) {
    this.current = tab;
    const nav = document.getElementById("bottomnav");
    nav.classList.remove("hidden");
    nav.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    window.scrollTo(0, 0);
    const views = { home: HomeView, diary: DiaryView, plan: PlanView, recipes: RecipesView, profile: ProfileView };
    views[tab].render();
  },

  init() {
    document.querySelectorAll("#bottomnav button").forEach(b => {
      b.onclick = () => this.go(b.dataset.tab);
    });

    const profile = Store.getProfile();
    if (!profile) {
      document.getElementById("bottomnav").classList.add("hidden");
      Onboarding.render();
    } else {
      // Al abrir en un nuevo día, el diario se muestra en la fecha actual
      DiaryView.date = todayStr();
      this.go("home");
    }

    // PWA: registra el service worker para funcionar sin conexión
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  },
};

document.addEventListener("DOMContentLoaded", () => App.init());

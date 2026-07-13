// ============================================================
// NutriPlan IA — Escáner de códigos de barras y cámara IA
// Usa la API nativa BarcodeDetector (Chrome Android) con
// entrada manual como alternativa universal.
// ============================================================

const Scanner = {
  stream: null,
  running: false,

  async openBarcodeModal(onProduct) {
    const supportsDetector = "BarcodeDetector" in window;
    const html = `
      <div class="modal-head"><h2>📷 Escanear código de barras</h2><button id="scan-close">✕</button></div>
      <div id="scan-area">
        ${supportsDetector
          ? `<video id="scan-video" autoplay playsinline muted></video>
             <p class="sub" style="text-align:center;margin:10px 0">Apunta al código de barras del producto</p>`
          : `<p class="sub" style="margin-bottom:10px">Tu navegador no soporta detección automática. Escribe el código de barras:</p>`}
        <label class="field" style="margin-top:8px"><span class="lbl">O introduce el código manualmente</span>
          <input type="text" id="scan-manual" inputmode="numeric" placeholder="Ej: 8410199040305">
        </label>
        <button class="btn secondary" id="scan-manual-btn">Buscar producto</button>
        <div id="scan-result" style="margin-top:12px"></div>
      </div>`;
    const modal = UI.showModal(html);

    const lookup = async (code) => {
      const resDiv = modal.querySelector("#scan-result");
      resDiv.innerHTML = `<div style="text-align:center;padding:10px"><span class="spin dark"></span></div>`;
      try {
        const prod = await AI.productByBarcode(code);
        if (!prod) { resDiv.innerHTML = `<p class="sub">❌ Producto no encontrado en Open Food Facts.</p>`; return; }
        this.stopVideo();
        UI.closeModal();
        onProduct(prod);
      } catch (e) {
        resDiv.innerHTML = `<p class="sub">⚠️ Error de conexión. Inténtalo de nuevo.</p>`;
      }
    };

    modal.querySelector("#scan-close").onclick = () => { this.stopVideo(); UI.closeModal(); };
    modal.querySelector("#scan-manual-btn").onclick = () => {
      const code = modal.querySelector("#scan-manual").value.trim();
      if (code) lookup(code);
    };

    if (supportsDetector) {
      try {
        const detector = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"] });
        this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        const video = modal.querySelector("#scan-video");
        video.srcObject = this.stream;
        this.running = true;
        const tick = async () => {
          if (!this.running) return;
          try {
            const codes = await detector.detect(video);
            if (codes.length) { this.running = false; lookup(codes[0].rawValue); return; }
          } catch {}
          requestAnimationFrame(tick);
        };
        video.onloadedmetadata = () => requestAnimationFrame(tick);
      } catch (e) {
        const area = modal.querySelector("#scan-area");
        const v = modal.querySelector("#scan-video");
        if (v) v.remove();
        area.insertAdjacentHTML("afterbegin", `<p class="sub" style="margin-bottom:10px">No se pudo acceder a la cámara. Usa la entrada manual.</p>`);
      }
    }
  },

  stopVideo() {
    this.running = false;
    if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
  },

  // ---------- Cámara inteligente (foto → Gemini) ----------
  async openCameraModal(onResult) {
    if (!AI.hasKey()) {
      UI.showModal(`
        <div class="modal-head"><h2>📸 Cámara inteligente</h2><button onclick="UI.closeModal()">✕</button></div>
        <div class="tip-card"><div class="t">🔑 Necesitas una clave gratuita</div>
        <p>Para reconocer platos por foto la app usa la IA de Google Gemini (gratis). Ve a <b>Perfil → Clave de IA</b>, consigue tu clave gratuita en aistudio.google.com y pégala ahí. ¡Un minuto y listo!</p></div>
        <button class="btn" onclick="UI.closeModal(); App.go('profile')">Ir a Perfil</button>`);
      return;
    }
    const html = `
      <div class="modal-head"><h2>📸 Cámara inteligente</h2><button onclick="Scanner.stopVideo(); UI.closeModal()">✕</button></div>
      <video id="cam-video" autoplay playsinline muted></video>
      <div class="grid2" style="margin-top:12px">
        <button class="btn" id="cam-shoot">📸 Hacer foto</button>
        <button class="btn secondary" id="cam-upload">🖼️ Subir imagen</button>
      </div>
      <input type="file" id="cam-file" accept="image/*" class="hidden">
      <div id="cam-result" style="margin-top:12px"></div>`;
    const modal = UI.showModal(html);
    const resultDiv = modal.querySelector("#cam-result");

    const analyze = async (base64) => {
      resultDiv.innerHTML = `<div style="text-align:center;padding:14px"><span class="spin dark"></span><p class="sub" style="margin-top:8px">La IA está analizando la foto…</p></div>`;
      try {
        const r = await AI.analyzePhoto(base64);
        if (!r || !r.name) { resultDiv.innerHTML = `<p class="sub">🤔 No se ha detectado comida en la imagen. Prueba con otra foto.</p>`; return; }
        this.stopVideo();
        resultDiv.innerHTML = `
          <div class="card" style="margin:0">
            <h3>🍽️ ${r.name}</h3>
            <p class="sub" style="margin:6px 0">Ración estimada: ~${r.grams || "?"} g · Confianza: ${r.confidence || "media"}</p>
            <p class="sub">Ingredientes: ${(r.ingredients || []).join(", ")}</p>
            <div class="macros-inline">
              <span>🔥 ${Math.round(r.kcal)} kcal</span><span>P ${Math.round(r.protein)} g</span>
              <span>G ${Math.round(r.fat)} g</span><span>H ${Math.round(r.carbs)} g</span>
            </div>
            <button class="btn" id="cam-add" style="margin-top:12px">➕ Añadir al diario</button>
          </div>`;
        resultDiv.querySelector("#cam-add").onclick = () => {
          UI.closeModal();
          onResult({
            name: r.name, grams: r.grams || 0, kcal: Math.round(r.kcal),
            p: Math.round(r.protein * 10) / 10, f: Math.round(r.fat * 10) / 10, c: Math.round(r.carbs * 10) / 10,
            fib: Math.round((r.fiber || 0) * 10) / 10, sug: Math.round((r.sugar || 0) * 10) / 10,
          });
        };
      } catch (e) {
        resultDiv.innerHTML = `<p class="sub">⚠️ Error al analizar: ${e.message === "NO_KEY" ? "falta la clave de IA (Perfil)." : "revisa tu conexión y tu clave de IA."}</p>`;
      }
    };

    const video = modal.querySelector("#cam-video");
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      video.srcObject = this.stream;
    } catch { video.remove(); }

    modal.querySelector("#cam-shoot").onclick = () => {
      if (!this.stream) { UI.toast("Cámara no disponible: sube una imagen"); return; }
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth; canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);
      analyze(canvas.toDataURL("image/jpeg", 0.8).split(",")[1]);
    };
    modal.querySelector("#cam-upload").onclick = () => modal.querySelector("#cam-file").click();
    modal.querySelector("#cam-file").onchange = (ev) => {
      const file = ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        // Redimensiona para no exceder límites de la API
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
          canvas.width = img.width * scale; canvas.height = img.height * scale;
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          analyze(canvas.toDataURL("image/jpeg", 0.8).split(",")[1]);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    };
  },
};

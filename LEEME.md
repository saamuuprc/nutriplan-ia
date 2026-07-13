# 🥗 NutriPlan IA

Asistente nutricional inteligente, **100 % gratuito y sin suscripciones**. Aplicación web instalable en Android (PWA): se instala desde Chrome como una app nativa, con su icono y pantalla completa, sin pasar por Google Play.

## ✅ Qué incluye (todo gratis)

| Función | Cómo funciona |
|---|---|
| Registro + cuestionario inicial | Obligatorio la primera vez; los datos se guardan en tu dispositivo |
| Evaluación nutricional automática | Fórmula Mifflin-St Jeor: mantenimiento, déficit/superávit, macros, agua y ritmo hasta tu peso objetivo |
| Diario de alimentación | 5 formas: buscador, recientes, favoritos, código de barras y foto con IA |
| Buscador de alimentos | Base local de 170 alimentos en español + Open Food Facts (millones de productos, gratis) |
| Escáner de códigos de barras | Cámara del móvil (Chrome Android) o entrada manual; datos de Open Food Facts |
| Cámara inteligente 📸 | Reconoce platos y estima calorías con Google Gemini (clave gratuita) |
| Plan IA diario y semanal | Motor local con 70 recetas (19 veganas, 43 sin gluten, 51 sin lactosa) que respeta alergias, vetos, dieta, tiempo y presupuesto; con clave de Gemini regenera recetas nuevas ilimitadas |
| Generador de recetas | Modo «con lo que tengo en casa» y modo «para mi plan» |
| Lista de la compra | Se crea sola desde el plan semanal, organizada en 8 categorías |
| Seguimiento del progreso | Peso, medidas, fotos; gráfico de evolución y recálculo automático de calorías |
| Funciona sin conexión | Service worker: la app carga aunque no tengas internet |

## ▶️ Cómo probarla en el ordenador

1. Abre una terminal en esta carpeta.
2. Ejecuta: `python -m http.server 8231`
3. Abre en Chrome: `http://localhost:8231`

## 📱 Cómo instalarla en tu Android

La app debe estar publicada en una URL con HTTPS. La forma gratuita más fácil:

1. Crea una cuenta gratis en **https://app.netlify.com** (o GitHub Pages / Vercel).
2. Arrastra esta carpeta completa a Netlify ("Deploy manually").
3. Te dará una URL tipo `https://nutriplan-borja.netlify.app`.
4. Ábrela en Chrome en tu móvil → menú ⋮ → **«Añadir a pantalla de inicio»** → «Instalar».
5. Ya tienes NutriPlan como app en tu Android, con icono y pantalla completa.

## 🔑 Activar la IA generativa (opcional, gratis)

Sin clave, la app funciona con su motor local. Con clave, además:
foto de platos con estimación de calorías y recetas nuevas ilimitadas.

1. Entra en **https://aistudio.google.com/apikey** con tu cuenta de Google.
2. Pulsa «Create API key» (gratis, sin tarjeta).
3. En la app: **Perfil → IA generativa → pega la clave → Guardar**.

## ☁️ Próximos pasos posibles

- **Cuentas en la nube (email + Google):** requiere crear un proyecto gratuito en Firebase (console.firebase.google.com) y añadir Firebase Auth + Firestore. Ahora mismo los datos viven solo en el dispositivo.
- **App nativa en Google Play:** se puede empaquetar esta misma PWA con Bubblewrap/TWA; publicar en Play cuesta 25 $ (pago único a Google).
- Sincronización con Google Fit, recordatorios de hidratación, chatbot nutricional.

## 🗂️ Estructura del código

```
index.html            Página principal y navegación
manifest.json         Configuración de la PWA (instalable)
sw.js                 Service worker (funciona sin conexión)
css/styles.css        Diseño (verdes, minimalista, móvil primero)
js/data.js            Base de alimentos (170) y recetas (70) en español
js/storage.js         Guardado local (perfil, diario, progreso…)
js/calc.js            Motor nutricional y planificador
js/ai.js              Open Food Facts + Google Gemini
js/scanner.js         Escáner de códigos de barras y cámara IA
js/views-*.js         Pantallas: registro, inicio, diario, plan, recetas, perfil
js/app.js             Núcleo: navegación, modales, arranque
```

> ⚠️ NutriPlan IA es una herramienta orientativa y no sustituye el consejo de un médico o dietista-nutricionista.

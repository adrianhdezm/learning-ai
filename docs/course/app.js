/* Extreme Weather AI Lab — app logic (no build step, no dependencies). */
{
  const C = window.COURSE;
  const LV = ["basic", "intermediate", "advanced", "expert"];
  const KEY = "ewai-course-v1";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- UI strings ---------- */
  const UI = {
    en: {
      progress: "Progress", heroTitle: "Build an AI that catches extreme weather",
      heroLead: "A guided project in 11 modules and 4 levels, from your first repository to delivering a tested model with its model card. Choose your system and folder: every command adapts to you, and your progress is saved in this browser.",
      os: "Your operating system", base: "Folder where you keep your projects", proj: "Project name",
      projHint: "Lowercase letters, numbers and hyphens.", pathLabel: "Your project will live in",
      baseHint: "Browsers cannot read your disk, so paste the path here. To copy a folder's path, see “Understand your environment”, Basic level.",
      start: "Start where you left off", radarCap: "Illustration: a U-Net warning mask (white outlines) over an extreme rainfall field. Every outcome counts: detections, misses and false alarms.",
      briefTitle: "The AI's role in this project", briefLead: "Three deliverables. The modules under each one teach you how to produce it.",
      routeTitle: "Your route", routeLead: "Four stages that follow the project. Each module has 4 levels: do every module at Basic first, then come back for the next level.",
      setupTitle: "Your setup", save: "Save", saveStart: "Save and start", setupSaved: "Setup saved", resumeStart: "Start here", resumeCont: "Continue where you left off", go: "Start", cont: "Continue",
      netQ: "How is your internet connection?", onlineHint: "I install everything from the internet", limitedHint: "I download once and use a USB kit", limitedBadge: "Limited internet",
      modulesBtn: "Modules", close: "Close", moduleN: "Module {n} of 11", deliverable: "Deliverable",
      stTools: "Set up your tools", stToolsText: "Repository, Git, uv, your computer and the libraries: the workshop that every later step uses.",
      stBase: "Labelled historical base", stModel: "Architecture and training", stDeliver: "Tests and delivery",
      progTitle: "Your progress", progText: "Saved only in this browser. To continue on another computer, copy your progress code and load it there.",
      codeLbl: "Progress code", copyCode: "Copy progress code", loadCode: "Load code", reset: "Reset progress",
      confirm: "Delete all progress in this browser?", yes: "Yes, delete", no: "Cancel",
      basic: "Basic", intermediate: "Intermediate", advanced: "Advanced", expert: "Expert",
      steps: "Step by step", tip: "Tip", check: "Check yourself", markDone: "Mark as completed", done: "Completed ✓",
      prev: "Previous", next: "Next", copy: "Copy", copied: "Copied", copyFail: "Select the text and press Ctrl+C",
      right: "Correct.", wrong: "Not quite. Try again.", text: "text", file: "file",
      lessons: "lessons completed", quizzes: "checks answered correctly", modules: "modules finished",
      saved: "Progress code copied", loaded: "Progress loaded", invalid: "That code is not valid", cleared: "Progress deleted",
      levelOf: "level", done4: "done", detection: "detection", falseAlarm: "false alarm", miss: "miss (escape)",
      codePlaceholder: "Paste a progress code here", sample: "Sample values for illustration.", wrap: "Wrap",
      net: "Internet", online: "Good", limited: "Limited",
      whLabel: "Wheelhouse folder (the downloaded packages)", whHint: "Where you copy the packages from your offline kit. Use the same path on every computer of the class.",
      kitTitle: "Your offline kit", kitLead: "Limited internet mode. Download these files once on a computer with a good connection (a school lab, a library, the teacher's laptop), copy them to a USB drive and install everything without internet. Each lesson now shows its offline steps first.",
      kitTotal: "Required download for", kitReady: "ready", kitPrep: "Prepare the kit on a connected computer", kitLayout: "USB drive layout",
      optional: "optional", sizeVaries: "size varies", offTitle: "With limited internet", offNormal: "Steps with a good connection",
      needNet: "needs internet", fromWh: "from your wheelhouse", worksOff: "This lesson works without internet.", limitedOn: "Limited internet mode on: your offline kit is further down the page"
    },
    es: {
      progress: "Progreso", heroTitle: "Construye una IA que detecte el tiempo extremo",
      heroLead: "Un proyecto guiado en 11 módulos y 4 niveles, desde tu primer repositorio hasta entregar un modelo probado con su ficha. Elige tu sistema y tu carpeta: cada comando se adapta a ti, y tu progreso se guarda en este navegador.",
      os: "Tu sistema operativo", base: "Carpeta donde guardas tus proyectos", proj: "Nombre del proyecto",
      projHint: "Minúsculas, números y guiones.", pathLabel: "Tu proyecto vivirá en",
      baseHint: "El navegador no puede leer tu disco, así que pega aquí la ruta. Para copiar la ruta de una carpeta, mira “Entiende tu entorno”, nivel Básico.",
      start: "Continúa donde lo dejaste", radarCap: "Ilustración: una máscara de aviso de U-Net (contornos blancos) sobre un campo de lluvia extrema. Todo resultado cuenta: detecciones, escapes y falsas alarmas.",
      briefTitle: "El rol de la IA en este proyecto", briefLead: "Tres entregables. Los módulos de cada uno te enseñan a producirlo.",
      routeTitle: "Tu ruta", routeLead: "Cuatro etapas que siguen el proyecto. Cada módulo tiene 4 niveles: haz primero todos los módulos en Básico y vuelve después por el siguiente nivel.",
      setupTitle: "Tu configuración", save: "Guardar", saveStart: "Guardar y empezar", setupSaved: "Configuración guardada", resumeStart: "Empieza por aquí", resumeCont: "Sigue donde lo dejaste", go: "Empezar", cont: "Continuar",
      netQ: "¿Cómo es tu conexión a internet?", onlineHint: "Instalo todo desde internet", limitedHint: "Descargo una vez y uso un kit USB", limitedBadge: "Internet limitada",
      modulesBtn: "Módulos", close: "Cerrar", moduleN: "Módulo {n} de 11", deliverable: "Entregable",
      stTools: "Prepara tus herramientas", stToolsText: "Repositorio, Git, uv, tu computadora y las librerías: el taller que usa cada paso siguiente.",
      stBase: "Base histórica etiquetada", stModel: "Arquitectura y entrenamiento", stDeliver: "Pruebas y entrega",
      progTitle: "Tu progreso", progText: "Se guarda solo en este navegador. Para seguir en otra computadora, copia tu código de progreso y cárgalo allí.",
      codeLbl: "Código de progreso", copyCode: "Copiar código de progreso", loadCode: "Cargar código", reset: "Reiniciar progreso",
      confirm: "¿Borrar todo el progreso de este navegador?", yes: "Sí, borrar", no: "Cancelar",
      basic: "Básico", intermediate: "Intermedio", advanced: "Avanzado", expert: "Experto",
      steps: "Paso a paso", tip: "Consejo", check: "Compruébalo", markDone: "Marcar como completado", done: "Completado ✓",
      prev: "Anterior", next: "Siguiente", copy: "Copiar", copied: "Copiado", copyFail: "Selecciona el texto y pulsa Ctrl+C",
      right: "Correcto.", wrong: "No exactamente. Inténtalo de nuevo.", text: "texto", file: "archivo",
      lessons: "lecciones completadas", quizzes: "preguntas acertadas", modules: "módulos terminados",
      saved: "Código de progreso copiado", loaded: "Progreso cargado", invalid: "Ese código no es válido", cleared: "Progreso borrado",
      levelOf: "nivel", done4: "hecho", detection: "detección", falseAlarm: "falsa alarma", miss: "escape (no detectado)",
      codePlaceholder: "Pega aquí un código de progreso", sample: "Valores de muestra, solo ilustrativos.", wrap: "Ajustar",
      net: "Internet", online: "Buena", limited: "Limitada",
      whLabel: "Carpeta wheelhouse (los paquetes descargados)", whHint: "Donde copias los paquetes de tu kit sin conexión. Usa la misma ruta en todas las computadoras de la clase.",
      kitTitle: "Tu kit sin conexión", kitLead: "Modo de internet limitado. Descarga estos archivos una vez en una computadora con buena conexión (un laboratorio, una biblioteca, la laptop del docente), cópialos a una memoria USB e instala todo sin internet. Cada lección muestra ahora primero sus pasos sin conexión.",
      kitTotal: "Descarga necesaria para", kitReady: "listos", kitPrep: "Prepara el kit en una computadora con conexión", kitLayout: "Estructura de la memoria USB",
      optional: "opcional", sizeVaries: "tamaño variable", offTitle: "Con internet limitado", offNormal: "Pasos con buena conexión",
      needNet: "necesita internet", fromWh: "desde tu wheelhouse", worksOff: "Esta lección funciona sin internet.", limitedOn: "Modo de internet limitada activado: más abajo verás tu kit sin conexión"
    }
  };

  /* ---------- state ---------- */
  const BASES = { win: ["$HOME\\Projects", "C:\\dev", "D:\\code"], mac: ["~/Projects", "~/Documents/code", "~/Desktop"], linux: ["~/projects", "~/code", "/workspace"] };
  let S;
  // Defaults for a first visit: Spanish and Windows. A student's own choice is saved and wins afterwards.
  const WH_DEF = { win: "C:\\wheelhouse", mac: "~/wheelhouse", linux: "~/wheelhouse" };
  const defaults = () => ({ lang: "es", os: "win", base: BASES.win[0], proj: "extreme-weather-ai", mod: "repo", lvl: "basic", net: "online", wh: WH_DEF.win, done: {}, quiz: {}, kit: {} });
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable: still works this session */ } };
  const t = (k) => UI[S.lang][k] ?? UI.en[k] ?? k;
  const L = (o) => (typeof o === "string" ? o : o ? o[S.lang] ?? o.en : "");

  /* ---------- paths & tokens ---------- */
  const PKG = () => S.proj.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "project";
  const fullPath = () => {
    const sep = S.os === "win" ? "\\" : "/";
    const base = (S.base || "").trim().replace(/[\\/]+$/, "");
    return base ? base + sep + S.proj : S.proj;
  };
  const quoted = () => {
    const p = fullPath();
    if (S.os === "win") return `"${p}"`;
    if (!/[\s'"$&()*;|<>`!]/.test(p)) return p;
    if (p.startsWith("~/")) return `~/"${p.slice(2)}"`;
    return `"${p}"`;
  };
  const USB = { win: "E:", mac: "/Volumes/USB", linux: "/media/$USER/USB" };
  const UVZIP = { win: "uv-x86_64-pc-windows-msvc.zip", mac: "uv-aarch64-apple-darwin.tar.gz", linux: "uv-x86_64-unknown-linux-gnu.tar.gz" };
  const PLAT = { win: "--platform win_amd64", mac: "--platform macosx_14_0_arm64 --platform macosx_11_0_arm64", linux: "--platform manylinux_2_28_x86_64 --platform manylinux_2_17_x86_64 --platform manylinux2014_x86_64" };
  const whQ = () => {
    const w = (S.wh || "").trim() || WH_DEF[S.os];
    return S.os === "win" ? `"${w}"` : `"${w.replace(/^~(?=\/|$)/, "$HOME")}"`;
  };
  const tok = (s) => String(s).replaceAll("{{PATH}}", quoted()).replaceAll("{{PROJ}}", S.proj).replaceAll("{{PKG}}", PKG()).replaceAll("{{BASE}}", S.base)
    .replaceAll("{{WH}}", whQ()).replaceAll("{{USB}}", USB[S.os]).replaceAll("{{UVZIP}}", UVZIP[S.os]).replaceAll("{{PLAT}}", PLAT[S.os])
    .replaceAll("{{XGB}}", S.os === "mac" ? "xgboost" : "xgboost-cpu");
  const OFF = window.OFFLINE;
  const limited = () => S.net === "limited";
  /* In limited mode, xgboost-cpu replaces xgboost on Windows and Linux (saves about 45 MB on Windows and 235 MB on Linux of GPU code; same `import xgboost`). */
  const offRewrite = (code) => (limited() && S.os !== "mac" ? code.replace(/^(\s*uv add\b.*)$/gm, (l) => l.replace(/\bxgboost\b(?!-)/g, "xgboost-cpu")) : code);
  const NET_CMD = /(^|[\s;(])(winget|curl(\.exe)?|irm|brew|uvx|xcode-select --install|wsl --install|gh (auth|repo|pr|release)|git (push|pull|fetch|clone)|docker (build|pull)|apt(-get)? (update|install)|dnf install|pre-commit (autoupdate|run)|uv python install)(?=\s|$)/m;
  const NET_PY = /requests\.get\(|\.retrieve\(/;
  const needsNet = (code) => NET_CMD.test(code) || NET_PY.test(code);
  const pkgsOf = (code) => code.split("\n").filter((l) => /^\s*uv add\b/.test(l)).flatMap((l) => {
    const w = l.replace(/#.*/, "").trim().split(/\s+/).slice(2), out = [];
    for (let i = 0; i < w.length; i++) { if (w[i] === "--group" || w[i] === "-r") { i++; continue; } if (!w[i].startsWith("-")) out.push(w[i]); }
    return out;
  });
  const pick = (c) => (typeof c === "string" ? c : c[S.os] ?? (S.os !== "win" ? c.unix : undefined) ?? c.unix ?? c.win);
  const SHELL = { win: "PowerShell", mac: "Terminal · zsh", linux: "Terminal · bash" };

  /* ---------- icons ---------- */
  const IC = {
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 4-6 3-11.5 7.5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    storm: '<path d="M6 15a4 4 0 0 1 .5-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1 0 7"/><path d="m12 13-2 4h3l-2 4"/>',
    net: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="8" width="4" height="8" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/><path d="M8 12h2M14 12h2"/>',
    stack: '<rect x="4" y="4" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16" width="16" height="4" rx="1"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    box: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>'
  };
  const icon = (n, size = 22, color = "#f2fbfa") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const sig = (n) => `<span class="sig" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;

  /* ---------- seeded random ---------- */
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

  /* ---------- hero radar ---------- */
  function radar() {
    const W = 520, H = 400, cs = 16;
    const blobs = [{ x: 150, y: 140, s: 46, a: 1.05 }, { x: 365, y: 255, s: 62, a: 0.95 }, { x: 330, y: 105, s: 34, a: 0.5 }, { x: 115, y: 305, s: 34, a: 0.98 }, { x: 250, y: 330, s: 70, a: 0.35 }];
    const col = (v) => (v < 0.15 ? null : v < 0.35 ? "#1f6f7a" : v < 0.55 ? "#3cc3d6" : v < 0.72 ? "#f6d55c" : v < 0.88 ? "#f39c3d" : "#e8412c");
    let cells = "";
    for (let y = 0; y < H; y += cs) for (let x = 0; x < W; x += cs) {
      const cx = x + cs / 2, cy = y + cs / 2;
      let v = 0;
      for (const b of blobs) v += b.a * Math.exp(-(((cx - b.x) ** 2 + (cy - b.y) ** 2) / (2 * b.s ** 2)));
      v += 0.06 * Math.sin(cx / 37) * Math.cos(cy / 29);
      const c = col(v);
      if (c) cells += `<rect x="${x + 1}" y="${y + 1}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${c}"${v > 0.88 ? ' class="pulse"' : ""}/>`;
    }
    const lab = (x, y, txt, anchor = "start") => `<text x="${x}" y="${y}" fill="#f2fbfa" font-size="17" font-weight="700" text-anchor="${anchor}" paint-order="stroke" stroke="#06242b" stroke-width="5">${esc(txt)}</text>`;
    return `<svg class="radar" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t("radarCap"))}">
      <defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#3cc3d6" stop-opacity="0"/><stop offset="1" stop-color="#3cc3d6" stop-opacity=".35"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="#06242b"/>
      <path d="M0 250 C60 230 70 190 120 200 S200 260 240 230 300 170 360 190 460 150 520 170 V400 H0Z" fill="#0b3139"/>
      ${cells}
      ${[60, 120, 180, 240].map((r) => `<circle cx="260" cy="200" r="${r}" fill="none" stroke="#a9cfd2" stroke-opacity=".18"/>`).join("")}
      <g class="sweep"><path d="M260 200 L560 200 A300 300 0 0 0 520 50 Z" fill="url(#sw)"/><line x1="260" y1="200" x2="560" y2="200" stroke="#3cc3d6" stroke-width="2" stroke-opacity=".8"/></g>
      <ellipse cx="150" cy="140" rx="62" ry="54" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 6" class="flow"/>
      <ellipse cx="368" cy="255" rx="84" ry="70" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 6" class="flow"/>
      <ellipse cx="445" cy="85" rx="44" ry="34" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 6" class="flow"/>
      <circle cx="115" cy="305" r="40" fill="none" stroke="#e8412c" stroke-width="3" class="blink"/>
      ${lab(150, 72, t("detection"), "middle")}
      ${lab(368, 172, t("detection"), "middle")}
      ${lab(445, 140, t("falseAlarm"), "middle")}
      ${lab(115, 368, t("miss"), "middle")}
    </svg>`;
  }

  /* ---------- module visuals ---------- */
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 16}" font-weight="${o.w || 600}" fill="${o.fill || "var(--ink)"}" text-anchor="${o.a || "start"}"${o.font ? ` font-family="${o.font}"` : ""}>${esc(s)}</text>`;
  const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke || "none"}" stroke-width="2"/>`;
  const MONO = "JetBrains Mono, monospace";

  const VIZ = {
    repo: {
      cap: T("Your folder gains a hidden .git history; push sends it to GitHub, pull brings teammates' work back.", "Tu carpeta gana un historial .git oculto; push lo envía a GitHub y pull trae el trabajo del equipo."),
      html: (lvl, narrow) => narrow ? `<svg viewBox="0 0 360 440" role="img" aria-label="local repository and GitHub remote">
        ${box(10, 10, 340, 180, "var(--bg)", "var(--line)")}
        ${txt(26, 40, S.proj + "/", { w: 700, font: MONO, size: 15 })}
        ${["README.md", ".gitignore", "pyproject.toml", "src/", ".git/"].map((f, i) => txt(38, 68 + i * 24, f, { size: 15, font: MONO, w: 400, fill: f === ".git/" ? "var(--acc)" : "var(--mut)" })).join("")}
        ${[0, 1, 2, 3].map((i) => `<circle class="pop" style="animation-delay:${0.3 + i * 0.45}s" cx="310" cy="${160 - i * 30}" r="9" fill="var(--rain)"/>`).join("")}
        <path d="M120 196 V264" stroke="var(--rain)" stroke-width="4" class="flow" fill="none"/>
        <path d="M240 264 V196" stroke="var(--acc)" stroke-width="4" class="flow" fill="none"/>
        ${txt(110, 236, "git push", { a: "end", font: MONO, size: 15 })}${txt(250, 236, "git pull", { font: MONO, size: 15 })}
        ${box(10, 270, 340, 160, "var(--sea)")}
        <path d="M138 350a26 26 0 0 1 26-26 32 32 0 0 1 58 12 19 19 0 0 1-2 38h-76a16 16 0 0 1-6-24z" fill="#f2fbfa" opacity=".95"/>
        ${txt(180, 410, "GitHub · origin", { a: "middle", fill: "#f2fbfa", w: 700 })}
      </svg>` : `<svg viewBox="0 0 640 240" role="img" aria-label="local repository and GitHub remote">
        ${box(10, 30, 230, 180, "var(--bg)", "var(--line)")}
        ${txt(28, 62, S.proj + "/", { w: 700, font: MONO, size: 15 })}
        ${["README.md", ".gitignore", "pyproject.toml", "src/", ".git/"].map((f, i) => txt(40, 92 + i * 24, f, { size: 15, font: MONO, w: 400, fill: f === ".git/" ? "var(--acc)" : "var(--mut)" })).join("")}
        ${[0, 1, 2, 3].map((i) => `<circle class="pop" style="animation-delay:${0.3 + i * 0.45}s" cx="${210}" cy="${180 - i * 30}" r="9" fill="var(--rain)"/>`).join("")}
        <path d="M250 100 H390" stroke="var(--rain)" stroke-width="4" class="flow" fill="none"/>
        <path d="M390 150 H250" stroke="var(--acc)" stroke-width="4" class="flow" fill="none"/>
        ${txt(320, 88, "git push", { a: "middle", font: MONO, size: 15 })}${txt(320, 176, "git pull", { a: "middle", font: MONO, size: 15 })}
        ${box(400, 30, 230, 180, "var(--sea)")}
        <path d="M470 118a26 26 0 0 1 26-26 32 32 0 0 1 58 12 19 19 0 0 1-2 38h-76a16 16 0 0 1-6-24z" fill="#f2fbfa" opacity=".95"/>
        ${txt(515, 178, "GitHub · origin", { a: "middle", fill: "#f2fbfa", w: 700 })}
      </svg>`
    },
    git: {
      cap: T("main stays stable; each idea lives in a short branch with conventional commits and returns through a reviewed pull request.", "main se mantiene estable; cada idea vive en una rama corta con commits convencionales y vuelve mediante un pull request revisado."),
      html: (lvl, narrow) => {
        if (narrow) {
          let d = 0;
          const dot = (x, y, c) => `<circle class="pop" style="animation-delay:${(d += 0.45)}s" cx="${x}" cy="${y}" r="10" fill="${c}"/>`;
          const msg = (x, y, m, fill = "var(--ink)", w = 400) => txt(x, y + 5, m, { size: 14, font: MONO, w, fill });
          return `<svg viewBox="0 0 360 400" role="img" aria-label="branch graph">
            <path d="M34 30 V380" stroke="var(--sea2)" stroke-width="6" fill="none"/>
            <path d="M34 110 C34 140 84 130 84 160 V280 C84 310 34 300 34 330" stroke="var(--acc)" stroke-width="5" fill="none" class="flow"/>
            ${txt(16, 20, "main", { w: 700, fill: "var(--sea2)" })}
            ${dot(34, 50, "var(--sea2)")}${msg(58, 50, "docs: add README", "var(--mut)")}
            ${dot(34, 110, "var(--sea2)")}${msg(58, 110, "build: uv project", "var(--mut)")}
            ${txt(104, 150, "feat/label-extremes", { w: 700, fill: "var(--acc)", font: MONO, size: 14 })}
            ${[[180, "feat(labels): p99 rule"], [230, "test(labels): runs ≥ 3 days"], [280, "fix(labels): train-only p99"]].map(([y, m]) => dot(84, y, "var(--acc)") + msg(104, y, m)).join("")}
            ${dot(34, 340, "var(--rain)")}${msg(58, 340, "merge PR · v1.1.0", "var(--rain)", 700)}
          </svg>`;
        }
        const main = [[50, "docs: add README"], [150, "build: uv project"]];
        const feat = [[250, "feat(labels): p99 rule"], [350, "test(labels): runs ≥ 3 days"], [450, "fix(labels): train-only p99"]];
        let d = 0;
        const dot = (x, y, c) => `<circle class="pop" style="animation-delay:${(d += 0.45)}s" cx="${x}" cy="${y}" r="11" fill="${c}"/>`;
        return `<svg viewBox="0 0 640 260" role="img" aria-label="branch graph">
          <path d="M30 190 H620" stroke="var(--sea2)" stroke-width="6" fill="none"/>
          <path d="M150 190 C190 190 200 90 250 90 H450 C500 90 510 190 550 190" stroke="var(--acc)" stroke-width="5" fill="none" class="flow"/>
          ${main.map(([x, m]) => dot(x, 190, "var(--sea2)") + txt(x, 228, m, { a: "middle", size: 14, font: MONO, w: 400, fill: "var(--mut)" })).join("")}
          ${feat.map(([x, m], i) => dot(x, 90, "var(--acc)") + txt(x, i % 2 ? 128 : 62, m, { a: "middle", size: 14, font: MONO, w: 400 })).join("")}
          ${dot(550, 190, "var(--rain)")}${txt(550, 228, "merge PR · v1.1.0", { a: "middle", size: 14, font: MONO, w: 600, fill: "var(--rain)" })}
          ${txt(30, 172, "main", { w: 700, fill: "var(--sea2)" })}${txt(160, 30, "feat/label-extremes", { w: 700, fill: "var(--acc)", font: MONO, size: 15 })}
        </svg>`;
      }
    },
    uv: {
      cap: T("You edit pyproject.toml (or run uv add); uv resolves exact versions into uv.lock and builds .venv; uv run executes inside it.", "Editas pyproject.toml (o usas uv add); uv resuelve versiones exactas en uv.lock y construye .venv; uv run ejecuta dentro de él."),
      html: (lvl, narrow) => {
        const n = [["pyproject.toml", T("what you want", "lo que quieres"), "uv add"], ["uv", T("resolver", "resolutor"), "uv lock"], ["uv.lock", T("exact versions", "versiones exactas"), "uv sync"], [".venv", T("installed", "instalado"), "uv run"]];
        if (narrow) return `<svg viewBox="0 0 360 430" role="img" aria-label="uv workflow">
          <path d="M110 60 V370" stroke="var(--rain)" stroke-width="4" class="flow" fill="none"/>
          ${n.map(([a, b, c], i) => { const y = 10 + i * 105; const hot = i === 1; return `${box(10, y, 200, 84, hot ? "var(--sea)" : "var(--bg)", hot ? "none" : "var(--line)")}<g class="pop" style="animation-delay:${0.2 + i * 0.35}s">${txt(110, y + 36, a, { a: "middle", font: MONO, size: 15, w: 700, fill: hot ? "#f2fbfa" : "var(--ink)" })}${txt(110, y + 62, L(b), { a: "middle", size: 15, w: 400, fill: hot ? "#a9cfd2" : "var(--mut)" })}</g>${txt(228, y + 48, c, { font: MONO, size: 15, fill: "var(--acc)" })}`; }).join("")}
        </svg>`;
        return `<svg viewBox="0 0 640 210" role="img" aria-label="uv workflow">
          <path d="M120 80 H520" stroke="var(--rain)" stroke-width="4" class="flow" fill="none"/>
          ${n.map(([a, b, c], i) => { const x = 10 + i * 160; const hot = i === 1; return `${box(x, 30, 140, 100, hot ? "var(--sea)" : "var(--bg)", hot ? "none" : "var(--line)")}<g class="pop" style="animation-delay:${0.2 + i * 0.35}s">${txt(x + 70, 72, a, { a: "middle", font: MONO, size: 15, w: 700, fill: hot ? "#f2fbfa" : "var(--ink)" })}${txt(x + 70, 100, L(b), { a: "middle", size: 15, w: 400, fill: hot ? "#a9cfd2" : "var(--mut)" })}</g>${txt(x + 70, 170, c, { a: "middle", font: MONO, size: 15, fill: "var(--acc)" })}`; }).join("")}
        </svg>`;
      }
    },
    env: {
      cap: T("Your code runs on top of a stack. When something fails, find the layer: hardware, system, shell, Python, environment or your code.", "Tu código corre sobre una pila. Cuando algo falla, encuentra la capa: hardware, sistema, terminal, Python, entorno o tu código."),
      html: (lvl, narrow) => {
        const osName = { win: "Windows 11", mac: "macOS", linux: "Linux (Ubuntu…)" }[S.os];
        const layers = [
          [T("Hardware", "Hardware"), "CPU · RAM · GPU · disk"], [T("Operating system", "Sistema operativo"), osName],
          [T("Shell", "Terminal"), SHELL[S.os]], ["Python", "uv python 3.12"],
          [T("Environment", "Entorno"), ".venv · uv.lock"], [T("Your code", "Tu código"), `src/${PKG()}/`]
        ];
        if (narrow) return `<svg viewBox="0 0 360 330" role="img" aria-label="environment stack">
          ${layers.map(([a, b], i) => { const y = 272 - i * 52, inset = i * 8; return `<g class="rise" style="animation-delay:${i * 0.9}s"><rect x="${10 + inset}" y="${y}" width="${340 - 2 * inset}" height="46" rx="9" fill="${i === 5 ? "var(--acc)" : i % 2 ? "var(--sea2)" : "var(--sea)"}"/></g>${txt(24 + inset, y + 20, L(a), { fill: "#f2fbfa", w: 700, size: 15 })}${txt(24 + inset, y + 38, b, { fill: "#d4ecec", w: 400, font: MONO, size: 13 })}`; }).join("")}
        </svg>`;
        return `<svg viewBox="0 0 640 300" role="img" aria-label="environment stack">
          ${layers.map(([a, b], i) => { const y = 250 - i * 44, inset = i * 26; return `<g class="rise" style="animation-delay:${i * 0.9}s"><rect x="${20 + inset}" y="${y}" width="${600 - 2 * inset}" height="38" rx="9" fill="${i === 5 ? "var(--acc)" : i % 2 ? "var(--sea2)" : "var(--sea)"}"/></g>${txt(40 + inset, y + 25, L(a), { fill: "#f2fbfa", w: 700 })}${txt(600 - inset, y + 25, b, { fill: "#d4ecec", w: 400, a: "end", font: MONO, size: 14 })}`; }).join("")}
        </svg>`;
      }
    },
    logic: {
      cap: T("Synthetic daily rainfall, 3 years. Move the percentile: the rarer the event, the higher an “always normal” model's accuracy, and it still detects nothing.", "Lluvia diaria sintética, 3 años. Mueve el percentil: cuanto más raro el evento, mayor la exactitud de un modelo “siempre normal”, y aun así no detecta nada."),
      html: () => `<svg id="lgSvg" style="height:230px" role="img" aria-label="daily rainfall with threshold"></svg>
        <div class="ctl"><label for="lgQ">${S.lang === "es" ? "Percentil del umbral" : "Threshold percentile"}: <b id="lgQv"></b></label><input type="range" id="lgQ" min="90" max="99.9" step="0.1" value="99"></div>
        <div class="stats"><div class="stat"><b id="lgT"></b><span>${S.lang === "es" ? "umbral (mm/día)" : "threshold (mm/day)"}</span></div><div class="stat"><b id="lgN"></b><span>${S.lang === "es" ? "días extremos" : "extreme days"}</span></div><div class="stat hot"><b id="lgA"></b><span>${S.lang === "es" ? "exactitud de “siempre normal”" : "“always normal” accuracy"}</span></div><div class="stat hot"><b>0</b><span>${S.lang === "es" ? "extremos que detecta" : "extremes it detects"}</span></div></div>`,
      init: () => {
        const r = rng(7), N = 1095, data = [];
        for (let i = 0; i < N; i++) { const season = 1 + 0.8 * Math.cos((2 * Math.PI * (i - 300)) / 365); const wet = r() < 0.32 * season; data.push(wet ? -Math.log(1 - r()) * 5.5 * season * (r() < 0.04 ? 3.2 : 1) : 0); }
        const sorted = [...data].sort((a, b) => a - b);
        const svg = $("lgSvg"), q = $("lgQ");
        const draw = () => {
          const W = svg.clientWidth || 600, H = 230, pad = 34, max = sorted[N - 1] * 1.05;
          const qq = +q.value, thr = sorted[Math.min(N - 1, Math.floor((qq / 100) * N))];
          const X = (i) => pad + (i / (N - 1)) * (W - pad - 8), Y = (v) => H - 24 - (v / max) * (H - 40);
          let bars = "", hits = 0;
          data.forEach((v, i) => { if (v <= 0) return; const ex = v > thr; if (ex) hits++; bars += `<line x1="${X(i).toFixed(1)}" x2="${X(i).toFixed(1)}" y1="${Y(0)}" y2="${Y(v).toFixed(1)}" stroke="${ex ? "var(--acc)" : "var(--rain)"}" stroke-width="${ex ? 2.4 : 1.2}"${ex ? "" : ' stroke-opacity=".55"'}/>`; });
          const yr = [0, 365, 730].map((d, k) => `<text x="${X(d) + 4}" y="${H - 6}" font-size="13" fill="var(--mut)">${S.lang === "es" ? "año" : "year"} ${k + 1}</text>`).join("");
          svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
          svg.innerHTML = `${bars}<line x1="${pad}" x2="${W - 8}" y1="${Y(thr)}" y2="${Y(thr)}" stroke="var(--acc)" stroke-dasharray="6 5" stroke-width="2"/><text x="${pad}" y="${Y(thr) - 6}" font-size="13" font-weight="700" fill="var(--acc)">p${qq.toFixed(1)}</text>${yr}<text x="4" y="16" font-size="13" fill="var(--mut)">mm</text>`;
          $("lgQv").textContent = qq.toFixed(1);
          $("lgT").textContent = thr.toFixed(1);
          $("lgN").textContent = `${hits} / ${N}`;
          $("lgA").textContent = `${(100 * (1 - hits / N)).toFixed(1)}%`;
        };
        q.addEventListener("input", draw);
        const ro = new ResizeObserver(draw); ro.observe(svg);
        return () => ro.disconnect();
      }
    },
    arch: {
      cap: T("The pipeline, stage by stage. At the training stage you choose the model family by the question: maps → U-Net, points → RF / XGBoost.", "El pipeline etapa a etapa. En la etapa de entrenamiento eliges la familia de modelo según la pregunta: mapas → U-Net, puntos → RF / XGBoost."),
      html: (lvl, narrow) => {
        const st = [["download", T("Download", "Descargar")], ["label", T("Label extremes", "Etiquetar extremos")], ["features", T("Features", "Variables")], ["split", T("Split by time", "Separar por tiempo")], ["train", T("Train", "Entrenar")], ["evaluate", T("Evaluate", "Evaluar")], ["export", T("Export .onnx/.h5", "Exportar .onnx/.h5")], ["register", T("ModelManager", "ModelManager")]];
        const steps = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">${st.map(([c, n], i) => `<div class="stat rise" style="animation-delay:${i * 0.6}s;animation-duration:${st.length * 0.6}s"><span style="font-family:${MONO}">ewai ${c}</span><b style="font-size:18px">${esc(L(n))}</b></div>`).join("")}</div>`;
        const k = 360 / 640, X = (v) => (v * k).toFixed(1);
        const unetN = `<svg viewBox="0 0 360 240" role="img" aria-label="U-Net" style="margin-top:14px">
          ${[[30, 20, 160], [110, 50, 100], [190, 80, 40]].map(([x, y, h], i) => `<rect x="${X(x)}" y="${y}" width="${X(36 + i * 10)}" height="${h}" rx="5" fill="var(--sea${i ? "2" : ""})"/>`).join("")}
          <rect x="${X(285)}" y="95" width="${X(70)}" height="20" rx="5" fill="var(--acc)"/>
          ${[[400, 80, 40], [480, 50, 100], [560, 20, 160]].map(([x, y, h], i) => `<rect x="${X(x)}" y="${y}" width="${X(56 - i * 10)}" height="${h}" rx="5" fill="var(--rain)"/>`).join("")}
          <path d="M${X(66)} 18 C${X(200)} -10 ${X(440)} -10 ${X(560)} 18" stroke="var(--acc)" stroke-width="3" fill="none" class="flow"/>
          <path d="M${X(156)} 48 C${X(260)} 20 ${X(380)} 20 ${X(480)} 48" stroke="var(--acc)" stroke-width="3" fill="none" class="flow"/>
          ${txt(180, 140, "bottleneck", { a: "middle", size: 15 })}
          ${txt(6, 206, S.lang === "es" ? "codificador: contexto" : "encoder: context", { size: 15 })}${txt(354, 230, S.lang === "es" ? "decodificador: detalle" : "decoder: detail", { size: 15, a: "end" })}
        </svg>`;
        if (narrow) return steps + unetN;
        const unet = `<svg viewBox="0 0 640 220" role="img" aria-label="U-Net" style="margin-top:14px">
          ${[[30, 20, 160], [110, 50, 100], [190, 80, 40]].map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="${36 + i * 10}" height="${h}" rx="6" fill="var(--sea${i ? "2" : ""})"/>`).join("")}
          <rect x="285" y="95" width="70" height="20" rx="6" fill="var(--acc)"/>
          ${[[400, 80, 40], [480, 50, 100], [560, 20, 160]].map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="${56 - i * 10}" height="${h}" rx="6" fill="var(--rain)"/>`).join("")}
          <path d="M66 18 C200 -10 440 -10 560 18" stroke="var(--acc)" stroke-width="3" fill="none" class="flow"/>
          <path d="M156 48 C260 20 380 20 480 48" stroke="var(--acc)" stroke-width="3" fill="none" class="flow"/>
          ${txt(30, 210, S.lang === "es" ? "codificador: contexto" : "encoder: context", { size: 19 })}${txt(320, 145, "bottleneck", { a: "middle", size: 19 })}${txt(610, 210, S.lang === "es" ? "decodificador: detalle" : "decoder: detail", { size: 19, a: "end" })}
          ${txt(320, 62, S.lang === "es" ? "conexiones de salto" : "skip connections", { a: "middle", size: 19, fill: "var(--acc)" })}
        </svg>`;
        return steps + unet;
      }
    },
    libs: {
      cap: T("Libraries by pipeline stage. Bars show the level where each is introduced; the current level is highlighted.", "Librerías por etapa del pipeline. Las barras indican el nivel en que se introduce cada una; el nivel actual se resalta."),
      html: (lvl) => {
        const cur = LV.indexOf(lvl) + 1;
        const cols = [
          [T("Explore", "Explorar"), [["numpy", 1], ["pandas", 1], ["matplotlib", 1]]],
          [T("Get data", "Obtener datos"), [["requests", 1], ["xarray", 2], ["netcdf4", 2], ["pyarrow", 2], ["cdsapi", 2], ["dask", 4], ["zarr", 4]]],
          [T("Model", "Modelar"), [["scikit-learn", 2], ["xgboost", 3], ["torch", 3], ["tensorflow", 3]]],
          [T("Quality", "Calidad"), [["pytest", 2], ["ruff", 2], ["pre-commit", 4], ["commitizen", 4]]],
          [T("Deliver", "Entregar"), [["onnx", 4], ["onnxruntime", 4], ["skl2onnx", 4], ["onnxmltools", 4], ["pydantic", 4], ["mlflow", 4]]]
        ];
        return `<div class="chips">${cols.map(([h, libs]) => `<div class="col"><h4>${esc(L(h))}</h4>${libs.map(([n, l]) => `<span class="chip${l === cur ? " pop" : ""}" style="${l === cur ? "border-color:var(--acc);" : l > cur ? "opacity:.45;" : ""}">${sig(l)}${esc(n)}</span>`).join("")}</div>`).join("")}</div>`;
      }
    },
    data: {
      cap: T("Time coverage of the main sources (start years are approximate; coverage varies by region). Teal: grids, coral: stations and event catalogues.", "Cobertura temporal de las fuentes principales (años de inicio aproximados; la cobertura varía por región). Turquesa: mallas, coral: estaciones y catálogos de eventos."),
      html: () => {
        const A = 1750, B = 2026, pct = (y) => ((y - A) / (B - A)) * 100;
        const rows = [["ERA5 (Copernicus)", 1940, 0, T("grid · free account", "malla · cuenta gratuita")], ["Open-Meteo Historical", 1940, 0, T("grid · no key", "malla · sin clave")], ["NASA POWER", 1981, 0, T("grid · no key", "malla · sin clave")], ["NOAA GHCN-Daily", 1763, 1, T("stations · no key", "estaciones · sin clave")], ["IBTrACS", 1842, 1, T("cyclone tracks", "trayectorias de ciclones")], ["EM-DAT", 1900, 1, T("disasters · registration", "desastres · registro")], ["NOAA Storm Events", 1950, 1, T("USA events", "eventos en EE. UU.")]];
        return `<div class="rows">${rows.map(([n, y, k, d], i) => `<div class="trow"><div><b>${esc(n)}</b><br><span class="mut small">${esc(L(d))}</span></div><div class="track"><i class="grow${k ? " key" : ""}" style="left:${pct(y)}%;right:0;animation-delay:${i * 0.15}s">${y}–</i></div></div>`).join("")}</div>
          <div class="axis" aria-hidden="true">${[1750, 1850, 1950, 2025].map((y) => `<span style="left:${pct(y)}%">${y}</span>`).join("")}</div>`;
      }
    },
    train: {
      cap: T("Strict split by time blocks (top) versus a random shuffle (bottom), where test days sit next to almost identical training days: leakage.", "Separación rígida por bloques de tiempo (arriba) frente a una mezcla aleatoria (abajo), donde los días de test quedan junto a días casi idénticos de entrenamiento: fuga."),
      html: (lvl, narrow) => {
        const W = narrow ? 360 : 640, L0 = narrow ? 12 : 20, span = W - 2 * L0, fs = narrow ? 14 : 15;
        const x = (y) => L0 + ((y - 1991) / 34) * span;
        const r = rng(3), sw = span / 120;
        let stripes = "";
        for (let i = 0; i < 120; i++) { const u = r(); stripes += `<rect x="${(L0 + i * sw).toFixed(1)}" y="150" width="${sw.toFixed(2)}" height="34" fill="${u < 0.7 ? "var(--rain)" : u < 0.85 ? "var(--sun)" : "var(--acc)"}"/>`; }
        const foot = S.lang === "es" ? ["los vecinos de cada día de test", "están en entrenamiento"] : ["every test day has its neighbours", "in training"];
        const blk = (a, b, c, l, i) => `<rect class="grow" style="animation-delay:${i * 0.5}s" x="${x(a)}" y="40" width="${x(b + 1) - x(a) - 3}" height="44" rx="8" fill="${c}"/>${txt((x(a) + x(b + 1)) / 2, 68, l, { a: "middle", w: 700, fill: c === "var(--sun)" ? "#10242a" : "#fff", size: fs })}${txt(x(a), 108, String(a), { size: 13, w: 400, fill: "var(--mut)" })}`;
        return `<svg viewBox="0 0 ${W} ${narrow ? 240 : 220}" role="img" aria-label="temporal split">
          ${txt(L0, 28, S.lang === "es" ? "Bloques de tiempo: correcto" : "Time blocks: correct", { w: 700 })}
          ${blk(1991, 2014, "var(--rain)", S.lang === "es" ? "entrenamiento 1991–2014" : "train 1991–2014", 0)}
          ${blk(2015, 2019, "var(--sun)", "val", 1)}${blk(2020, 2024, "var(--acc)", "test", 2)}
          ${txt(L0, 140, S.lang === "es" ? "Mezcla aleatoria: fuga" : "Random shuffle: leakage", { w: 700, fill: "var(--acc)" })}
          ${stripes}
          <rect x="${L0 - 2}" y="148" width="${span + 4}" height="38" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4" class="blink"/>
          ${narrow ? txt(L0, 210, foot[0], { size: 14, w: 400, fill: "var(--mut)" }) + txt(L0, 230, foot[1], { size: 14, w: 400, fill: "var(--mut)" }) : txt(L0, 210, foot.join(" "), { size: 14, w: 400, fill: "var(--mut)" })}
        </svg>`;
      }
    },
    test: {
      cap: T("60 sample days placed by the model's probability. Move the warning threshold and watch detections, misses and false alarms trade off.", "60 días de muestra colocados según la probabilidad del modelo. Mueve el umbral de aviso y observa cómo se compensan detecciones, escapes y falsas alarmas."),
      html: () => `<svg id="tsSvg" style="height:200px" role="img" aria-label="threshold and outcomes"></svg>
        <div class="ctl"><label for="tsT">${S.lang === "es" ? "Umbral de aviso" : "Warning threshold"}: <b id="tsTv"></b></label><input type="range" id="tsT" min="0.05" max="0.95" step="0.01" value="0.5"></div>
        <div class="stats"><div class="stat"><b id="tsH"></b><span>${esc(t("detection"))}</span></div><div class="stat hot"><b id="tsM"></b><span>${esc(t("miss"))}</span></div><div class="stat"><b id="tsF"></b><span>${esc(t("falseAlarm"))}</span></div><div class="stat"><b id="tsP"></b><span>POD</span></div><div class="stat"><b id="tsR"></b><span>FAR</span></div><div class="stat hot"><b id="tsC"></b><span>CSI</span></div></div>`,
      init: () => {
        const r = rng(11), days = [];
        for (let i = 0; i < 12; i++) days.push({ y: 1, p: Math.min(0.97, Math.max(0.05, 0.62 + (r() - 0.5) * 0.75)) });
        for (let i = 0; i < 48; i++) days.push({ y: 0, p: Math.min(0.9, Math.max(0.02, 0.2 + (r() - 0.5) * 0.5 + (r() < 0.12 ? 0.4 : 0))) });
        const svg = $("tsSvg"), th = $("tsT");
        const draw = () => {
          const W = svg.clientWidth || 600, H = 200, X = (p) => 20 + p * (W - 40), T0 = +th.value;
          let h = 0, m = 0, f = 0, dots = "";
          const rowY = { 1: 55, 0: 135 }, stack = {};
          days.forEach((d) => {
            const k = d.y + ":" + Math.round(X(d.p) / 14); stack[k] = (stack[k] || 0) + 1;
            const cy = rowY[d.y] + ((stack[k] - 1) % 3) * 14 - 14, cx = X(d.p), warn = d.p >= T0;
            if (d.y && warn) { h++; dots += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="var(--acc)"/>`; }
            else if (d.y) { m++; dots += `<circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`; }
            else if (warn) { f++; dots += `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--sun)" stroke="#8a6a00"/>`; }
            else dots += `<circle cx="${cx}" cy="${cy}" r="5" fill="var(--line)"/>`;
          });
          svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
          svg.innerHTML = `<rect x="${X(T0)}" y="18" width="${W - 20 - X(T0)}" height="150" fill="var(--acc)" opacity=".08"/>${dots}
            <line x1="${X(T0)}" x2="${X(T0)}" y1="14" y2="172" stroke="var(--acc)" stroke-width="2.5"/>
            <text x="20" y="14" font-size="13" font-weight="700" fill="var(--acc)">${S.lang === "es" ? "días extremos reales" : "real extreme days"}</text>
            <text x="20" y="104" font-size="13" font-weight="700" fill="var(--mut)">${S.lang === "es" ? "días normales" : "normal days"}</text>
            <text x="20" y="194" font-size="13" fill="var(--mut)">P = 0</text><text x="${W - 20}" y="194" font-size="13" fill="var(--mut)" text-anchor="end">P = 1</text>
            <text x="${Math.min(X(T0) + 6, W - 90)}" y="194" font-size="13" font-weight="700" fill="var(--acc)">${S.lang === "es" ? "aviso →" : "warn →"}</text>`;
          const fmt = (v) => (Number.isFinite(v) ? v.toFixed(2) : "–");
          $("tsTv").textContent = T0.toFixed(2); $("tsH").textContent = h; $("tsM").textContent = m; $("tsF").textContent = f;
          $("tsP").textContent = fmt(h / (h + m)); $("tsR").textContent = fmt(h + f ? f / (h + f) : NaN); $("tsC").textContent = fmt(h / (h + m + f));
        };
        th.addEventListener("input", draw);
        const ro = new ResizeObserver(draw); ro.observe(svg);
        return () => ro.disconnect();
      }
    },
    deliver: {
      cap: T("ModelManager stores each version with its card and checksum. Sample values for illustration.", "ModelManager guarda cada versión con su ficha y su checksum. Valores de muestra, solo ilustrativos."),
      html: () => {
        const counts = [[t("detection"), 14, "var(--rain)"], [t("miss"), 9, "var(--acc)"], [t("falseAlarm"), 13, "var(--sun)"]];
        const es = S.lang === "es";
        return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;align-items:start">
          <div class="rows">
            ${["model.onnx", "ModelManager.save()", "models/rain-xgb/1.0.0/"].map((s, i) => `<div class="stat pop" style="animation-delay:${i * 0.5}s"><b style="font-size:17px;font-family:${MONO}">${esc(s)}</b><span>${esc([es ? "exportado y verificado con onnxruntime" : "exported and checked with onnxruntime", es ? "copia, calcula SHA-256, escribe card.json" : "copies, computes SHA-256, writes card.json", "model.onnx · card.json · config.yaml"][i])}</span></div>`).join("")}
          </div>
          <div class="stat" style="padding:16px">
            <b style="font-size:20px">rain-xgb · 1.0.0</b><span>XGBoost · ONNX · ${es ? "412 épocas (árboles)" : "412 epochs (trees)"} · train 1991–2014 · val 2015–2019 · test 2020–2024</span>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0">${[["POD", "0.61"], ["FAR", "0.48"], ["CSI", "0.39"]].map(([a, b]) => `<div><b style="font-size:22px">${b}</b><span>${a} · ${es ? "extremos" : "extremes"}</span></div>`).join("")}</div>
            <div class="rows">${counts.map(([n, v, c], i) => `<div class="trow" style="grid-template-columns:minmax(0,130px) minmax(0,1fr)"><span>${esc(n)}</span><div class="track"><i class="grow" style="left:0;width:${(v / 14) * 100}%;background:${c};color:${c === "var(--sun)" ? "#10242a" : "#fff"};animation-delay:${0.6 + i * 0.3}s">${v}</i></div></div>`).join("")}</div>
            <span style="display:block;margin-top:8px">${es ? "Exactitud global 98,6%: oculta 9 escapes." : "Overall accuracy 98.6%: it hides 9 misses."}</span>
          </div></div>`;
      }
    }
  };

  /* ---------- rendering ---------- */
  const modIdx = () => Math.max(0, C.modules.findIndex((m) => m.id === S.mod));
  /* The route: four stages that follow the project brief. This order drives the route, menus and Previous / Next. */
  const STAGES = [
    { key: "stTools", text: "stToolsText", mods: ["repo", "git", "uv", "env", "libs"] },
    { key: "stBase", brief: 0, mods: ["logic", "data"] },
    { key: "stModel", brief: 1, mods: ["arch", "train"] },
    { key: "stDeliver", brief: 2, mods: ["test", "deliver"] }
  ];
  const ORDER = STAGES.flatMap((st) => st.mods);
  const modById = (id) => C.modules.find((m) => m.id === id);
  const modNum = (id) => t("moduleN").replace("{n}", ORDER.indexOf(id) + 1);
  const lessonKey = (m, l) => `${m}-${l}`;
  const doneCount = () => Object.keys(S.done).filter((k) => S.done[k]).length;
  const modDone = (m) => LV.filter((l) => S.done[lessonKey(m.id, l)]).length;

  function applyUI() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-i]").forEach((el) => { el.textContent = t(el.dataset.i); });
    $("codeBox").placeholder = t("codePlaceholder");
    $("langEn").setAttribute("aria-pressed", S.lang === "en");
    $("langEs").setAttribute("aria-pressed", S.lang === "es");
    document.querySelectorAll("#osSeg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.os === S.os));
    $("baseIn").value = S.base; $("projIn").value = S.proj; $("whIn").value = S.wh;
    document.querySelectorAll("[data-net]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.net === S.net));
    document.querySelectorAll("#netSeg [data-net]").forEach((b) => { b.title = t(b.dataset.net === "limited" ? "limitedHint" : "onlineHint"); });
    $("presets").innerHTML = BASES[S.os].map((p) => `<button type="button" data-base="${esc(p)}">${esc(p)}</button>`).join("");
    $("radar").innerHTML = radar();
  }
  const setPath = () => { $("pathOut").textContent = fullPath(); };

  /* where: "route" (with stage texts), "side" (desktop menu) or "sheet" (phone menu) */
  const stagesHTML = (where) => STAGES.map((st) => `<section class="stage"><h3>${esc(t(st.key))}</h3>${where === "route" ? `<p class="small mut">${st.brief === undefined ? esc(t(st.text)) : `<b>${esc(t("deliverable"))}:</b> ${esc(L(C.brief[st.brief].text))}`}</p>` : ""}<ol class="mods">${st.mods.map((id) => {
    const m = modById(id), n = modDone(m), cur = id === S.mod;
    return `<li><button type="button" class="mrow${n === 4 ? " done" : ""}" data-go="${id}" aria-current="${cur}"><span class="ic">${icon(n === 4 ? "check" : m.icon, 18)}</span><span class="mt"><b>${esc(L(m.title))}</b><span class="pips" aria-hidden="true">${LV.map((l) => `<i class="${S.done[lessonKey(id, l)] ? "on" : ""}"></i>`).join("")}</span></span><span class="n">${n}/4</span></button></li>`;
  }).join("")}</ol></section>`).join("");

  function renderResume() {
    const m = modById(S.mod), d = doneCount(), fresh = !d && S.mod === ORDER[0] && S.lvl === "basic";
    $("resume").innerHTML = `<span class="small rl">${esc(t(fresh ? "resumeStart" : "resumeCont"))}</span>
      <div class="rr"><span class="ic">${icon(m.icon, 24)}</span><span class="rt"><b>${esc(L(m.title))}</b><span class="small">${esc(t(S.lvl))} · ${esc(modNum(m.id))}</span></span></div>
      <div class="rbar"><span class="meter"><i style="width:${(d / 44) * 100}%"></i></span><span class="small">${d}/44</span></div>
      <button class="btn primary" type="button" data-resume>${esc(t(fresh ? "go" : "cont"))} →</button>`;
    $("goBtn").textContent = t(S.setupSeen ? "save" : "saveStart");
    const os = ({ win: "Windows", mac: "macOS", linux: "Linux" })[S.os];
    $("setupSum").textContent = `${os} · ${fullPath()} · Internet: ${t(limited() ? "limited" : "online")}`;
    $("lbarTxt").innerHTML = `<b>${esc(L(m.title))}</b><span>${esc(modNum(m.id))} · ${esc(t(S.lvl))}${limited() ? ` · <em class="netbadge">${esc(t("limitedBadge"))}</em>` : ""}</span>`;
  }

  function renderRoute() {
    $("routeGrid").innerHTML = stagesHTML("route");
    $("side").innerHTML = stagesHTML("side");
    if (!$("sheet").hidden) $("sheetList").innerHTML = stagesHTML("sheet");
    renderResume();
    const d = doneCount();
    $("meterTxt").textContent = `${d}/44`;
    $("meterBar").style.width = `${(d / 44) * 100}%`;
    const right = C.modules.reduce((a, m) => a + LV.filter((l) => S.quiz[lessonKey(m.id, l)] === m.levels[l].quiz.ok).length, 0);
    const fin = C.modules.filter((m) => modDone(m) === 4).length;
    $("stats").innerHTML = [[d + "/44", t("lessons")], [right + "/44", t("quizzes")], [fin + "/11", t("modules")]].map(([a, b]) => `<div class="stat"><b>${a}</b><span>${esc(b)}</span></div>`).join("");
  }

  const RAW = new Map();
  const hl = (code) => esc(code).split("\n").map((ln) => `<span class="ln">${ln.replace(/(^|\s)(#.*)$/, '$1<span class="c">$2</span>') || "\u00a0"}</span>`).join("");
  const wrapOn = () => S.wrap ?? matchMedia("(max-width: 600px)").matches;
  function codeBlock(s, i) {
    const src = pick(s.code);
    const raw = offRewrite(tok(src === "@requirements" ? OFF.requirements : src));
    const label = s.k === "sh" ? SHELL[S.os] : s.k === "py" ? "Python" : s.k === "text" ? t("text") : `${t("file")} · ${tok(s.k)}`;
    RAW.set(String(i), raw);
    return `<div class="code"><div class="bar"><span>${esc(label)}</span><span class="btns"><button type="button" data-wrap aria-pressed="${wrapOn()}">${esc(t("wrap"))}</button><button type="button" data-copy="${i}">${esc(t("copy"))}</button></span></div><pre><code id="code${i}">${hl(raw)}</code></pre></div>`;
  }

  const stepList = (steps, pre, tags) => `<ol class="steps">${steps.map((s, i) => `<li><div><p>${esc(tok(L(s.t)))}${tags ? tags(s) : ""}</p>${s.code ? codeBlock(s, pre + i) : ""}</div></li>`).join("")}</ol>`;
  function stepsHTML(x, key) {
    if (!limited()) return `<h3>${esc(t("steps"))}</h3>${stepList(x.steps, "", null)}`;
    const off = OFF.lessons[key];
    const flags = x.steps.map((s) => { const c = s.code ? offRewrite(tok(pick(s.code))) : ""; return { net: needsNet(c), pk: pkgsOf(c) }; });
    const tags = (s) => { const f = flags[x.steps.indexOf(s)]; return (f.net ? ` <span class="tag net">${esc(t("needNet"))}</span>` : "") + (f.pk.length ? ` <span class="tag wh">${esc(t("fromWh"))}: ${esc(f.pk.join(", "))}</span>` : ""); };
    const box = off ? `<div class="offbox"><h3>${icon("db", 22, "currentColor")} ${esc(t("offTitle"))}</h3><p>${esc(tok(L(off.note)))}</p>${off.steps.length ? stepList(off.steps, "o", null) : ""}</div>`
      : flags.some((f) => f.net) ? "" : `<p class="tag ok big">${esc(t("worksOff"))}</p>`;
    return `${box}<h3>${esc(t(off ? "offNormal" : "steps"))}</h3>${stepList(x.steps, "", tags)}`;
  }

  function renderKit() {
    const on = limited();
    $("kit").hidden = !on; $("whRow").hidden = !on;
    if (!on) return;
    const K = OFF.kit, mbs = K.map((k) => k.mb[S.os]), max = Math.max(...mbs.map((v) => v || 0));
    const total = K.reduce((a, k) => a + (k.opt ? 0 : k.mb[S.os] || 0), 0);
    const ready = K.filter((k) => S.kit[k.id]).length;
    $("kitList").innerHTML = K.map((k) => {
      const mb = k.mb[S.os], what = k.what.en ? k.what : k.what[S.os];
      return `<label class="kitrow"><input type="checkbox" data-kit="${k.id}" ${S.kit[k.id] ? "checked" : ""}><span><b>${esc(L(k.title))}</b>${k.opt ? ` <span class="mut">(${esc(t("optional"))})</span>` : ""}<br><span class="mut small">${esc(tok(L(what)))}</span></span><span class="kb"><span class="track"><i style="left:0;width:${mb ? Math.max(3, (mb / max) * 100) : 0}%"></i></span><b class="small">${k.label ? esc(L(k.label)) : mb ? `${mb <= 1 ? "< 1" : mb} MB` : esc(t("sizeVaries"))}</b></span></label>`;
    }).join("");
    $("kitSum").textContent = `${t("kitTotal")} ${({ win: "Windows", mac: "macOS", linux: "Linux" })[S.os]}: ≈ ${total} MB · ${ready}/${K.length} ${t("kitReady")}`;
    $("kitCode").innerHTML = `<h4>${esc(t("kitPrep"))}</h4>${codeBlock({ k: "sh", code: OFF.prepare }, "kp")}${codeBlock({ k: "requirements-offline.txt", code: "@requirements" }, "kr")}<h4>${esc(t("kitLayout"))}</h4>${codeBlock({ k: "text", code: OFF.layout }, "kl")}`;
  }

  let cleanup = null, lastVk = "";
  const narrowNow = () => ($("main").clientWidth || innerWidth) < 560;
  let lastNarrow = null;
  function renderLesson() {
    const m = C.modules[modIdx()], lv = S.lvl, x = m.levels[lv], key = lessonKey(m.id, lv);
    const qa = S.quiz[key];
    const vz = VIZ[m.viz];
    const flat = ORDER.flatMap((id) => LV.map((l) => [id, l]));
    const pos = flat.findIndex(([a, b]) => a === m.id && b === lv);
    const narrow = (lastNarrow = narrowNow());
    const vk = [m.id, lv, S.lang, S.os, S.proj, narrow].join("|");
    const oldViz = vk === lastVk ? $("vizBox") : null;
    if (!oldViz && cleanup) { cleanup(); cleanup = null; }
    $("main").innerHTML = `
      <div class="mhead"><div class="ic">${icon(m.icon, 28)}</div><div><h2 style="margin:0">${esc(L(m.title))}</h2><p>${esc(L(m.sub))}</p></div></div>
      <div class="viz" id="vizBox"></div>
      <div class="levels" role="tablist" aria-label="Level">${LV.map((l, i) => `<button type="button" role="tab" data-lvl="${l}" aria-selected="${l === lv}">${sig(i + 1)}<span>${esc(t(l))}</span>${S.done[lessonKey(m.id, l)] ? `<span class="ok">✓ ${esc(t("done4"))}</span>` : ""}</button>`).join("")}</div>
      <div class="card" role="tabpanel">
        <p class="goal">${esc(tok(L(x.goal)))}</p>
        <p class="learn">${esc(tok(L(x.learn)))}</p>
        ${stepsHTML(x, key)}
        <div class="tip">${icon("bolt", 22, "var(--rain)")}<p><b>${esc(t("tip"))}.</b> ${esc(tok(L(x.tip)))}</p></div>
        <div class="quiz"><h4>${esc(t("check"))}: ${esc(tok(L(x.quiz.q)))}</h4>
          <div class="opts">${x.quiz.a.map((a, i) => `<button type="button" data-ans="${i}" class="${qa === undefined ? "" : i === x.quiz.ok && qa === i ? "right" : i === qa ? "wrong" : ""}">${esc(tok(L(a)))}</button>`).join("")}</div>
          <p class="why" id="why">${qa === undefined ? "" : qa === x.quiz.ok ? `<b>${esc(t("right"))}</b> ${esc(tok(L(x.quiz.why)))}` : esc(t("wrong"))}</p>
        </div>
        <div class="actions">
          <button class="btn primary" type="button" id="doneBtn" aria-pressed="${!!S.done[key]}">${esc(t(S.done[key] ? "done" : "markDone"))}</button>
          <span class="spacer"></span>
          <button class="btn" type="button" data-nav="${pos - 1}" aria-label="${esc(t("prev"))}" ${pos === 0 ? "disabled" : ""}>←<span class="lbl"> ${esc(t("prev"))}</span></button>
          <button class="btn" type="button" data-nav="${pos + 1}" aria-label="${esc(t("next"))}" ${pos === flat.length - 1 ? "disabled" : ""}><span class="lbl">${esc(t("next"))} </span>→</button>
        </div>
      </div>`;
    if (oldViz) $("vizBox").replaceWith(oldViz);
    else {
      $("vizBox").innerHTML = `${vz.html(lv, narrow)}<p class="cap">${esc(L(vz.cap))}</p>`;
      if (vz.init) cleanup = vz.init();
      lastVk = vk;
    }
    $("main").dataset.flat = JSON.stringify(flat);
  }

  const applyWrap = () => {
    document.documentElement.classList.toggle("wrapcode", wrapOn());
    document.querySelectorAll("[data-wrap]").forEach((b) => b.setAttribute("aria-pressed", wrapOn()));
  };
  function renderAll() { applyWrap(); applyUI(); setPath(); renderKit(); renderRoute(); renderLesson(); }
  const refresh = () => { save(); renderRoute(); renderLesson(); };

  function go(mod, lvl, scroll) {
    if (!C.modules.some((m) => m.id === mod)) return;
    S.mod = mod;
    if (lvl && LV.includes(lvl)) S.lvl = lvl;
    const h = `#${S.mod}-${S.lvl}`;
    if (location.hash !== h) history.replaceState(null, "", h);
    refresh();
    if (scroll) $(narrowNow() ? "main" : "lesson").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  const fromHash = () => { const m = location.hash.slice(1).match(/^([a-z]+)(?:-([a-z]+))?$/); if (m && C.modules.some((x) => x.id === m[1])) { S.mod = m[1]; if (LV.includes(m[2])) S.lvl = m[2]; return true; } return false; };

  let toastT;
  const toast = (msg) => { const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2200); };

  async function copyText(text, btn) {
    try { await navigator.clipboard.writeText(text); if (btn) { btn.textContent = t("copied"); setTimeout(() => { btn.textContent = t("copy"); }, 1500); } return true; }
    catch { toast(t("copyFail")); return false; }
  }

  function openSheet() {
    $("sheetList").innerHTML = stagesHTML("sheet");
    $("sheet").hidden = false; document.body.classList.add("noscroll");
    $("sheet").querySelector('[aria-current="true"]')?.scrollIntoView({ block: "center" });
    $("sheetClose").focus();
  }
  function closeSheet(refocus) {
    $("sheet").hidden = true; document.body.classList.remove("noscroll");
    if (refocus) $("menuBtn").focus();
  }

  /* ---------- events ---------- */
  function bind() {
    $("langEn").addEventListener("click", () => { S.lang = "en"; save(); renderAll(); });
    $("langEs").addEventListener("click", () => { S.lang = "es"; save(); renderAll(); });
    $("osSeg").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-os]"); if (!b) return;
      const wasPreset = Object.values(BASES).flat().includes(S.base);
      const whDefault = Object.values(WH_DEF).includes(S.wh);
      S.os = b.dataset.os; if (wasPreset) S.base = BASES[S.os][0]; if (whDefault) S.wh = WH_DEF[S.os];
      save(); renderAll();
    });
    $("presets").addEventListener("click", (e) => { const b = e.target.closest("button[data-base]"); if (!b) return; S.base = b.dataset.base; $("baseIn").value = S.base; setPath(); refresh(); });
    $("baseIn").addEventListener("input", (e) => { S.base = e.target.value; setPath(); refresh(); });
    $("projIn").addEventListener("input", (e) => {
      const v = e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9._-]/g, "");
      if (v !== e.target.value) e.target.value = v;
      S.proj = v || "extreme-weather-ai"; setPath(); refresh();
    });
    $("setup").addEventListener("submit", (e) => {
      e.preventDefault();
      const first = !S.setupSeen;
      S.setupSeen = true; save(); $("setupBox").open = false; renderResume();
      if (first) go(S.mod, S.lvl, true); else toast(t("setupSaved"));
    });
    $("setupBox").addEventListener("toggle", () => { if (!$("setupBox").open && !S.setupSeen) { S.setupSeen = true; save(); } });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-net]"); if (!b || b.dataset.net === S.net) return;
      S.net = b.dataset.net; save(); renderAll();
      if (limited()) toast(t("limitedOn"));
    });
    $("whIn").addEventListener("input", (e) => { S.wh = e.target.value; save(); renderKit(); renderLesson(); });
    $("kitList").addEventListener("change", (e) => { const c = e.target.closest("[data-kit]"); if (!c) return; S.kit[c.dataset.kit] = c.checked; save(); renderKit(); });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-resume]")) { go(S.mod, S.lvl, true); return; }
      const g = e.target.closest("[data-go]");
      if (g) {
        const m = modById(g.dataset.go), next = LV.find((l) => !S.done[lessonKey(m.id, l)]) || "basic";
        const fromMenu = g.closest("#side, #sheet");
        if (g.closest("#sheet")) closeSheet(false);
        go(m.id, fromMenu && m.id === S.mod ? S.lvl : next, true); return;
      }
      const lv = e.target.closest("[data-lvl]"); if (lv) { go(S.mod, lv.dataset.lvl); return; }
      const cp = e.target.closest("[data-copy]"); if (cp) { copyText(RAW.get(cp.dataset.copy) ?? $("code" + cp.dataset.copy).textContent, cp); return; }
      if (e.target.closest("[data-wrap]")) { S.wrap = !wrapOn(); save(); applyWrap(); return; }
      const an = e.target.closest("[data-ans]");
      if (an) { S.quiz[lessonKey(S.mod, S.lvl)] = +an.dataset.ans; refresh(); return; }
      if (e.target.closest("#doneBtn")) { const k = lessonKey(S.mod, S.lvl); S.done[k] = !S.done[k]; if (!S.done[k]) delete S.done[k]; else toast(`✓ ${L(C.modules[modIdx()].title)} · ${t(S.lvl)}`); refresh(); return; }
      const nv = e.target.closest("[data-nav]");
      if (nv && !nv.disabled) { const flat = JSON.parse($("main").dataset.flat); const [m, l] = flat[+nv.dataset.nav]; go(m, l, true); }
    });
    $("main").addEventListener("keydown", (e) => {
      if (!e.target.closest('[role="tab"]') || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const i = LV.indexOf(S.lvl) + (e.key === "ArrowRight" ? 1 : -1);
      if (i >= 0 && i < 4) { go(S.mod, LV[i]); document.querySelector(`[data-lvl="${LV[i]}"]`)?.focus(); }
    });
    addEventListener("hashchange", () => { if (fromHash()) refresh(); });
    $("menuBtn").addEventListener("click", openSheet);
    $("sheetClose").addEventListener("click", () => closeSheet(true));
    $("sheet").addEventListener("click", (e) => { if (e.target === $("sheet")) closeSheet(true); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("sheet").hidden) closeSheet(true); });
    const setHH = () => document.documentElement.style.setProperty("--hh", `${document.querySelector("header.top").offsetHeight}px`);
    setHH(); addEventListener("resize", setHH);
    let rz;
    addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (narrowNow() !== lastNarrow) renderLesson(); applyWrap(); }, 150); });

    $("copyCode").addEventListener("click", async () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, done: S.done, quiz: S.quiz, os: S.os, base: S.base, proj: S.proj, net: S.net, wh: S.wh, kit: S.kit }))));
      $("codeBox").value = code;
      if (await copyText(code)) toast(t("saved"));
    });
    $("loadCode").addEventListener("click", () => {
      try {
        const d = JSON.parse(decodeURIComponent(escape(atob($("codeBox").value.trim()))));
        if (d.v !== 1 || typeof d.done !== "object") throw 0;
        Object.assign(S, { done: d.done || {}, quiz: d.quiz || {}, os: d.os || S.os, base: d.base ?? S.base, proj: d.proj || S.proj, net: d.net || S.net, wh: d.wh ?? S.wh, kit: d.kit || S.kit });
        save(); renderAll(); toast(t("loaded"));
      } catch { toast(t("invalid")); }
    });
    $("resetBtn").addEventListener("click", () => $("confirm").classList.add("show"));
    $("noReset").addEventListener("click", () => $("confirm").classList.remove("show"));
    $("yesReset").addEventListener("click", () => { S.done = {}; S.quiz = {}; save(); $("confirm").classList.remove("show"); renderAll(); toast(t("cleared")); });

    addEventListener("claude:export", (e) => e.detail.setRows("#routeGrid", C.modules.flatMap((m) => LV.map((l) => ({
      Module: L(m.title), Level: t(l), Goal: L(m.levels[l].goal), Completed: S.done[lessonKey(m.id, l)] ? "yes" : "no"
    })))));
  }

  /* ---------- boot ---------- */
  function start(hotData) {
    S = Object.assign(defaults(), load(), hotData && hotData.S ? hotData.S : {});
    S.done ||= {}; S.quiz ||= {}; S.kit ||= {};
    fromHash();
    $("setupBox").open = !S.setupSeen;
    bind();
    renderAll();
    window.claude?.hot?.snapshot?.(() => ({ S }));
  }
  const hot = window.claude?.hot;
  if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}

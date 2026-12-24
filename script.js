(async () => {
  const { nombre, anio, subtitulo, firma, dias: diasCodificados } = CALENDARIO;

  // Cada día viene codificado (ver cifrar-contenido.js) y solo se decodifica cuando ya se desbloqueó.
  const cache = {};
  function decodificar(dia, valor = diasCodificados[dia]) {
    if (!valor || typeof valor === "object") return valor || null;
    const k = new TextEncoder().encode(`arbol-${anio}-${dia}-❄`);
    const datos = Uint8Array.from(atob(valor), (c) => c.charCodeAt(0)).reverse();
    for (let i = 0; i < datos.length; i++) datos[i] ^= k[i % k.length] ^ ((i * 31) & 0xff);
    return JSON.parse(new TextDecoder().decode(datos));
  }
  const leerDia = (dia) => {
    if (!desbloqueada(dia)) return null;
    if (!(dia in cache)) cache[dia] = decodificar(dia);
    return cache[dia];
  };
  const CLAVE = `adviento-${anio}-abiertas`;
  const CLAVE_FECHA = `adviento-${anio}-ultima-fecha`;
  const params = new URLSearchParams(location.search);

  // Los atajos de prueba solo funcionan en tu computadora (localhost), nunca en la página publicada:
  //   ?vista=todo        → desbloquea todo
  //   ?fecha=2026-12-10  → simula un día concreto
  const ES_LOCAL = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const VISTA_PREVIA = ES_LOCAL && params.get("vista") === "todo";

  // La fecha sale del reloj del servidor (no del celular), en hora de Perú (UTC−5, sin horario de verano).
  // Así, cambiar la hora o la zona horaria del dispositivo no desbloquea nada.
  async function obtenerHoy() {
    const f = ES_LOCAL && params.get("fecha");
    if (f) {
      const [a, m, d] = f.split("-").map(Number);
      return new Date(a, m - 1, d);
    }
    let ms = NaN;
    try {
      const r = await fetch(`${location.pathname}?t=${Date.now()}`, { method: "HEAD", cache: "no-store" });
      ms = Date.parse(r.headers.get("date"));
    } catch (_) { /* sin conexión */ }
    const guardada = Number(localStorage.getItem(CLAVE_FECHA)) || 0;
    if (Number.isNaN(ms)) {
      // Sin la hora del servidor se usa la última que se conoció (nunca la del celular).
      ms = guardada || Date.UTC(anio, 10, 30);
    } else if (ms > guardada) {
      localStorage.setItem(CLAVE_FECHA, String(ms));
    }
    const peru = new Date(ms - 5 * 3600000);
    return new Date(peru.getUTCFullYear(), peru.getUTCMonth(), peru.getUTCDate());
  }

  const hoy = await obtenerHoy();
  const DIA_MS = 86400000;
  const fechaDe = (dia) => new Date(anio, 11, dia);
  const desbloqueada = (dia) => VISTA_PREVIA || hoy >= fechaDe(dia);
  const esHoy = (dia) => hoy.getTime() === fechaDe(dia).getTime();

  const abiertas = new Set(JSON.parse(localStorage.getItem(CLAVE) || "[]"));
  const guardar = () => localStorage.setItem(CLAVE, JSON.stringify([...abiertas]));
  // Si alguna esfera se abrió antes de tiempo (p. ej. cambiando la hora), vuelve a cerrarse.
  if (!VISTA_PREVIA) {
    for (const d of [...abiertas]) if (!desbloqueada(d)) abiertas.delete(d);
    guardar();
  }

  // ---------- Cabecera ----------
  document.getElementById("etiqueta").textContent = `❄ Adviento ${anio} ❄`;
  document.getElementById("nombre").textContent = nombre;
  document.getElementById("subtitulo").textContent = subtitulo;
  document.getElementById("firma").textContent = firma;
  document.title = `El árbol de ${nombre}`;

  const cuenta = document.getElementById("cuenta");
  const navidad = new Date(anio, 11, 25);
  const faltanNavidad = Math.round((navidad - hoy) / DIA_MS);
  cuenta.textContent =
    faltanNavidad > 1 ? `🎄 Faltan ${faltanNavidad} días para Navidad`
    : faltanNavidad === 1 ? "🎄 ¡Mañana es Navidad!"
    : faltanNavidad === 0 ? "🎄 ¡Feliz Navidad!"
    : "🎄 ¡Feliz Navidad!";

  const pista = document.getElementById("pista");
  if (!VISTA_PREVIA && hoy < fechaDe(1)) {
    const f = Math.round((fechaDe(1) - hoy) / DIA_MS);
    pista.textContent = `La primera esfera se enciende en ${f} ${f === 1 ? "día" : "días"}.`;
  } else if (hoy > fechaDe(24)) {
    pista.textContent = "El árbol ya está completo. Puedes volver a abrir cualquier día.";
  }

  const progreso = document.getElementById("progreso");
  const actualizarProgreso = () => { progreso.textContent = `✨ ${abiertas.size} de 24 encendidas`; };
  actualizarProgreso();

  // ---------- Construir el árbol ----------
  // Las esferas están mezcladas (siempre en el mismo sitio) para que haya que buscarlas.
  const filas = [
    [7, 14],
    [3, 18, 10],
    [12, 1, 16, 5],
    [9, 20, 4, 15, 11],
    [17, 6, 13, 2, 19, 8],
  ];
  const regalosDias = [22, 21, 23];
  const colores = ["c-cielo", "c-real", "c-hielo", "c-noche", "c-turq", "c-plata"];
  const decoraciones = ["", "d-rayas", "d-puntos", "d-zigzag"];

  const elementos = {};
  const ramas = document.getElementById("ramas");

  filas.forEach((fila, f) => {
    const div = document.createElement("div");
    div.className = "fila";
    fila.forEach((dia, i) => {
      const b = document.createElement("button");
      const n = f * 6 + i;
      b.className = `esfera ${colores[(n * 5 + f) % colores.length]} ${decoraciones[(dia * 3) % decoraciones.length]}`;
      b.innerHTML = `<span class="tapa"></span><span class="bola"><span class="num">${dia}</span></span>`;
      b.style.animationDelay = `${-(dia % 7) * 0.3}s`;
      registrar(b, dia);
      div.appendChild(b);
    });
    ramas.appendChild(div);
  });

  const estrella = document.createElement("button");
  estrella.className = "estrella";
  estrella.innerHTML = `<span class="forma"></span><span class="num">24</span>`;
  registrar(estrella, 24);
  document.getElementById("estrella").appendChild(estrella);

  const regalos = document.getElementById("regalos");
  regalosDias.forEach((dia) => {
    const b = document.createElement("button");
    b.className = "regalo";
    b.innerHTML = `<span class="num">${dia}</span>`;
    registrar(b, dia);
    regalos.appendChild(b);
  });

  function registrar(el, dia) {
    el.dataset.dia = dia;
    el.addEventListener("click", () => alPulsar(dia));
    elementos[dia] = el;
    pintar(dia);
  }

  function pintar(dia) {
    const el = elementos[dia];
    const d = leerDia(dia) || {};
    el.classList.remove("bloqueada", "disponible", "abierta", "hoy");
    const num = el.querySelector(".num");
    if (!desbloqueada(dia)) {
      el.classList.add("bloqueada");
      el.setAttribute("aria-label", `Día ${dia}, todavía no`);
      num.textContent = dia;
    } else if (abiertas.has(dia)) {
      el.classList.add("abierta");
      el.setAttribute("aria-label", `Día ${dia}: ${d.titulo || "abierto"}`);
      // en las esferas abiertas se ve el emoji del día
      num.textContent = el.classList.contains("esfera") ? (d.emoji || "✨") : dia;
    } else {
      el.classList.add("disponible");
      el.setAttribute("aria-label", `Día ${dia}, listo para abrir`);
      num.textContent = dia;
    }
    if (esHoy(dia)) el.classList.add("hoy");
  }

  // Lucecitas que titilan sobre las ramas (solo dentro del triángulo)
  const luces = document.getElementById("lucecitas");
  for (let i = 0; i < 40; i++) {
    const y = Math.random();
    const ancho = 0.15 + y * 0.8;
    const x = 0.5 + (Math.random() - 0.5) * ancho;
    const l = document.createElement("span");
    l.className = "lucecita";
    l.style.left = `${x * 100}%`;
    l.style.top = `${4 + y * 90}%`;
    l.style.animationDelay = `${-Math.random() * 3}s`;
    luces.appendChild(l);
  }

  // ---------- Interacción ----------
  const aviso = document.getElementById("aviso");
  let tAviso;
  function mostrarAviso(t) {
    aviso.textContent = t;
    aviso.classList.add("visible");
    clearTimeout(tAviso);
    tAviso = setTimeout(() => aviso.classList.remove("visible"), 2600);
  }

  const frasesEspera = [
    "Todavía no, Karla 😌",
    "¡Ey! Sin hacer trampa ❄",
    "Esta aún está guardando su secreto 🤫",
    "Paciencia, que vale la pena 💙",
  ].map((t) => t.replace("Karla", nombre));

  function alPulsar(dia) {
    const el = elementos[dia];
    if (!desbloqueada(dia)) {
      const faltan = Math.round((fechaDe(dia) - hoy) / DIA_MS);
      el.classList.remove("temblor");
      void el.offsetWidth;
      el.classList.add("temblor");
      const frase = frasesEspera[dia % frasesEspera.length];
      mostrarAviso(`${frase} · ${faltan === 1 ? "se abre mañana" : `faltan ${faltan} días`}`);
      return;
    }
    if (abiertas.has(dia)) return abrirConFinal(dia);
    el.classList.add("abriendo");
    setTimeout(() => {
      el.classList.remove("abriendo");
      abiertas.add(dia);
      guardar();
      pintar(dia);
      actualizarProgreso();
      const r = el.getBoundingClientRect();
      destello(r.left + r.width / 2, r.top + r.height / 2);
      actualizarMisVales();
      abrirConFinal(dia);
    }, 450);
  }

  // ---------- Postal ----------
  const modal = document.getElementById("modal");
  const fmt = new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" });
  let ultimoFoco = null;

  function abrirPostal(dia, desdeResumen = false) {
    const d = leerDia(dia) || { titulo: `Día ${dia}`, emoji: "🎁", mensaje: "" };
    document.getElementById("postal-dia").textContent = `Día ${dia}`;
    document.getElementById("postal-fecha").textContent = fmt.format(fechaDe(dia));
    document.getElementById("postal-regalo").textContent = d.regalo ? `🎁 ${d.regalo}` : "";
    document.getElementById("postal-titulo").textContent = d.titulo;

    const globo = document.getElementById("postal-globo");
    globo.innerHTML = "";
    if (d.imagen) {
      const img = document.createElement("img");
      img.src = d.imagen;
      img.alt = d.titulo;
      globo.appendChild(img);
    } else {
      globo.textContent = d.emoji || "🎁";
    }

    const cont = document.getElementById("postal-mensaje");
    cont.innerHTML = "";
    // Las líneas entre [corchetes] son notas privadas: nunca se muestran.
    const esNota = (l) => /^(—\s*)?\[[^\]]*\]$/.test(l.trim());
    (d.mensaje || "").split(/\n\s*\n/).forEach((t) => {
      const texto = t.split("\n").filter((l) => !esNota(l)).join("\n").trim();
      if (!texto) return;
      const p = document.createElement("p");
      p.textContent = texto;
      cont.appendChild(p);
    });

    const vale = document.getElementById("postal-vale");
    vale.hidden = !d.vale;
    document.getElementById("postal-vale-texto").textContent = d.vale || "";

    const enlace = document.getElementById("postal-enlace");
    const urlValida = d.enlace && /^https?:\/\//.test(d.enlace.url);
    enlace.hidden = !urlValida;
    if (urlValida) {
      enlace.href = d.enlace.url;
      enlace.textContent = d.enlace.texto || "Abrir enlace";
    }

    mostrarPreguntas(dia, d);
    mostrarResumen(d);
    document.getElementById("volver").hidden = !desdeResumen;

    const lista = [...abiertas].filter(desbloqueada).sort((a, b) => a - b);
    const i = lista.indexOf(dia);
    const ant = document.getElementById("anterior");
    const sig = document.getElementById("siguiente");
    ant.disabled = i <= 0;
    sig.disabled = i === -1 || i >= lista.length - 1;
    ant.onclick = () => abrirPostal(lista[i - 1]);
    sig.onclick = () => abrirPostal(lista[i + 1]);

    if (modal.hidden) {
      ultimoFoco = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }
    modal.querySelector(".postal").scrollTop = 0;
    modal.querySelector(".cerrar").focus();
  }

  // ---------- Final (la estrella): animación y resumen de vales y cartas ----------
  const resumen = document.getElementById("resumen");
  const misVales = document.getElementById("mis-vales");
  const DIAS = Array.from({ length: 24 }, (_, i) => i + 1);
  const diaFinal = 24;

  function filaResumen(dia, texto) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    const emoji = document.createElement("span");
    emoji.className = "resumen-emoji";
    emoji.textContent = leerDia(dia).emoji || "✨";
    const t = document.createElement("span");
    t.className = "resumen-texto";
    t.textContent = texto;
    const n = document.createElement("span");
    n.className = "resumen-dia";
    n.textContent = `Día ${dia}`;
    b.append(emoji, t, n);
    b.onclick = () => {
      if (!abiertas.has(dia)) {
        abiertas.add(dia);
        guardar();
        pintar(dia);
        actualizarProgreso();
      }
      abrirPostal(dia, true);
    };
    li.appendChild(b);
    return li;
  }

  function mostrarResumen(d) {
    const esFinal = d.tipo === "final";
    resumen.hidden = !esFinal;
    modal.querySelector(".postal").classList.toggle("es-final", esFinal);
    if (!esFinal) return;
    const conVale = DIAS.filter((n) => leerDia(n)?.vale);
    document.getElementById("resumen-vales").replaceChildren(...conVale.map((n) => filaResumen(n, leerDia(n).vale)));
    const cartas = (d.cartas || []).filter((n) => leerDia(n));
    document.getElementById("resumen-cartas").replaceChildren(...cartas.map((n) => filaResumen(n, leerDia(n).titulo)));
  }

  function actualizarMisVales() {
    misVales.hidden = !(abiertas.has(diaFinal) && leerDia(diaFinal)?.tipo === "final");
  }
  actualizarMisVales();

  function irAlResumen() {
    abrirPostal(diaFinal);
    resumen.scrollIntoView({ block: "start" });
  }
  misVales.addEventListener("click", irAlResumen);
  document.getElementById("volver").addEventListener("click", irAlResumen);

  const final = document.getElementById("final");
  let saltarFinal = null;

  function abrirConFinal(dia) {
    const d = leerDia(dia);
    const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (d?.tipo !== "final" || !d.intro?.length || sinMovimiento) return abrirPostal(dia);
    if (saltarFinal) return;
    const texto = document.getElementById("final-texto");
    const tiempos = [];
    // Las frases largas se quedan más tiempo en pantalla.
    const duracion = (frase) => Math.max(2300, 1300 + frase.length * 42);
    let momento = 1200;
    const terminar = () => {
      if (!saltarFinal) return;
      tiempos.forEach(clearTimeout);
      saltarFinal = null;
      final.hidden = true;
      abrirPostal(dia);
      destello(innerWidth / 2, innerHeight * 0.3);
    };
    saltarFinal = terminar;
    texto.textContent = "";
    final.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("final-saltar").focus();
    d.intro.forEach((frase, i) => {
      tiempos.push(setTimeout(() => {
        texto.textContent = frase;
        texto.style.animationDuration = `${duracion(frase)}ms`;
        texto.classList.remove("aparece");
        void texto.offsetWidth;
        texto.classList.add("aparece");
        destello(innerWidth * (0.2 + 0.6 * ((i * 0.37) % 1)), innerHeight * 0.25);
      }, momento));
      momento += duracion(frase);
    });
    tiempos.push(setTimeout(terminar, momento + 300));
  }
  final.addEventListener("click", () => saltarFinal?.());

  // ---------- Cartas especiales con preguntas ----------
  const formPreguntas = document.getElementById("postal-preguntas");
  const listaPreguntas = document.getElementById("postal-lista-preguntas");
  const numeroWhatsapp = (() => {
    try {
      const n = String(decodificar(0, CALENDARIO.whatsapp) || "").replace(/\D/g, "");
      return n.length >= 9 ? n : null;
    } catch (_) { return null; }
  })();
  const claveRespuestas = (dia) => `adviento-${anio}-respuestas-${dia}`;
  let diaPreguntas = null;

  function mostrarPreguntas(dia, d) {
    const esEspecial = d.tipo === "preguntas" && Array.isArray(d.preguntas);
    modal.querySelector(".postal").classList.toggle("especial", esEspecial);
    formPreguntas.hidden = !esEspecial;
    listaPreguntas.innerHTML = "";
    diaPreguntas = esEspecial ? dia : null;
    if (!esEspecial) return;

    const guardadas = JSON.parse(localStorage.getItem(claveRespuestas(dia)) || "[]");
    d.preguntas.forEach((texto, i) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      label.textContent = texto;
      label.htmlFor = `respuesta-${dia}-${i}`;
      const area = document.createElement("textarea");
      area.id = label.htmlFor;
      area.rows = 2;
      area.placeholder = "Tu respuesta…";
      area.value = guardadas[i] || "";
      area.addEventListener("input", () => {
        const todas = [...listaPreguntas.querySelectorAll("textarea")].map((t) => t.value);
        localStorage.setItem(claveRespuestas(dia), JSON.stringify(todas));
      });
      li.append(label, area);
      listaPreguntas.appendChild(li);
    });
    document.getElementById("postal-enviar").hidden = !numeroWhatsapp;
    document.getElementById("postal-preguntas-pie").textContent = numeroWhatsapp
      ? "Tus respuestas se guardan aquí mientras escribes."
      : "Cuando termines, mándame tus respuestas por chat 💬";
  }

  formPreguntas.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!numeroWhatsapp || diaPreguntas === null) return;
    const d = leerDia(diaPreguntas);
    const respuestas = [...listaPreguntas.querySelectorAll("textarea")].map((t) => t.value.trim());
    if (respuestas.every((r) => !r)) {
      mostrarAviso("Primero responde alguna pregunta 😌");
      return;
    }
    const texto = [
      `💌 Respuestas de la carta especial del día ${diaPreguntas}`,
      "",
      ...d.preguntas.flatMap((p, i) => [`${i + 1}. ${p}`, `➜ ${respuestas[i] || "(sin respuesta)"}`, ""]),
    ].join("\n");
    window.open(`https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });

  function cerrarPostal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar]")) cerrarPostal(); });
  document.addEventListener("keydown", (e) => {
    if (saltarFinal && e.key === "Escape") return saltarFinal();
    if (modal.hidden) return;
    if (e.key === "Escape") cerrarPostal();
    if (e.key === "ArrowLeft") document.getElementById("anterior").click();
    if (e.key === "ArrowRight") document.getElementById("siguiente").click();
  });

  // ---------- Nieve y destellos ----------
  const lienzo = document.getElementById("nieve");
  const ctx = lienzo.getContext("2d");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const copos = [];
  let chispas = [];

  function ajustar() {
    lienzo.width = innerWidth * devicePixelRatio;
    lienzo.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  ajustar();
  addEventListener("resize", ajustar);

  const nCopos = reducido ? 0 : Math.min(110, Math.floor(innerWidth / 10));
  for (let i = 0; i < nCopos; i++) {
    copos.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 2.2 + 0.5,
      v: Math.random() * 0.6 + 0.2,
      o: Math.random() * Math.PI * 2,
    });
  }

  function destello(x, y) {
    if (reducido) return;
    const tonos = ["#ffffff", "#bfe2ff", "#7cc4ff", "#3b82f6", "#6fe0f0"];
    for (let i = 0; i < 90; i++) {
      const ang = Math.random() * Math.PI * 2;
      const vel = Math.random() * 7 + 2;
      chispas.push({
        x, y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 2,
        r: Math.random() * 3 + 1.5,
        c: tonos[i % tonos.length],
        vida: 90,
        copo: i % 4 === 0,
      });
    }
  }

  function dibujarCopo(x, y, r) {
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      ctx.moveTo(x - Math.cos(a) * r * 2, y - Math.sin(a) * r * 2);
      ctx.lineTo(x + Math.cos(a) * r * 2, y + Math.sin(a) * r * 2);
    }
    ctx.stroke();
  }

  function bucle() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(240,248,255,.8)";
    for (const c of copos) {
      c.y += c.v;
      c.o += 0.012;
      c.x += Math.sin(c.o) * 0.35;
      if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    chispas = chispas.filter((p) => p.vida > 0);
    for (const p of chispas) {
      p.vy += 0.12;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.vida--;
      ctx.globalAlpha = Math.min(1, p.vida / 30);
      if (p.copo) {
        ctx.strokeStyle = p.c;
        ctx.lineWidth = 1.2;
        dibujarCopo(p.x, p.y, p.r);
      } else {
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(bucle);
  }
  bucle();
})();

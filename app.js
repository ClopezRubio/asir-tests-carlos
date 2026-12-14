(() => {
  "use strict";

  const data = window.ASIR_DATA;
  const app = document.querySelector("#app");
  const liveRegion = document.querySelector("#live-region");
  const themeButton = document.querySelector("#theme-toggle");
  const storageKey = "asir-test-lab-progress-v1";
  let sesion = null;

  const escapar = (texto = "") => String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const normalizarUrlDaypo = (url = "") => String(url).replace(/#test\/?$/, "").replace(/\/$/, "");

  function obtenerReferenciaDaypo(test) {
    const urlFuente = normalizarUrlDaypo(test.fuente?.url);
    return (data.enlacesDaypo || []).find((enlace) => normalizarUrlDaypo(enlace.url) === urlFuente);
  }

  function renderExplicacion(pregunta) {
    const referencia = pregunta.referencia;
    if (!pregunta.explicacion && !referencia) return "";
    const pagina = referencia?.pagina ? ` · ${/[–,-]/.test(String(referencia.pagina)) ? "págs." : "pág."} ${referencia.pagina}` : "";
    const fuente = referencia ? [referencia.libro, referencia.edicion].filter(Boolean).join(" · ") + pagina : "";
    return `<div class="answer-explanation">
      ${pregunta.explicacion ? `<strong>¿Por qué?</strong><p>${escapar(pregunta.explicacion)}</p>` : ""}
      ${fuente ? `<div class="book-reference"><span aria-hidden="true">▤</span><span><strong>En el libro:</strong> ${escapar(fuente)}</span></div>` : ""}
    </div>`;
  }

  const barajar = (lista) => {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  function leerProgreso() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  }

  function guardarResultado(testId, porcentaje) {
    const progreso = leerProgreso();
    const anterior = progreso[testId] || { intentos: 0, mejor: 0 };
    progreso[testId] = {
      intentos: anterior.intentos + 1,
      mejor: Math.max(anterior.mejor, porcentaje),
      ultimo: porcentaje,
      fecha: new Date().toISOString()
    };
    localStorage.setItem(storageKey, JSON.stringify(progreso));
  }

  function anunciar(mensaje) {
    liveRegion.textContent = "";
    window.setTimeout(() => { liveRegion.textContent = mensaje; }, 20);
  }

  function navegar(ruta) {
    window.location.hash = ruta;
  }

  function renderInicio() {
    document.title = "ASIR Test Lab";
    const progreso = leerProgreso();
    const totalPreguntas = data.tests.reduce((total, test) => total + test.preguntas.length, 0);
    const totalEnlaces = data.enlacesDaypo?.length || 0;
    app.innerHTML = `
      <section class="hero">
        <div class="eyebrow">Banco personal de preguntas</div>
        <h1>Practica ASIR.<br><span>Comprueba lo que sabes.</span></h1>
        <p>Elige una asignatura, realiza un test y recibe la corrección al instante. Tus resultados se guardan en este dispositivo para que puedas comprobar tu progreso.</p>
      </section>

      <div class="section-head">
        <h2>Asignaturas</h2>
        <p>${data.tests.length} tests interactivos · ${totalPreguntas} preguntas · ${totalEnlaces} Daypo catalogados</p>
      </div>
      <section class="subject-grid" aria-label="Listado de asignaturas">
        ${data.asignaturas.map((asignatura) => {
          const tests = data.tests.filter((test) => test.asignaturaId === asignatura.id);
          const enlaces = (data.enlacesDaypo || []).filter((enlace) => enlace.asignaturaId === asignatura.id);
          const intentos = tests.reduce((total, test) => total + (progreso[test.id]?.intentos || 0), 0);
          const tieneContenido = tests.length || enlaces.length;
          const resumen = tests.length
            ? `${tests.length} test${tests.length === 1 ? "" : "s"} · ${intentos} intento${intentos === 1 ? "" : "s"}`
            : `${enlaces.length} Daypo pendiente${enlaces.length === 1 ? "" : "s"}`;
          const contenido = `
            <span class="subject-code">${escapar(asignatura.codigo)}</span>
            <h3>${escapar(asignatura.nombre)}</h3>
            <div class="subject-meta">
              <span>${tieneContenido ? resumen : "Sin tests todavía"}</span>
              ${tieneContenido ? '<span class="subject-arrow">→</span>' : ""}
            </div>`;
          return tieneContenido
            ? `<button class="subject-card" style="--subject:${asignatura.color}" data-subject="${asignatura.id}">${contenido}</button>`
            : `<article class="subject-card empty" style="--subject:${asignatura.color}">${contenido}</article>`;
        }).join("")}
      </section>`;
  }

  function renderAsignatura(asignaturaId) {
    const asignatura = data.asignaturas.find((item) => item.id === asignaturaId);
    if (!asignatura) return renderNoEncontrado();
    const tests = data.tests.filter((test) => test.asignaturaId === asignaturaId);
    const enlaces = (data.enlacesDaypo || []).filter((enlace) => enlace.asignaturaId === asignaturaId);
    const progreso = leerProgreso();
    document.title = `${asignatura.codigo} · ASIR Test Lab`;

    app.innerHTML = `
      <nav class="breadcrumb" aria-label="Migas de pan">
        <button class="link-button" data-action="home">Asignaturas</button><span>/</span><span>${escapar(asignatura.codigo)}</span>
      </nav>
      <header class="page-heading">
        <div class="page-icon" style="background:${asignatura.color}">${escapar(asignatura.codigo)}</div>
        <div>
          <h1>${escapar(asignatura.nombre)}</h1>
          <p>${escapar(asignatura.descripcion)}</p>
        </div>
      </header>
      <div class="section-head">
        <h2>Tests disponibles</h2>
        <p>${tests.length} encontrado${tests.length === 1 ? "" : "s"}</p>
      </div>
      <section class="test-list">
        ${tests.length ? tests.map((test) => {
          const guardado = progreso[test.id];
          const referencia = obtenerReferenciaDaypo(test);
          return `
            <article class="test-card">
              <div>
                <div class="test-title-row">
                  <h3>${escapar(test.titulo)}</h3>
                  ${referencia ? `<span class="priority-badge ${referencia.prioridad === "Muy importante" ? "important" : "recommended"}">${escapar(referencia.prioridad)}</span>` : ""}
                </div>
                ${test.fuente ? `<p class="test-source-name">Banco independiente · ${escapar(test.fuente.nombre)}</p>` : ""}
                <p>${escapar(test.descripcion)}</p>
                <div class="test-tags">
                  <span class="tag">${test.preguntas.length} preguntas</span>
                  <span class="tag">4 opciones</span>
                  <span class="tag">Corrección inmediata</span>
                  <span class="tag">Actualizado: ${escapar(test.actualizado)}</span>
                </div>
              </div>
              <div class="test-actions">
                <button class="primary-button" data-setup-test="${test.id}">Preparar test</button>
                <div class="best-score">${guardado ? `Mejor resultado: <strong>${guardado.mejor}%</strong>` : "Todavía sin intentos"}</div>
              </div>
            </article>`;
        }).join("") : '<div class="empty-state">Todavía no hay tests en esta asignatura.</div>'}
      </section>
      ${tests.length ? '<p class="source-note">Cada tarjeta corresponde a un Daypo independiente; no se mezclan preguntas de fuentes distintas. Los bancos conservan las respuestas indicadas en su fuente y, cuando una pregunta no traía cuatro opciones, solo se han añadido distractores para mantener el formato.</p>' : ""}
      ${enlaces.length ? `
        <div class="section-head catalog-heading">
          <div>
            <h2>Todos los Daypo de la asignatura</h2>
            <p class="section-description">Cada banco se mantiene separado y conserva la relevancia indicada en Notion.</p>
          </div>
          <p>${enlaces.filter((enlace) => enlace.importado).length} importado${enlaces.filter((enlace) => enlace.importado).length === 1 ? "" : "s"} · ${enlaces.filter((enlace) => !enlace.importado).length} pendiente${enlaces.filter((enlace) => !enlace.importado).length === 1 ? "" : "s"}</p>
        </div>
        <section class="daypo-list" aria-label="Enlaces Daypo prioritarios">
          ${enlaces.map((enlace) => `
            <a class="daypo-card" href="${escapar(enlace.url)}" target="_blank" rel="noopener noreferrer">
              <div>
                <div class="daypo-badges">
                  <span class="priority-badge ${enlace.prioridad === "Muy importante" ? "important" : "recommended"}">${escapar(enlace.prioridad)}</span>
                  <span class="import-badge ${enlace.importado ? "done" : "pending"}">${enlace.importado ? "Importado" : "Pendiente"}</span>
                </div>
                <h3>${escapar(enlace.titulo)}</h3>
                <p>${enlace.preguntas} preguntas en la fuente</p>
              </div>
              <span class="external-mark" aria-hidden="true">↗</span>
            </a>`).join("")}
        </section>` : ""}`;
  }

  function renderPreparacion(testId) {
    const test = data.tests.find((item) => item.id === testId);
    if (!test) return renderNoEncontrado();
    const asignatura = data.asignaturas.find((item) => item.id === test.asignaturaId);
    document.title = `Preparar ${test.titulo} · ASIR Test Lab`;

    app.innerHTML = `
      <nav class="breadcrumb" aria-label="Migas de pan">
        <button class="link-button" data-subject="${asignatura.id}">${escapar(asignatura.codigo)}</button><span>/</span><span>Preparar test</span>
      </nav>
      <section class="setup-card">
        <div class="eyebrow">${escapar(asignatura.codigo)} · Configuración</div>
        <h1>${escapar(test.titulo)}</h1>
        <p>Selecciona cuántas preguntas quieres practicar. Las respuestas se corregirán en el momento y al final podrás repetir únicamente las que hayas fallado.</p>
        <div class="setup-options">
          <div class="setup-option">
            <label for="question-count">Número de preguntas</label>
            <select id="question-count">
              <option value="10">10 preguntas</option>
              <option value="20">20 preguntas</option>
              <option value="30">30 preguntas</option>
              <option value="all" selected>Todas (${test.preguntas.length})</option>
            </select>
          </div>
          <div class="setup-option">
            <label for="question-order">Orden</label>
            <select id="question-order">
              <option value="random" selected>Aleatorio</option>
              <option value="original">Orden del banco</option>
            </select>
          </div>
        </div>
        <div class="setup-buttons">
          <button class="primary-button" data-start-test="${test.id}">Comenzar</button>
          <button class="secondary-button" data-subject="${asignatura.id}">Cancelar</button>
        </div>
      </section>`;
  }

  function prepararPreguntas(preguntas, aleatorio = true) {
    const preparadas = preguntas.map((pregunta) => {
      const correctaTexto = pregunta.respuestas[pregunta.correcta];
      const respuestas = aleatorio ? barajar(pregunta.respuestas) : [...pregunta.respuestas];
      return { ...pregunta, respuestas, correcta: respuestas.indexOf(correctaTexto) };
    });
    return aleatorio ? barajar(preparadas) : preparadas;
  }

  function iniciarTest(testId, preguntasPersonalizadas = null) {
    const test = data.tests.find((item) => item.id === testId);
    const selectorCantidad = document.querySelector("#question-count");
    const selectorOrden = document.querySelector("#question-order");
    const aleatorio = preguntasPersonalizadas ? true : selectorOrden?.value !== "original";
    const cantidad = preguntasPersonalizadas
      ? preguntasPersonalizadas.length
      : selectorCantidad?.value === "all" ? test.preguntas.length : Number(selectorCantidad?.value || test.preguntas.length);
    const base = preguntasPersonalizadas || test.preguntas;
    const preguntas = prepararPreguntas(base, aleatorio).slice(0, cantidad);

    sesion = {
      testId,
      preguntas,
      indice: 0,
      aciertos: 0,
      fallos: 0,
      respondida: false,
      seleccionada: null,
      falladas: []
    };
    renderPregunta();
  }

  function renderPregunta() {
    const test = data.tests.find((item) => item.id === sesion.testId);
    const pregunta = sesion.preguntas[sesion.indice];
    const numero = sesion.indice + 1;
    const progreso = Math.round((numero / sesion.preguntas.length) * 100);
    document.title = `Pregunta ${numero} de ${sesion.preguntas.length} · ASIR Test Lab`;

    app.innerHTML = `
      <section class="quiz-wrap">
        <div class="quiz-top">
          <button class="quiz-back" data-quit-test aria-label="Salir del test" title="Salir del test">←</button>
          <div class="progress-wrap">
            <div class="progress-meta"><span>${escapar(test.titulo)}</span><span>${numero} / ${sesion.preguntas.length}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${progreso}%"></div></div>
          </div>
          <div class="scoreboard">
            <span class="score-pill good">✓ ${sesion.aciertos}</span>
            <span class="score-pill bad">✕ ${sesion.fallos}</span>
          </div>
        </div>
        <article class="quiz-card">
          <div class="question-kicker">Pregunta ${numero}</div>
          <h1 class="question-title">${escapar(pregunta.pregunta)}</h1>
          ${pregunta.codigo ? `<pre class="question-code"><code>${escapar(pregunta.codigo)}</code></pre>` : ""}
          ${pregunta.imagen ? `<figure class="question-media">
            <img src="${escapar(pregunta.imagen)}" alt="${escapar(pregunta.imagenAlt || "Imagen de apoyo para la pregunta")}">
            ${pregunta.imagenPie ? `<figcaption>${escapar(pregunta.imagenPie)}</figcaption>` : ""}
          </figure>` : ""}
          <div class="answer-list" role="group" aria-label="Posibles respuestas">
            ${pregunta.respuestas.map((respuesta, indice) => {
              let clase = "";
              let icono = "";
              if (sesion.respondida) {
                if (indice === pregunta.correcta) { clase = "correct"; icono = "✓"; }
                else if (indice === sesion.seleccionada) { clase = "incorrect"; icono = "✕"; }
                else { clase = "dimmed"; }
              }
              return `<button class="answer ${clase}" data-answer="${indice}" ${sesion.respondida ? "disabled" : ""}>
                <span class="answer-letter">${String.fromCharCode(65 + indice)}</span>
                <span>${escapar(respuesta)}</span>
                <span class="answer-icon">${icono}</span>
              </button>`;
            }).join("")}
          </div>
          ${sesion.respondida ? `
            <div class="feedback ${sesion.seleccionada === pregunta.correcta ? "correct" : "incorrect"}">
              <div class="feedback-summary">
                <strong>${sesion.seleccionada === pregunta.correcta ? "¡Correcto!" : "Respuesta incorrecta."}</strong>
                ${sesion.seleccionada === pregunta.correcta ? "" : `<span>Respuesta correcta: ${escapar(pregunta.respuestas[pregunta.correcta])}</span>`}
              </div>
              ${sesion.seleccionada === pregunta.correcta ? "" : renderExplicacion(pregunta)}
            </div>
            <div class="quiz-next"><button class="primary-button" data-next-question>${numero === sesion.preguntas.length ? "Ver resultado" : "Siguiente →"}</button></div>` : ""}
        </article>
      </section>`;
    app.focus({ preventScroll: true });
  }

  function responder(indice) {
    if (!sesion || sesion.respondida) return;
    const pregunta = sesion.preguntas[sesion.indice];
    sesion.respondida = true;
    sesion.seleccionada = indice;
    if (indice === pregunta.correcta) {
      sesion.aciertos += 1;
      anunciar("Respuesta correcta");
    } else {
      sesion.fallos += 1;
      sesion.falladas.push(pregunta);
      anunciar(`Respuesta incorrecta. La correcta es ${pregunta.respuestas[pregunta.correcta]}`);
    }
    renderPregunta();
  }

  function siguientePregunta() {
    if (sesion.indice < sesion.preguntas.length - 1) {
      sesion.indice += 1;
      sesion.respondida = false;
      sesion.seleccionada = null;
      renderPregunta();
    } else {
      renderResultado();
    }
  }

  function renderResultado() {
    const test = data.tests.find((item) => item.id === sesion.testId);
    const total = sesion.preguntas.length;
    const porcentaje = Math.round((sesion.aciertos / total) * 100);
    guardarResultado(sesion.testId, porcentaje);
    document.title = `Resultado: ${porcentaje}% · ASIR Test Lab`;
    const mensaje = porcentaje >= 90 ? "Dominio excelente" : porcentaje >= 70 ? "Vas por muy buen camino" : porcentaje >= 50 ? "Buena base, toca afianzar" : "Ahora sabes qué debes repasar";

    app.innerHTML = `
      <section class="results-card">
        <div class="result-ring" style="--score:${porcentaje}"><span class="result-number">${porcentaje}%</span></div>
        <div class="eyebrow">Test completado</div>
        <h1>${mensaje}</h1>
        <p>${escapar(test.titulo)}</p>
        <div class="result-stats">
          <div class="result-stat"><strong>${sesion.aciertos}</strong><span>Aciertos</span></div>
          <div class="result-stat"><strong>${sesion.fallos}</strong><span>Fallos</span></div>
          <div class="result-stat"><strong>${total}</strong><span>Preguntas</span></div>
        </div>
        <div class="result-actions">
          ${sesion.falladas.length ? '<button class="primary-button" data-retry-failed>Repetir falladas</button>' : ""}
          <button class="secondary-button" data-repeat-test>Repetir test</button>
          <button class="secondary-button" data-subject="${test.asignaturaId}">Volver a la asignatura</button>
        </div>
      </section>`;
    anunciar(`Test completado. Has obtenido un ${porcentaje} por ciento.`);
  }

  function renderNoEncontrado() {
    app.innerHTML = `<div class="empty-state"><h1>Página no encontrada</h1><p>No hemos podido encontrar ese contenido.</p><button class="primary-button" data-action="home">Volver al inicio</button></div>`;
  }

  function resolverRuta() {
    const hash = window.location.hash || "#/";
    const partes = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    sesion = null;
    if (!partes.length) return renderInicio();
    if (partes[0] === "asignatura" && partes[1]) return renderAsignatura(partes[1]);
    if (partes[0] === "test" && partes[1]) return renderPreparacion(partes[1]);
    return renderNoEncontrado();
  }

  document.addEventListener("click", (evento) => {
    const objetivo = evento.target.closest("[data-action], [data-subject], [data-setup-test], [data-start-test], [data-answer], [data-next-question], [data-quit-test], [data-retry-failed], [data-repeat-test]");
    if (!objetivo) return;
    if (objetivo.dataset.action === "home") navegar("#/");
    else if (objetivo.dataset.subject) navegar(`#/asignatura/${objetivo.dataset.subject}`);
    else if (objetivo.dataset.setupTest) navegar(`#/test/${objetivo.dataset.setupTest}`);
    else if (objetivo.dataset.startTest) iniciarTest(objetivo.dataset.startTest);
    else if (objetivo.dataset.answer !== undefined) responder(Number(objetivo.dataset.answer));
    else if (objetivo.hasAttribute("data-next-question")) siguientePregunta();
    else if (objetivo.hasAttribute("data-quit-test")) {
      const test = data.tests.find((item) => item.id === sesion?.testId);
      navegar(`#/asignatura/${test?.asignaturaId || "iso"}`);
    }
    else if (objetivo.hasAttribute("data-retry-failed")) iniciarTest(sesion.testId, sesion.falladas);
    else if (objetivo.hasAttribute("data-repeat-test")) navegar(`#/test/${sesion.testId}`);
  });

  document.addEventListener("keydown", (evento) => {
    if (!sesion) return;
    if (!sesion.respondida && ["1", "2", "3", "4"].includes(evento.key)) responder(Number(evento.key) - 1);
    else if (sesion.respondida && evento.key === "Enter") siguientePregunta();
  });

  const temaGuardado = localStorage.getItem("asir-test-lab-theme");
  if (temaGuardado) document.documentElement.dataset.theme = temaGuardado;
  themeButton.addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nuevo;
    localStorage.setItem("asir-test-lab-theme", nuevo);
  });

  window.addEventListener("hashchange", resolverRuta);
  resolverRuta();
})();



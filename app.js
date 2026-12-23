(() => {
  "use strict";

  const data = window.ASIR_DATA;
  const app = document.querySelector("#app");
  const liveRegion = document.querySelector("#live-region");
  const themeButton = document.querySelector("#theme-toggle");
  const storageKey = "asir-test-lab-progress-v1";
  const prefijoRepaso = "asir-test-lab-repaso-v1:";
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

  function claveRepaso(testId, preguntaId) {
    return `${prefijoRepaso}${testId}:${preguntaId}`;
  }

  function preguntaGuardada(pregunta) {
    try {
      return localStorage.getItem(claveRepaso(pregunta.testOrigenId, pregunta.id)) === "1";
    } catch {
      return false;
    }
  }

  function guardarParaRepaso(pregunta) {
    try {
      localStorage.setItem(claveRepaso(pregunta.testOrigenId, pregunta.id), "1");
      return true;
    } catch {
      return false;
    }
  }

  function obtenerTestRepaso(asignaturaId) {
    const preguntas = [];
    try {
      for (const test of data.tests) {
        if (test.asignaturaId !== asignaturaId) continue;
        for (const pregunta of test.preguntas) {
          if (localStorage.getItem(claveRepaso(test.id, pregunta.id))) {
            preguntas.push({ ...pregunta, testOrigenId: test.id });
          }
        }
      }
    } catch {
      return { titulo: "Preguntas para repasar", asignaturaId, preguntas: [], esRepaso: true, guardadoNoDisponible: true };
    }
    return { titulo: "Preguntas para repasar", asignaturaId, preguntas, esRepaso: true };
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
          const disponibles = tests.filter((test) => !obtenerReferenciaDaypo(test)?.enWeb).length
            + enlaces.filter((enlace) => enlace.enWeb).length;
          const resumen = tests.length
            ? `${disponibles} test${disponibles === 1 ? "" : "s"} · ${intentos} intento${intentos === 1 ? "" : "s"}`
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
    const repaso = obtenerTestRepaso(asignaturaId);
    const importados = enlaces.filter((enlace) => enlace.importado).length;
    const daypoEnWeb = enlaces.filter((enlace) => enlace.enWeb);
    const pendientesDaypo = enlaces.length - importados - daypoEnWeb.length;
    const pruebasLocales = tests.filter((test) => !obtenerReferenciaDaypo(test)?.enWeb);
    const practicas = tests.filter((test) => obtenerReferenciaDaypo(test)?.enWeb);
    const disponibles = pruebasLocales.length + daypoEnWeb.length;
    const pendientes = repaso.preguntas.length;
    let textoRepaso = "Aquí aparecerán las preguntas que falles o añadas al repaso.";
    if (repaso.guardadoNoDisponible) textoRepaso = "No se puede acceder a las preguntas guardadas en este navegador.";
    else if (pendientes) textoRepaso = `${pendientes} pregunta${pendientes === 1 ? " pendiente" : "s pendientes"} de repasar.`;
    document.title = `${asignatura.codigo} · ASIR Test Lab`;

    const renderTarjetaLocal = (test) => {
      const guardado = progreso[test.id];
      const referencia = obtenerReferenciaDaypo(test);
      return `
        <article class="test-card">
          <div>
            <div class="test-title-row">
              <h3>${escapar(test.titulo)}</h3>
              ${referencia?.prioridad ? `<span class="priority-badge ${referencia.prioridad === "Muy importante" ? "important" : "recommended"}">${escapar(referencia.prioridad)}</span>` : ""}
            </div>
            ${test.fuente ? `<p class="test-source-name">${referencia?.enWeb ? "Práctica complementaria ·" : "Banco independiente ·"} ${escapar(test.fuente.nombre)}</p>` : ""}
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
    };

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
        <p>${disponibles} encontrado${disponibles === 1 ? "" : "s"}</p>
      </div>
      <section class="test-list">
        ${disponibles ? pruebasLocales.map(renderTarjetaLocal).join("") : '<div class="empty-state">Todavía no hay tests en esta asignatura.</div>'}
        ${daypoEnWeb.map((enlace) => `
          <article class="test-card">
            <div>
              <h3>${escapar(enlace.titulo)}</h3>
              <p class="test-source-name">Test original de Daypo</p>
              <div class="test-tags"><span class="tag">${enlace.preguntas} preguntas</span></div>
            </div>
            <div class="test-actions">
              <a class="primary-button test-link" href="#/daypo/${escapar(enlace.id)}">Hacer test completo</a>
            </div>
          </article>`).join("")}
        ${tests.length ? `
          <article class="test-card review-card">
            <div>
              <h3>${repaso.titulo}</h3>
              <p>${textoRepaso}</p>
            </div>
            <div class="test-actions">
              <button class="primary-button" data-setup-review="${asignaturaId}" ${pendientes ? "" : "disabled"}>Preparar repaso</button>
            </div>
          </article>` : ""}
      </section>
      ${tests.length ? '<p class="source-note">El repaso reúne las preguntas que falles y las que añadas desde cada test.</p>' : ""}
      ${practicas.length ? `
        <details class="extra-practice">
          <summary>Prácticas complementarias</summary>
          <div class="test-list">${practicas.map(renderTarjetaLocal).join("")}</div>
        </details>` : ""}
      ${enlaces.length ? `
        <div class="section-head catalog-heading">
          <div>
            <h2>Todos los Daypo de la asignatura</h2>
            <p class="section-description">Abre cada banco en Daypo. Cuando consta en Notion, verás su relevancia.</p>
          </div>
          <p>${importados} importado${importados === 1 ? "" : "s"}${daypoEnWeb.length ? ` · ${daypoEnWeb.length} integrados` : ""}${pendientesDaypo ? ` · ${pendientesDaypo} pendiente${pendientesDaypo === 1 ? "" : "s"}` : ""}</p>
        </div>
        <section class="daypo-list" aria-label="Enlaces a Daypo">
          ${enlaces.map((enlace) => `
            <a class="daypo-card" href="${escapar(enlace.url)}" target="_blank" rel="noopener noreferrer">
              <div>
                <div class="daypo-badges">
                  ${enlace.prioridad ? `<span class="priority-badge ${enlace.prioridad === "Muy importante" ? "important" : "recommended"}">${escapar(enlace.prioridad)}</span>` : ""}
                  <span class="import-badge ${enlace.importado || enlace.enWeb ? "done" : "pending"}">${enlace.importado ? "Importado" : enlace.enWeb ? "Test completo" : "Pendiente"}</span>
                </div>
                <h3>${escapar(enlace.titulo)}</h3>
                <p>${enlace.preguntas} preguntas en la fuente</p>
              </div>
              <span class="external-mark" aria-hidden="true">↗</span>
            </a>`).join("")}
        </section>` : ""}`;
  }

  function renderDaypo(enlace) {
    if (!enlace?.enWeb) return renderNoEncontrado();
    const asignatura = data.asignaturas.find((item) => item.id === enlace.asignaturaId);
    if (!asignatura) return renderNoEncontrado();
    const urlTest = `${normalizarUrlDaypo(enlace.url)}#test`;
    document.title = `${enlace.titulo} · ASIR Test Lab`;

    app.innerHTML = `
      <nav class="breadcrumb" aria-label="Migas de pan">
        <button class="link-button" data-subject="${escapar(asignatura.id)}">${escapar(asignatura.codigo)}</button><span>/</span><span>Test original</span>
      </nav>
      <header class="page-heading daypo-heading">
        <div>
          <h1>${escapar(enlace.titulo)}</h1>
          <p>${enlace.preguntas} preguntas · Daypo gestiona la corrección y el resultado.</p>
        </div>
        <a class="secondary-button test-link" href="${escapar(urlTest)}" target="_blank" rel="noopener noreferrer">Abrir en Daypo ↗</a>
      </header>
      <iframe class="daypo-frame" src="${escapar(urlTest)}" title="${escapar(enlace.titulo)} · Test original de Daypo" sandbox="allow-scripts allow-same-origin allow-forms" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function renderPreparacion(test) {
    if (!test) return renderNoEncontrado();
    const asignatura = data.asignaturas.find((item) => item.id === test.asignaturaId);
    if (!asignatura) return renderNoEncontrado();
    document.title = `Preparar ${test.titulo} · ASIR Test Lab`;

    app.innerHTML = `
      <nav class="breadcrumb" aria-label="Migas de pan">
        <button class="link-button" data-subject="${asignatura.id}">${escapar(asignatura.codigo)}</button><span>/</span><span>Preparar test</span>
      </nav>
      <section class="setup-card">
        <div class="eyebrow">${escapar(asignatura.codigo)} · Configuración</div>
        <h1>${escapar(test.titulo)}</h1>
        ${test.esRepaso && !test.preguntas.length ? `
          <p>${test.guardadoNoDisponible ? "No se puede acceder a las preguntas guardadas en este navegador." : "Ya no quedan preguntas pendientes de repasar en esta asignatura."}</p>
          <div class="setup-buttons"><button class="secondary-button" data-subject="${asignatura.id}">Volver a la asignatura</button></div>` : `
        <p>${test.esRepaso ? "Después de responder puedes quitar la pregunta del repaso si ya la tienes dominada." : "Selecciona cuántas preguntas quieres practicar. Al final podrás repetir las que hayas fallado."}</p>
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
          <button class="primary-button" ${test.esRepaso ? `data-start-review="${asignatura.id}"` : `data-start-test="${test.id}"`}>Comenzar</button>
          <button class="secondary-button" data-subject="${asignatura.id}">Cancelar</button>
        </div>`}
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

  function iniciarTest(test, preguntasPersonalizadas = null) {
    if (!test) return renderNoEncontrado();
    const selectorCantidad = document.querySelector("#question-count");
    const selectorOrden = document.querySelector("#question-order");
    const aleatorio = preguntasPersonalizadas ? true : selectorOrden?.value !== "original";
    const cantidad = preguntasPersonalizadas
      ? preguntasPersonalizadas.length
      : selectorCantidad?.value === "all" ? test.preguntas.length : Number(selectorCantidad?.value || test.preguntas.length);
    const base = preguntasPersonalizadas || (test.esRepaso
      ? test.preguntas
      : test.preguntas.map((pregunta) => ({ ...pregunta, testOrigenId: test.id })));
    if (!base.length) return renderPreparacion(test);
    const preguntas = prepararPreguntas(base, aleatorio).slice(0, cantidad);

    sesion = {
      test,
      preguntas,
      indice: 0,
      aciertos: 0,
      fallos: 0,
      respondida: false,
      seleccionada: null,
      confirmandoRetirada: false,
      avisoRepaso: "",
      terminada: false,
      falladas: []
    };
    renderPregunta();
  }

  function renderPregunta() {
    const test = sesion.test;
    const pregunta = sesion.preguntas[sesion.indice];
    const guardada = preguntaGuardada(pregunta);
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
          <div class="question-header">
            <div class="question-kicker">Pregunta ${numero}</div>
            ${guardada
              ? '<span class="review-saved" data-review-saved tabindex="-1"><span aria-hidden="true">✓</span> En el repaso</span>'
              : '<button type="button" class="secondary-button review-add" data-add-review>Añadir al repaso</button>'}
          </div>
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
            </div>` : ""}
          ${sesion.avisoRepaso ? `<p class="review-notice">${escapar(sesion.avisoRepaso)}</p>` : ""}
          ${sesion.confirmandoRetirada ? `
              <div class="review-confirm" role="group" aria-labelledby="review-confirm-title">
                <strong id="review-confirm-title">¿Quitar esta pregunta del repaso?</strong>
                <p>Si vuelves a fallarla, se guardará de nuevo.</p>
                <div class="quiz-next">
                  <button class="secondary-button" data-cancel-remove-review>Cancelar</button>
                  <button class="primary-button" data-confirm-remove-review>Confirmar retirada</button>
                </div>
              </div>` : sesion.respondida ? `
              <div class="quiz-next">
                ${test.esRepaso && guardada ? '<button class="secondary-button" data-remove-review>Quitar del repaso</button>' : ""}
                <button class="primary-button" data-next-question>${numero === sesion.preguntas.length ? "Ver resultado" : "Siguiente →"}</button>
              </div>` : ""}
        </article>
      </section>`;
    app.focus({ preventScroll: true });
  }

  function responder(indice) {
    if (!sesion || sesion.respondida || sesion.terminada) return;
    const pregunta = sesion.preguntas[sesion.indice];
    sesion.respondida = true;
    sesion.seleccionada = indice;
    if (indice === pregunta.correcta) {
      sesion.aciertos += 1;
      anunciar("Respuesta correcta");
    } else {
      sesion.fallos += 1;
      sesion.falladas.push(pregunta);
      if (!preguntaGuardada(pregunta)) {
        sesion.avisoRepaso = guardarParaRepaso(pregunta)
          ? "Pregunta guardada para repasar."
          : "No se pudo guardar la pregunta para repasar.";
      }
      anunciar(`Respuesta incorrecta. La correcta es ${pregunta.respuestas[pregunta.correcta]}. ${sesion.avisoRepaso}`);
    }
    renderPregunta();
  }

  function anadirAlRepaso() {
    if (!sesion || sesion.terminada || sesion.confirmandoRetirada) return;
    const pregunta = sesion.preguntas[sesion.indice];
    const guardada = guardarParaRepaso(pregunta);
    sesion.avisoRepaso = guardada ? "" : "No se pudo guardar la pregunta para repasar.";
    renderPregunta();
    anunciar(guardada ? "Pregunta añadida al repaso." : sesion.avisoRepaso);
    document.querySelector(guardada ? "[data-review-saved]" : "[data-add-review]")?.focus({ preventScroll: true });
  }

  function confirmarRetirada() {
    if (!sesion?.confirmandoRetirada) return;
    const pregunta = sesion.preguntas[sesion.indice];
    let retirada = false;
    try {
      localStorage.removeItem(claveRepaso(pregunta.testOrigenId, pregunta.id));
      retirada = true;
      sesion.avisoRepaso = "Pregunta quitada del repaso.";
    } catch {
      sesion.avisoRepaso = "No se pudo quitar la pregunta del repaso.";
    }
    sesion.confirmandoRetirada = false;
    renderPregunta();
    anunciar(sesion.avisoRepaso);
    document.querySelector(retirada ? "[data-next-question]" : "[data-remove-review]")?.focus();
  }

  function siguientePregunta() {
    if (!sesion?.respondida || sesion.terminada || sesion.confirmandoRetirada) return;
    if (sesion.indice < sesion.preguntas.length - 1) {
      sesion.indice += 1;
      sesion.respondida = false;
      sesion.seleccionada = null;
      sesion.avisoRepaso = "";
      renderPregunta();
    } else {
      renderResultado();
    }
  }

  function renderResultado() {
    const test = sesion.test;
    sesion.terminada = true;
    const total = sesion.preguntas.length;
    const porcentaje = Math.round((sesion.aciertos / total) * 100);
    if (!test.esRepaso) guardarResultado(test.id, porcentaje);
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
          ${!test.esRepaso && sesion.falladas.length ? '<button class="primary-button" data-retry-failed>Repetir falladas</button>' : ""}
          <button class="secondary-button" data-repeat-test>${test.esRepaso ? "Volver al repaso" : "Repetir test"}</button>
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
    if (partes[0] === "test" && partes[1]) return renderPreparacion(data.tests.find((test) => test.id === partes[1]));
    if (partes[0] === "daypo" && partes[1]) return renderDaypo(data.enlacesDaypo?.find((enlace) => enlace.id === partes[1]));
    if (partes[0] === "repaso" && partes[1]) return renderPreparacion(obtenerTestRepaso(partes[1]));
    return renderNoEncontrado();
  }

  document.addEventListener("click", (evento) => {
    const objetivo = evento.target.closest("[data-action], [data-subject], [data-setup-test], [data-start-test], [data-setup-review], [data-start-review], [data-answer], [data-next-question], [data-quit-test], [data-retry-failed], [data-repeat-test], [data-add-review], [data-remove-review], [data-cancel-remove-review], [data-confirm-remove-review]");
    if (!objetivo) return;
    if (objetivo.dataset.action === "home") navegar("#/");
    else if (objetivo.dataset.subject) navegar(`#/asignatura/${objetivo.dataset.subject}`);
    else if (objetivo.dataset.setupTest) navegar(`#/test/${objetivo.dataset.setupTest}`);
    else if (objetivo.dataset.startTest) iniciarTest(data.tests.find((test) => test.id === objetivo.dataset.startTest));
    else if (objetivo.dataset.setupReview) navegar(`#/repaso/${objetivo.dataset.setupReview}`);
    else if (objetivo.dataset.startReview) iniciarTest(obtenerTestRepaso(objetivo.dataset.startReview));
    else if (objetivo.dataset.answer !== undefined) responder(Number(objetivo.dataset.answer));
    else if (objetivo.hasAttribute("data-next-question")) siguientePregunta();
    else if (objetivo.hasAttribute("data-quit-test")) {
      navegar(`#/asignatura/${sesion.test.asignaturaId}`);
    } else if (objetivo.hasAttribute("data-retry-failed")) iniciarTest(sesion.test, sesion.falladas);
    else if (objetivo.hasAttribute("data-repeat-test")) resolverRuta();
    else if (objetivo.hasAttribute("data-add-review")) anadirAlRepaso();
    else if (objetivo.hasAttribute("data-remove-review") || objetivo.hasAttribute("data-cancel-remove-review")) {
      sesion.confirmandoRetirada = objetivo.hasAttribute("data-remove-review");
      renderPregunta();
      document.querySelector(sesion.confirmandoRetirada ? "[data-cancel-remove-review]" : "[data-remove-review]")?.focus();
    } else if (objetivo.hasAttribute("data-confirm-remove-review")) {
      confirmarRetirada();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (!sesion || sesion.terminada) return;
    if (sesion.confirmandoRetirada) {
      if (evento.key === "Escape") document.querySelector("[data-cancel-remove-review]")?.click();
      return;
    }
    if (!sesion.respondida && ["1", "2", "3", "4"].includes(evento.key)) responder(Number(evento.key) - 1);
    else if (sesion.respondida && evento.key === "Enter" && evento.target === app) siguientePregunta();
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



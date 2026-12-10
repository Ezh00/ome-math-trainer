(function loadKaTeX() {
  const host = "cdn." + "jsdelivr." + "net";
  const path = "/npm/katex@0.16.11/dist";
  const base = "https://" + host + path;

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = base + "/katex.min.css";
  document.head.appendChild(css);

  const s1 = document.createElement("script");
  s1.src = base + "/katex.min.js";
  s1.onload = function () {
    const s2 = document.createElement("script");
    s2.src = base + "/contrib/auto-render.min.js";
    s2.onload = function () {
      renderMath(document.body);
    };
    document.head.appendChild(s2);
  };
  document.head.appendChild(s1);
})();


// Normaliza los problemas existentes (si no tienen 'competition', asume 'OME')
const ALL_PROBLEMS = PROBLEMS.map((p) => ({
  competition: "OME",
  ...p
}));

let filteredProblems = [...ALL_PROBLEMS];
let currentIndex = 0;
let solvedIds = new Set(JSON.parse(localStorage.getItem("ome_solved_ids") || "[]"));

// Referencias DOM
const filterComp = document.getElementById("filter-competition");
const filterTopic = document.getElementById("filter-topic");
const filterYear = document.getElementById("filter-year");
const filterDiff = document.getElementById("filter-difficulty");

function renderMath(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
}

// Poblar desplegables de Tema y Año dinámicamente
function initFilters() {
  const topics = [...new Set(ALL_PROBLEMS.map((p) => p.topic))].sort();
  topics.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    filterTopic.appendChild(opt);
  });

  const years = [...new Set(ALL_PROBLEMS.map((p) => p.year))].sort((a, b) => b - a);
  years.forEach((y) => {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    filterYear.appendChild(opt);
  });
}

function applyFilters() {
  const compVal = filterComp.value;
  const topicVal = filterTopic.value;
  const yearVal = filterYear.value;
  const diffVal = filterDiff.value;

  filteredProblems = ALL_PROBLEMS.filter((p) => {
    return (
      (compVal === "all" || p.competition === compVal) &&
      (topicVal === "all" || p.topic === topicVal) &&
      (yearVal === "all" || String(p.year) === yearVal) &&
      (diffVal === "all" || p.difficulty === diffVal)
    );
  });

  currentIndex = 0;
  renderProblem();
}

function renderProblem() {
  const counterEl = document.getElementById("problem-counter");
  const solvedEl = document.getElementById("solved-counter");
  const cardEl = document.getElementById("problem-card");

  const solvedCount = filteredProblems.filter((p) => solvedIds.has(p.id)).length;
  solvedEl.textContent = `Resueltos ${solvedCount} de ${filteredProblems.length} con estos filtros`;

  if (filteredProblems.length === 0) {
    counterEl.textContent = "Problema 0 de 0";
    cardEl.classList.add("hidden");
    return;
  }

  cardEl.classList.remove("hidden");
  const p = filteredProblems[currentIndex];
  counterEl.textContent = `Problema ${currentIndex + 1} de ${filteredProblems.length}`;

  document.getElementById("badge-competition").textContent = p.competition;
  document.getElementById("badge-topic").textContent = p.topic;
  document.getElementById("badge-year").textContent = p.year;

  const diffBadge = document.getElementById("badge-difficulty");
  diffBadge.textContent = p.difficulty;
  diffBadge.className = `badge badge-diff ${p.difficulty}`;

  const qEl = document.getElementById("problem-question");
  qEl.innerHTML = p.question;

  document.getElementById("answer-input").value = "";
  document.getElementById("feedback-box").className = "feedback-box hidden";
  document.getElementById("hint-box").className = "helper-box hint-box hidden";
  document.getElementById("solution-box").className = "helper-box solution-box hidden";

  document.getElementById("hint-box").innerHTML = `<strong>Pista:</strong> ${p.hint}`;
  document.getElementById("solution-box").innerHTML = `<strong>Solución:</strong> ${p.solution}`;

  renderMath(cardEl);
}

function normalizeAnswer(str) {
  return String(str).trim().toLowerCase().replace(/\s+/g, "");
}

function checkAnswer() {
  if (filteredProblems.length === 0) return;
  const p = filteredProblems[currentIndex];
  const userAns = normalizeAnswer(document.getElementById("answer-input").value);
  const correctAns = normalizeAnswer(p.answer);
  const feedback = document.getElementById("feedback-box");

  if (!userAns) return;

  if (userAns === correctAns) {
    feedback.textContent = "¡Correcto!";
    feedback.className = "feedback-box correct";
    solvedIds.add(p.id);
    localStorage.setItem("ome_solved_ids", JSON.stringify([...solvedIds]));
    const solvedCount = filteredProblems.filter((item) => solvedIds.has(item.id)).length;
    document.getElementById("solved-counter").textContent = `Resueltos ${solvedCount} de ${filteredProblems.length} con estos filtros`;
  } else {
    feedback.textContent = "Incorrecto. Revisa tu planteamiento o consulta la pista.";
    feedback.className = "feedback-box wrong";
  }
}

// Eventos Práctica
[filterComp, filterTopic, filterYear, filterDiff].forEach((el) =>
  el.addEventListener("change", applyFilters)
);

document.getElementById("btn-reset-filters").addEventListener("click", () => {
  filterComp.value = "all";
  filterTopic.value = "all";
  filterYear.value = "all";
  filterDiff.value = "all";
  applyFilters();
});

document.getElementById("btn-check").addEventListener("click", checkAnswer);
document.getElementById("answer-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkAnswer();
});

document.getElementById("btn-hint").addEventListener("click", () => {
  const box = document.getElementById("hint-box");
  box.classList.toggle("hidden");
  renderMath(box);
});

document.getElementById("btn-solution").addEventListener("click", () => {
  const box = document.getElementById("solution-box");
  box.classList.toggle("hidden");
  renderMath(box);
});

document.getElementById("btn-prev").addEventListener("click", () => {
  if (filteredProblems.length === 0) return;
  currentIndex = (currentIndex - 1 + filteredProblems.length) % filteredProblems.length;
  renderProblem();
});

document.getElementById("btn-next").addEventListener("click", () => {
  if (filteredProblems.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredProblems.length;
  renderProblem();
});

// Pestañas principales
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// SIMULACRO CRONOMETRADO
let mockTimerInterval = null;
let currentMockProblems = [];

document.getElementById("btn-start-mock").addEventListener("click", () => {
  const comp = document.getElementById("mock-competition").value;
  const pool = comp === "all" ? [...ALL_PROBLEMS] : ALL_PROBLEMS.filter((p) => p.competition === comp);

  if (pool.length === 0) {
    alert("Aún no hay problemas cargados para esta competición.");
    return;
  }

  const count = comp === "Concurso de Primavera" ? Math.min(15, pool.length) : Math.min(10, pool.length);
  const minutes = comp === "TMUA" ? 75 : 90;

  // Barajar aleatoriamente (Fisher-Yates)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  currentMockProblems = pool.slice(0, count);

  document.getElementById("mock-title").textContent =
    comp === "all" ? "Simulacro Mixto" : `Simulacro ${comp}`;
  document.getElementById("mock-progress-text").textContent = ` · ${count} problemas`;

  const listEl = document.getElementById("mock-questions-list");
  listEl.innerHTML = "";

  currentMockProblems.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "card mock-item";
    item.innerHTML = `
      <div class="badges-row">
        <span class="badge badge-comp">${p.competition}</span>
        <span class="badge badge-topic">${p.topic}</span>
        <span class="badge badge-year">${p.year}</span>
      </div>
      <div><strong>Problema ${idx + 1}:</strong> ${p.question}</div>
      <input type="text" id="mock-ans-${idx}" placeholder="Tu respuesta..." />
    `;
    listEl.appendChild(item);
  });

  renderMath(listEl);

  document.getElementById("mock-setup").classList.add("hidden");
  document.getElementById("mock-results").classList.add("hidden");
  document.getElementById("mock-active").classList.remove("hidden");

  let secondsLeft = minutes * 60;
  clearInterval(mockTimerInterval);
  updateTimerDisplay(secondsLeft);

  mockTimerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay(secondsLeft);
    if (secondsLeft <= 0) {
      finishMock();
    }
  }, 1000);
});

function updateTimerDisplay(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  document.getElementById("mock-timer").textContent = `${m}:${s}`;
}

function finishMock() {
  clearInterval(mockTimerInterval);
  let score = 0;
  let breakdownHtml = "";

  currentMockProblems.forEach((p, idx) => {
    const userVal = normalizeAnswer(document.getElementById(`mock-ans-${idx}`).value);
    const isOk = userVal === normalizeAnswer(p.answer);
    if (isOk) score++;

    breakdownHtml += `
      <div class="helper-box ${isOk ? "hint-box" : "solution-box"}" style="margin-top:0.75rem;">
        <strong>Problema ${idx + 1} (${p.competition} · ${p.topic}):</strong>
        ${isOk ? "✅ Correcto" : `❌ Tu respuesta: "${userVal || "en blanco"}" · Correcta: <strong>${p.answer}</strong>`}
        <div style="margin-top:0.4rem;">${p.solution}</div>
      </div>
    `;
  });

  const resultsEl = document.getElementById("mock-results");
  resultsEl.innerHTML = `
    <h2>Resultado del Simulacro: ${score} / ${currentMockProblems.length}</h2>
    <button id="btn-new-mock" class="btn-secondary" style="margin-top:0.75rem;">Hacer otro simulacro</button>
    ${breakdownHtml}
  `;

  document.getElementById("mock-active").classList.add("hidden");
  resultsEl.classList.remove("hidden");
  renderMath(resultsEl);

document.getElementById("btn-new-mock").addEventListener("click", () => {
resultsEl.classList.add("hidden");
document.getElementById("mock-setup").classList.remove("hidden");
});
}
document.getElementById("btn-submit-mock").addEventListener("click", finishMock);
// SECCIÓN TEORÍA
function renderTheory(cat = "all") {
const listEl = document.getElementById("theory-list");
listEl.innerHTML = "";
const items = cat === "all" ? THEORY_ITEMS : THEORY_ITEMS.filter((t) => t.category === cat);
items.forEach((t) => {
const card = document.createElement("div");
card.className = "card theory-card";
card.innerHTML = `<span class="theory-tag">${t.category}</span> <h3>${t.title}</h3> <div>${t.content}</div>`;
listEl.appendChild(card);
});
renderMath(listEl);
}
document.querySelectorAll(".theory-chip").forEach((chip) => {
chip.addEventListener("click", () => {
document.querySelectorAll(".theory-chip").forEach((c) => c.classList.remove("active"));
chip.classList.add("active");
renderTheory(chip.dataset.theory);
});
});
// Inicializar al cargar
window.addEventListener("DOMContentLoaded", () => {
initFilters();
applyFilters();
renderTheory();
});
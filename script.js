"use strict";

const suturas = [
  "Sutura simples contínua",
  "Sutura Wolf",
  "Sutura Wolf contínua",
  "Sutura Cushing",
  "Sutura Lambert",
  "Sutura zigue-zague",
  "Sutura simples",
  "Sutura intradérmica",
  "Sutura Schieden",
  "Sutura festonada",
];

const STORAGE_KEYS = {
  history: "sorteadorSuturas.history.v1",
  counts: "sorteadorSuturas.counts.v1",
};
const MAX_HISTORY = 10;
const SPIN_DURATION = 1500;

const elements = {
  die: document.getElementById("die"),
  faceList: document.getElementById("faceList"),
  resultName: document.getElementById("resultName"),
  resultHint: document.getElementById("resultHint"),
  rollButton: document.getElementById("rollButton"),
  totalRolls: document.getElementById("totalRolls"),
  techniqueCount: document.getElementById("techniqueCount"),
  historyList: document.getElementById("historyList"),
  emptyHistory: document.getElementById("emptyHistory"),
  clearHistory: document.getElementById("clearHistory"),
  techniqueStats: document.getElementById("techniqueStats"),
};

let currentRotation = 0;
let isRolling = false;
const storedHistory = loadJSON(STORAGE_KEYS.history, []);
const storedCounts = loadJSON(STORAGE_KEYS.counts, {});
let history = Array.isArray(storedHistory)
  ? storedHistory.slice(0, MAX_HISTORY)
  : [];
let counts =
  storedCounts &&
  typeof storedCounts === "object" &&
  !Array.isArray(storedCounts)
    ? storedCounts
    : {};

function loadJSON(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    localStorage.setItem(STORAGE_KEYS.counts, JSON.stringify(counts));
  } catch {
    elements.resultHint.textContent =
      "Sorteio realizado. O navegador não permitiu salvar o histórico.";
  }
}

function createDieFaces() {
  suturas.forEach((name, index) => {
    const face = document.createElement("span");
    face.className = "face";
    face.textContent = name.replace(/^Sutura /i, "");
    const angle = (index * 36 - 90) * (Math.PI / 180);
    const radius = 34;
    face.style.setProperty("--x", `${50 + Math.cos(angle) * radius}%`);
    face.style.setProperty("--y", `${50 + Math.sin(angle) * radius}%`);
    elements.faceList.appendChild(face);
  });
}

function randomIndex(max) {
  // Math.random é suficiente para um sorteio didático sem finalidade de segurança.
  return Math.floor(Math.random() * max);
}

function renderHistory() {
  elements.historyList.replaceChildren();
  elements.emptyHistory.hidden = history.length > 0;
  elements.clearHistory.disabled = history.length === 0;

  history.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history-item";

    const name = document.createElement("span");
    name.className = "history-name";
    name.textContent = item.name;

    const time = document.createElement("time");
    time.className = "history-time";
    time.dateTime = item.date;
    const date = new Date(item.date);
    time.textContent = Number.isNaN(date.getTime())
      ? ""
      : date.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        });

    li.append(name, time);
    elements.historyList.appendChild(li);
  });
}

function renderStats() {
  const total = Object.values(counts).reduce((sum, value) => {
    return sum + (Number.isFinite(value) && value > 0 ? value : 0);
  }, 0);

  elements.totalRolls.textContent = String(total);
  elements.techniqueCount.textContent = String(suturas.length);
  elements.techniqueStats.replaceChildren();

  suturas.forEach((name) => {
    const li = document.createElement("li");
    li.className = "technique-item";

    const label = document.createElement("span");
    label.className = "technique-name";
    label.textContent = name;

    const count = document.createElement("span");
    count.className = "technique-count";
    count.textContent = String(Number(counts[name]) || 0);
    count.setAttribute("aria-label", `${count.textContent} sorteios`);

    li.append(label, count);
    elements.techniqueStats.appendChild(li);
  });
}

function finishRoll(chosenIndex) {
  const chosenName = suturas[chosenIndex];
  const selectedFace = elements.faceList.children[chosenIndex];

  selectedFace.classList.add("active");
  elements.resultName.textContent = chosenName;
  elements.resultHint.textContent = "Resultado registrado no histórico.";

  const record = { name: chosenName, date: new Date().toISOString() };
  history.unshift(record);
  history = history.slice(0, MAX_HISTORY);
  counts[chosenName] = (Number(counts[chosenName]) || 0) + 1;

  saveData();
  renderHistory();
  renderStats();

  elements.die.disabled = false;
  elements.rollButton.disabled = false;
  elements.die.classList.remove("rolling");
  isRolling = false;

  if (typeof navigator.vibrate === "function") {
    navigator.vibrate(45);
  }
}

function rollDie() {
  if (isRolling) return;

  isRolling = true;
  elements.die.disabled = true;
  elements.rollButton.disabled = true;
  elements.die.classList.add("rolling");
  elements.resultName.textContent = "Sorteando…";
  elements.resultHint.textContent = "Aguarde o resultado.";
  Array.from(elements.faceList.children).forEach((face) =>
    face.classList.remove("active"),
  );

  const chosenIndex = randomIndex(suturas.length);
  const faceAngle = chosenIndex * 36 - 90;
  const targetAngle = -90 - faceAngle;
  const normalizedDelta = (((targetAngle - currentRotation) % 360) + 360) % 360;
  const extraTurns = 4 + randomIndex(3);

  currentRotation += extraTurns * 360 + normalizedDelta;
  elements.die.style.transform = `rotate(${currentRotation}deg)`;

  // O temporizador também funciona quando o usuário prefere movimento reduzido.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.setTimeout(
    () => finishRoll(chosenIndex),
    prefersReducedMotion ? 20 : SPIN_DURATION,
  );
}

function clearHistory() {
  if (isRolling || history.length === 0) return;
  history = [];
  counts = {};
  saveData();
  renderHistory();
  renderStats();
  elements.resultHint.textContent = "Histórico e estatísticas limpos.";
}

createDieFaces();
renderHistory();
renderStats();

elements.die.addEventListener("click", rollDie);
elements.rollButton.addEventListener("click", rollDie);
elements.clearHistory.addEventListener("click", clearHistory);

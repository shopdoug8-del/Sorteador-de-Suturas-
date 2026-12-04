const suturas = [
  "sutura simples continua",
  "sutura wolf",
  "sutura wolf continua",
  "sutura cushing",
  "sutura lambert",
  "sutura zigue-zigua",
  "sutura simples",
  "sutura intradérmica",
  "sutura schieden",
  "sutura festonada",
];

const die = document.getElementById("die");
const faceList = document.getElementById("faceList");
const resultName = document.getElementById("resultName");
const rollButton = document.getElementById("rollButton");

let currentRotation = 0;
let isRolling = false;

const suturaFaces = suturas.map((name, index) => {
  const face = document.createElement("span");
  face.className = "face";
  face.textContent = name;

  const angle = (index * 36 - 90) * (Math.PI / 180);
  const radius = 34;
  const x = 50 + Math.cos(angle) * radius;
  const y = 50 + Math.sin(angle) * radius;

  face.style.setProperty("--x", `${x}%`);
  face.style.setProperty("--y", `${y}%`);
  faceList.appendChild(face);
  return face;
});

function rollDie() {
  if (isRolling) return;

  isRolling = true;
  die.classList.add("rolling");
  rollButton.disabled = true;
  resultName.textContent = "Girando…";
  suturaFaces.forEach((face) => face.classList.remove("active"));

  const chosenIndex = Math.floor(Math.random() * suturas.length);
  const extraTurns = 4 + Math.floor(Math.random() * 3);
  const wobble = (Math.random() - 0.5) * 18;
  currentRotation += extraTurns * 360 + wobble;

  die.style.transform = `rotate(${currentRotation}deg) scale(.98)`;

  let fallbackTimer = window.setTimeout(finishRoll, 2100);
  die.addEventListener(
    "transitionend",
    (event) => {
      if (event.propertyName === "transform") {
        window.clearTimeout(fallbackTimer);
        finishRoll();
      }
    },
    { once: true },
  );

  function finishRoll() {
    suturaFaces[chosenIndex].classList.add("active");
    resultName.textContent = suturas[chosenIndex];
    die.classList.remove("rolling");
    rollButton.disabled = false;
    isRolling = false;

    if (navigator.vibrate) navigator.vibrate(45);
  }
}

die.addEventListener("click", rollDie);
rollButton.addEventListener("click", rollDie);

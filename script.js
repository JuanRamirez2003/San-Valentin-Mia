// ELEMENTOS
const game = document.getElementById("game");
const scoreSpan = document.getElementById("score");
const music = document.getElementById("music");

// ESTADO
let score = 0;
const goal = 10;

const positives = ["❤️","💖","💕","😍","🥰"];
const negatives = ["💣","💔","😢","😡"];

// INICIAR MÚSICA (por políticas del navegador)
document.body.addEventListener("click", () => {
  music.currentTime = 13;
  music.play();
}, { once: true });
function confetti() {
  const emojis = ["🎉","💖","✨","💘","🌸"];
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < 50; i++) {
    const c = document.createElement("div");
    c.classList.add("confetti");
    c.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // posición inicial en el medio
    c.style.left = centerX + "px";
    c.style.top = centerY + "px";

    // dirección aleatoria
    const dx = (Math.random() - 0.5) * 800; // -400 a +400
    const dy = (Math.random() - 0.5) * 800; // -400 a +400
    c.style.setProperty("--dx", dx + "px");
    c.style.setProperty("--dy", dy + "px");

    document.body.appendChild(c);

    setTimeout(() => c.remove(), 2000);
  }
}

// ------------------
// JUEGO
// ------------------
function createItem() {
  const item = document.createElement("div");
  item.classList.add("item");

  const isBad = Math.random() < 0.35;
  item.textContent = isBad
    ? negatives[Math.floor(Math.random() * negatives.length)]
    : positives[Math.floor(Math.random() * positives.length)];

  item.style.left = Math.random() * 85 + "vw";
  item.style.top = Math.random() * 75 + "vh";

  item.onclick = () => {
    item.remove();
    score += isBad ? -1 : 1;
    if (score < 0) score = 0;
    scoreSpan.textContent = score;

    if (score >= goal) {
      setTimeout(startStory, 500);
    }
  };

  game.appendChild(item);
  setTimeout(() => item.remove(), 3000);
}

const interval = setInterval(() => {
  if (score < goal) createItem();
}, 600);

// ------------------
// HISTORIA
// ------------------
const story = document.getElementById("story");
const storyText = document.getElementById("storyText");
const nextBtn = document.getElementById("nextBtn");

const storyTexts = [
  "Había una chica increíble llamada Mia… 💫",
  "Que con una sonrisa hacía todo mejor ❤️",
  "Que sin darse cuenta se volvió mi lugar favorito 💕",
  "Y hoy quiero preguntarle algo muy importante… 💘"
];

let index = 0;

function startStory() {
  clearInterval(interval);
  game.classList.add("hidden");
  story.classList.remove("hidden");
  showStory();
}

function showStory() {
  storyText.textContent = storyTexts[index];
}

nextBtn.onclick = () => {
  index++;
  if (index < storyTexts.length) {
    showStory();
  } else {
    story.classList.add("hidden");
    question.classList.remove("hidden");
  }
};

// ------------------
// PREGUNTA FINAL
// ------------------
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const final = document.getElementById("final");

function moveNo() {
  noBtn.classList.add("shake");

  setTimeout(() => {
    noBtn.classList.remove("shake");
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 70 + "vw";
    noBtn.style.top = Math.random() * 70 + "vh";
  }, 300);
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);

yesBtn.onclick = () => {
  question.classList.add("hidden");
  final.classList.remove("hidden");
  confetti();
};
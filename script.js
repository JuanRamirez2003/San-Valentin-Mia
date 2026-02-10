// ELEMENTOS
const game = document.getElementById("game");
const scoreSpan = document.getElementById("score");
const music = document.getElementById("music");
const story = document.getElementById("story");
const storyText = document.getElementById("storyText");
const nextBtn = document.getElementById("nextBtn");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const final = document.getElementById("final");

// ESTADO
let score = 0;
const goal = 10;
const positives = ["❤️","💖","💕","😍","🥰"];
const negatives = ["💣","💔","😢","😡"];
let index = 0;

// HISTORIA
const storyTexts = [
  "Había una chica increíble llamada Mia… 💫",
  "Que con una sonrisa hacía todo mejor ❤️",
  "Que sin darse cuenta se volvió mi lugar favorito 💕",
  "Y hoy quiero preguntarle algo muy importante… 💘"
];

// ------------------
// INICIAR MÚSICA DESDE EL SEGUNDO 13
// ------------------
document.body.addEventListener("click", () => {
  music.currentTime = 13;
  music.play();
}, { once: true });

// ------------------
// JUEGO DE CORAZONES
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

    if (!isBad) explodeHearts(item);
    
    if (score >= goal) setTimeout(startStory, 500);
  };

  game.appendChild(item);
  setTimeout(() => item.remove(), 3000);
}

const interval = setInterval(() => { if(score<goal) createItem(); }, 600);

// ------------------
// HISTORIA
// ------------------
function startStory() {
  clearInterval(interval);
  game.classList.add("hidden");
  story.classList.remove("hidden");
  showStory();
}

function showStory() { storyText.textContent = storyTexts[index]; }

nextBtn.onclick = () => {
  index++;
  if (index < storyTexts.length) showStory();
  else { story.classList.add("hidden"); question.classList.remove("hidden"); }
};

// ------------------
// CONFETI EXPLOSIVO DESDE EL CENTRO
// ------------------
function confetti() {
  const emojis = ["🎉","💖","✨","💘","🌸"];
  const centerX = window.innerWidth/2;
  const centerY = window.innerHeight/2;

  for (let i=0;i<50;i++){
    const c = document.createElement("div");
    c.classList.add("confetti");
    c.textContent = emojis[Math.floor(Math.random()*emojis.length)];

    c.style.left = centerX + "px";
    c.style.top = centerY + "px";

    const dx = (Math.random()-0.5)*800;
    const dy = (Math.random()-0.5)*800;
    c.style.setProperty("--dx", dx+"px");
    c.style.setProperty("--dy", dy+"px");

    document.body.appendChild(c);
    setTimeout(()=>c.remove(),2000);
  }
}

// ------------------
// CORAZONES FLOTANDO DE FONDO
// ------------------
function floatingHearts() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.textContent = "💖";
  heart.style.left = Math.random()*90+"vw";
  heart.style.animationDuration = 4 + Math.random()*3+"s"; // 4-7s
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),7000);
}
setInterval(floatingHearts, 800);


// ------------------
// EXPLOSIÓN DE CORAZONES AL TOCAR UN ITEM POSITIVO
// ------------------
function explodeHearts(item) {
   const emojis = ["🎉","💖","✨","💘","🌸"]; // mini corazones
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < 8; i++) {
    const heart = document.createElement("div");
    heart.classList.add("explode-heart");
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Posición inicial en el centro de la pantalla
    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;

    // Movimiento aleatorio
    const dx = (Math.random() - 0.5) * 400 + "px"; // horizontal
    const dy = (Math.random() - 0.5) * 400 + "px"; // vertical
    heart.style.setProperty("--dx", dx);
    heart.style.setProperty("--dy", dy);

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 800);
  }
}


// ------------------
// BOTON NO: TIEMBLA, HUIR Y VIBRAR
// ------------------
function moveNo() {
  noBtn.classList.add("shake");
  if(navigator.vibrate) navigator.vibrate(100);

  setTimeout(()=>{
    noBtn.classList.remove("shake");
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random()*70 + "vw";
    noBtn.style.top = Math.random()*70 + "vh";
  },300);
}
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);

// ------------------
// BOTON SI: CONFETI Y LATIDO
// ------------------
yesBtn.onclick = () => {
  question.classList.add("hidden");
  final.classList.remove("hidden");
  yesBtn.classList.add("heartbeat");
  confetti();
  setTimeout(()=>yesBtn.classList.remove("heartbeat"),600);
};
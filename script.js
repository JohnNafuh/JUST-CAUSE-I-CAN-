const reveal = document.getElementById("reveal");
const teasingLine = document.getElementById("teasing-line");
const yesBtn = document.getElementById("yes-btn");
const obviouslyBtn = document.getElementById("obviously-btn");
const noBtn = document.getElementById("no-btn");
const heartsContainer = document.getElementById("hearts");

const yesLines = [
  "Correct answer. Your taste is finally acceptable 💅",
  "Good choice. I knew you had standards 🎀",
  "See, that wasn't so hard. Pink suits you 💖"
];

const obviouslyLines = [
  "Obviously. Agnes, you never disappoint ✨",
  "Confidence level: queen. Keep it up 👑",
  "Of course it's cute, it's YOUR site 🌸"
];

const noLines = [
  "Nice try 😌",
  "Wrong button, try again 💕",
  "The site disagrees with you, sorry 🎀"
];

function pickLine(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

function showReveal(text) {
  teasingLine.textContent = text;
  reveal.classList.remove("hidden");
}

function burstHearts(count) {
  const symbols = ["💖", "💗", "🎀", "✨", "🌸"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 0.5 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

function moveNoButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;
  noBtn.style.position = "fixed";
  noBtn.style.left = Math.max(10, Math.random() * maxX) + "px";
  noBtn.style.top = Math.max(10, Math.random() * maxY) + "px";
}

yesBtn.addEventListener("click", () => {
  showReveal(pickLine(yesLines));
  burstHearts(30);
});

obviouslyBtn.addEventListener("click", () => {
  showReveal(pickLine(obviouslyLines));
  burstHearts(15);
});

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
  showReveal(pickLine(noLines));
});

// A gentle heart every second so the page always feels alive
setInterval(() => burstHearts(1), 1000);

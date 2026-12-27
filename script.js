const card = document.getElementById("card");
const quiz = document.getElementById("quiz");
const reveal = document.getElementById("reveal");
const teasingLine = document.getElementById("teasing-line");
const yesBtn = document.getElementById("yes-btn");
const obviouslyBtn = document.getElementById("obviously-btn");
const noBtn = document.getElementById("no-btn");
const heartsContainer = document.getElementById("hearts");

const wheelScreen = document.getElementById("wheel-screen");
const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spin-btn");
const wheelResult = document.getElementById("wheel-result");
const letterBtn = document.getElementById("letter-btn");

const letterScreen = document.getElementById("letter-screen");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const letterText = document.getElementById("letter-text");
const restartBtn = document.getElementById("restart-btn");

const MAX_HEARTS = 20;
const canHover = window.matchMedia("(hover: hover)").matches;

// Things the "No" button must never cover
const AVOID_SELECTORS = [
  ".title",
  ".subtitle",
  ".quiz h2",
  "#yes-btn",
  "#obviously-btn",
  "#reveal"
];

// Wheel prizes (clockwise from the top)
const PRIZES = [
  { label: "A compliment 💬", color: "#ff4fa3" },
  { label: "Coffee on me ☕", color: "#ff2e93" },
  { label: "A dance 💃", color: "#c084fc" },
  { label: "Pick the movie 🍿", color: "#f472b6" },
  { label: "A hug 🤗", color: "#a78bfa" },
  { label: "Spin again 🔁", color: "#fb7185" }
];

// Edit this letter to say what you want
const LETTER =
  "Hey Agnes,\n\nI hope you're doing well. I just wanted to say I hope you're happy and that things are going well for you.\n\nTake care 💖";

const noLines = [
  "Nice try. The site is still cute, sorry 🎀",
  "Bold choice🤣",
  "Rejected by a button. Brutal 😌",
  "Dey play, it is cute😏",
];

const SEG_ANGLE = 360 / PRIZES.length;
let currentRot = 0;

function pickLine(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

function showReveal(text) {
  teasingLine.textContent = text;
  reveal.classList.remove("hidden");
}

function burstHearts(count) {
  const symbols = ["💖", "💗", "🎀", "✨", "🌸"];
  const room = MAX_HEARTS - heartsContainer.children.length;
  const toAdd = Math.min(count, room);

  for (let i = 0; i < toAdd; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 0.5 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

// Card flips out, swaps screens, then flips back in
function flipTo(showScreen) {
  card.classList.add("flip-out");
  setTimeout(() => {
    card.classList.remove("flip-out");
    showScreen();
    card.classList.add("flip-in");
    setTimeout(() => card.classList.remove("flip-in"), 500);
  }, 450);
}

function showQuiz() {
  wheelScreen.classList.add("hidden");
  letterScreen.classList.add("hidden");
  quiz.classList.remove("hidden");
}

function showWheel() {
  quiz.classList.add("hidden");
  reveal.classList.add("hidden");
  letterScreen.classList.add("hidden");
  wheelScreen.classList.remove("hidden");
  wheelResult.textContent = "";
  letterBtn.classList.add("hidden");
  spinBtn.disabled = false;
}

function showLetterScreen() {
  wheelScreen.classList.add("hidden");
  letterScreen.classList.remove("hidden");
}

// Build the wheel: colored segments plus a label for each
function buildWheel() {
  const stops = PRIZES.map((p, i) => {
    const start = i * SEG_ANGLE;
    const end = (i + 1) * SEG_ANGLE;
    return `${p.color} ${start}deg ${end}deg`;
  });
  wheel.style.background = `conic-gradient(${stops.join(", ")})`;

  PRIZES.forEach((p, i) => {
    const label = document.createElement("span");
    label.className = "wheel-label";
    label.textContent = p.label;
    const mid = i * SEG_ANGLE + SEG_ANGLE / 2;
    label.style.transform = `rotate(${mid}deg) translateY(-85px) translate(-50%, -50%)`;
    wheel.appendChild(label);
  });
}

function spinWheel() {
  spinBtn.disabled = true;
  wheelResult.textContent = "";
  letterBtn.classList.add("hidden");

  currentRot += 360 * 5 + Math.floor(Math.random() * 360);
  wheel.style.transform = `rotate(${currentRot}deg)`;
}

// Read which segment ended up under the pointer at the top
wheel.addEventListener("transitionend", (e) => {
  if (e.target !== wheel) return;

  const normalized = ((currentRot % 360) + 360) % 360;
  const index = Math.floor(((360 - normalized) % 360) / SEG_ANGLE);
  wheelResult.textContent = "You won: " + PRIZES[index].label;
  spinBtn.disabled = false;
  letterBtn.classList.remove("hidden");
});

// Typed letter effect
function typeLetter(text) {
  letterText.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    i++;
    letterText.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(timer);
  }, 40);
}

let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelope.classList.add("open");
  setTimeout(() => {
    letter.classList.remove("hidden");
    typeLetter(LETTER);
  }, 700);
}

function overlaps(a, b) {
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}

// Gap between two boxes (0 if they touch or overlap)
function gapBetween(a, b) {
  const dx = Math.max(b.left - a.right, a.left - b.right, 0);
  const dy = Math.max(b.top - a.bottom, a.top - b.bottom, 0);
  return Math.hypot(dx, dy);
}

// Live screen positions of everything the "No" button must avoid
function getAvoidRects() {
  return AVOID_SELECTORS
    .map((sel) => document.querySelector(sel))
    .filter(Boolean)
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0)
    .map((r) => ({
      left: r.left - 8,
      right: r.right + 8,
      top: r.top - 8,
      bottom: r.bottom + 8
    }));
}

function moveNoButton() {
  const margin = 10;
  const w = noBtn.offsetWidth;
  const h = noBtn.offsetHeight;
  const maxX = window.innerWidth - w - margin;
  const maxY = window.innerHeight - h - margin;
  const avoid = getAvoidRects();

  let bestX = margin;
  let bestY = margin;
  let bestGap = -Infinity;
  let found = false;

  for (let attempt = 0; attempt < 300 && !found; attempt++) {
    const x = margin + Math.random() * Math.max(0, maxX - margin);
    const y = margin + Math.random() * Math.max(0, maxY - margin);
    const spot = { left: x, right: x + w, top: y, bottom: y + h };

    if (!avoid.some((r) => overlaps(spot, r))) {
      bestX = x;
      bestY = y;
      found = true;
    } else if (avoid.length) {
      const gap = Math.min(...avoid.map((r) => gapBetween(spot, r)));
      if (gap > bestGap) {
        bestGap = gap;
        bestX = x;
        bestY = y;
      }
    }
  }

  noBtn.style.position = "fixed";
  noBtn.style.left = bestX + "px";
  noBtn.style.top = bestY + "px";
}

function resetAll() {
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";

  envelopeOpened = false;
  envelope.classList.remove("open");
  letter.classList.add("hidden");
  letterText.textContent = "";
  wheelResult.textContent = "";
  letterBtn.classList.add("hidden");
  reveal.classList.add("hidden");
}

buildWheel();

yesBtn.addEventListener("click", () => {
  burstHearts(30);
  flipTo(showWheel);
});

obviouslyBtn.addEventListener("click", () => {
  burstHearts(15);
  flipTo(showWheel);
});

noBtn.addEventListener("mouseenter", () => {
  if (canHover) moveNoButton();
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
  showReveal(pickLine(noLines));
});

spinBtn.addEventListener("click", spinWheel);

letterBtn.addEventListener("click", () => {
  flipTo(showLetterScreen);
});

envelope.addEventListener("click", openEnvelope);

restartBtn.addEventListener("click", () => {
  flipTo(() => {
    resetAll();
    showQuiz();
  });
});

// A gentle heart every 2.5 seconds, capped so phones stay smooth
setInterval(() => burstHearts(1), 2500);

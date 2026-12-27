const reveal = document.getElementById("reveal");
const teasingLine = document.getElementById("teasing-line");
const yesBtn = document.getElementById("yes-btn");
const obviouslyBtn = document.getElementById("obviously-btn");
const noBtn = document.getElementById("no-btn");
const heartsContainer = document.getElementById("hearts");

const MAX_HEARTS = 20;
const canHover = window.matchMedia("(hover: hover)").matches;

// Everything "No" must never cover
const AVOID_SELECTORS = [
  ".title",
  ".subtitle",
  ".quiz h2",
  "#yes-btn",
  "#obviously-btn",
  "#reveal"
];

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
    .filter((r) => r.width > 0 && r.height > 0) // skip hidden elements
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
      // No clear spot yet: remember the least crowded one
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

yesBtn.addEventListener("click", () => {
  showReveal(pickLine(yesLines));
  burstHearts(30);
});

obviouslyBtn.addEventListener("click", () => {
  showReveal(pickLine(obviouslyLines));
  burstHearts(15);
});

// Every hover (desktop) or tap (phone) sends the "No" button somewhere new
noBtn.addEventListener("mouseenter", () => {
  if (canHover) moveNoButton();
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
  showReveal(pickLine(noLines));
});

// A gentle heart every 2.5 seconds, capped so phones stay smooth
setInterval(() => burstHearts(1), 2500);

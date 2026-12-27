const reveal = document.getElementById("reveal");
const teasingLine = document.getElementById("teasing-line");
const yesBtn = document.getElementById("yes-btn");
const obviouslyBtn = document.getElementById("obviously-btn");
const noBtn = document.getElementById("no-btn");
const heartsContainer = document.getElementById("hearts");

const MAX_HEARTS = 20;
const canHover = window.matchMedia("(hover: hover)").matches;
let noEscapes = 0;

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

const noAcceptLines = [
  "Fine, the site stays cute anyway 💖",
  "You can't escape the cuteness 🎀",
  "Okay Agnes, you win this round 👑"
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

function moveNoButton() {
  const margin = 12;
  const w = noBtn.offsetWidth;
  const h = noBtn.offsetHeight;
  const maxX = window.innerWidth - w - margin;
  const maxY = window.innerHeight - h - margin;

  const avoid = [yesBtn, obviouslyBtn].map((b) => {
    const r = b.getBoundingClientRect();
    return { left: r.left - 16, right: r.right + 16, top: r.top - 16, bottom: r.bottom + 16 };
  });

  let x = margin;
  let y = margin;

  // Try a few random spots and keep the first one that clears the other buttons
  for (let attempt = 0; attempt < 30; attempt++) {
    x = margin + Math.random() * Math.max(0, maxX - margin);
    y = margin + Math.random() * Math.max(0, maxY - margin);
    const spot = { left: x, right: x + w, top: y, bottom: y + h };
    if (!avoid.some((r) => overlaps(spot, r))) break;
  }

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

yesBtn.addEventListener("click", () => {
  showReveal(pickLine(yesLines));
  burstHearts(30);
});

obviouslyBtn.addEventListener("click", () => {
  showReveal(pickLine(obviouslyLines));
  burstHearts(15);
});

// Only dodge on hover for mouse users, so a phone tap doesn't count as an escape
noBtn.addEventListener("mouseenter", () => {
  if (canHover && noEscapes === 0) {
    noEscapes++;
    moveNoButton();
  }
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (noEscapes === 0) {
    // First tap: the button jumps away and she gets a teasing line
    noEscapes++;
    moveNoButton();
    showReveal(pickLine(noLines));
  } else {
    // Second tap: it stays put and she can pick it
    showReveal(pickLine(noAcceptLines));
  }
});

// A gentle heart every 2.5 seconds, capped so phones stay smooth
setInterval(() => burstHearts(1), 2500);

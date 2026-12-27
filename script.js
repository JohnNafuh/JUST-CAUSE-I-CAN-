const reveal = document.getElementById("reveal");
const teasingLine = document.getElementById("teasing-line");
const quiz = document.getElementById("quiz");
const yesBtn = document.getElementById("yes-btn");
const obviouslyBtn = document.getElementById("obviously-btn");
const noBtn = document.getElementById("no-btn");
const heartsContainer = document.getElementById("hearts");

const qa = document.getElementById("qa");
const qaSteps = document.getElementById("qa-steps");
const qaProgress = document.getElementById("qa-progress");
const qaQuestion = document.getElementById("qa-question");
const qaOptions = document.getElementById("qa-options");
const qaResult = document.getElementById("qa-result");
const qaResultText = document.getElementById("qa-result-text");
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

// Edit these questions to suit you both
const QUESTIONS = [
  {
    q: "What's your favorite color?",
    options: ["Pink 💗", "Lavender 💜", "Cream 🤍", "Something else 🌸"]
  },
  {
    q: "Coffee or tea?",
    options: ["Coffee ☕", "Tea 🍵", "Both 🫶"]
  },
  {
    q: "What's the perfect weekend?",
    options: ["Good music 🎶", "Cozy movie night 🍿", "Out with friends 🥂"]
  }
];

// Playful, a little sarcastic, never mean
const noLines = [
  "Oh, so the cute site is just a suggestion now? 🙄",
  "Bold choice. Have you thought this through? 💅",
  "Rejected by a button. Brutal 😌",
  "Nice try. The site is still cute, sorry 🎀",
  "Sure, and I'm sure you mean that 💕"
];

let qaIndex = 0;
const answers = [];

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

// Question and answer section
function renderQuestion() {
  const item = QUESTIONS[qaIndex];
  qaProgress.textContent = `Question ${qaIndex + 1} of ${QUESTIONS.length}`;
  qaQuestion.textContent = item.q;
  qaOptions.innerHTML = "";

  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => chooseAnswer(opt));
    qaOptions.appendChild(btn);
  });
}

function chooseAnswer(choice) {
  answers.push(choice);
  qaIndex++;

  if (qaIndex < QUESTIONS.length) {
    renderQuestion();
  } else {
    finishQA();
  }
}

function finishQA() {
  qaSteps.classList.add("hidden");
  qaResult.classList.remove("hidden");
  qaResultText.textContent =
    "Thank you for answering, Agnes 💖 Your picks: " + answers.join(", ");
  burstHearts(20);
}

function startQA() {
  quiz.classList.add("hidden");
  reveal.classList.add("hidden");
  qa.classList.remove("hidden");
  qaSteps.classList.remove("hidden");
  qaResult.classList.add("hidden");
  qaIndex = 0;
  answers.length = 0;
  renderQuestion();
}

restartBtn.addEventListener("click", () => {
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  qa.classList.add("hidden");
  quiz.classList.remove("hidden");
});

yesBtn.addEventListener("click", () => {
  burstHearts(30);
  startQA();
});

obviouslyBtn.addEventListener("click", () => {
  burstHearts(15);
  startQA();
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

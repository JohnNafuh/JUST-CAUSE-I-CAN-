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
const MAX_SPAM = 6;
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
// key decides which list the envelope pulls from
const PRIZES = [
  { label: "A compliment💅", color: "#ff4fa3", key: "compliment" },
  { label: "Movie recommendation 🎬", color: "#ff2e93", key: "movie" },
  { label: "Song recommendation 🎵", color: "#c084fc", key: "song" },
  { label: "Spin again 🔁", color: "#fb7185", key: "spin" }
];

// Lists used by the envelope (by prize) and by the spam pop-ups (all three)
const LETTERS = {
  compliment: [
    "You really do have your moments, don't you?",
    "Your parents definitely got something right.",
    "I see why people enjoy having you around.",
    "You've got that effortlessly cool thing going on.",
    "Not everyone can pull that off, but you did.",
    "You're low-key a whole vibe.",
    "You make a pretty convincing case for good people still existing.",
    "There's never a dull moment with your kind of personality.",
    "You're actually cooler than you probably realise.",
    "Your taste deserves its own appreciation post.",
    "You have no business being this interesting.",
    "I like that you don't seem to need anyone's approval.",
    "You've got a little bit of everything going for you.",
    "You're surprisingly hard to forget.",
    "You make ordinary things look interesting.",
    "I must admit, your brain is doing some impressive work.",
    "You've mastered the art of being effortlessly yourself.",
    "You're the kind of person people remember after a conversation.",
    "Your sense of humour needs to be studied.",
    "You have excellent main-character energy.",
    "I like your kind of crazy. It's well organised.",
    "You make a good first impression and an even better second one.",
    "You seem like an interesting story waiting to happen.",
    "Your personality is doing a lot of heavy lifting, in the best way.",
    "You're proof that being interesting doesn't require making noise."
  ],
  movie: [
    "Interstellar (2014)",
    "The Pursuit of Happyness (2006)",
    "The Gentlemen (2019)",
    "About Time (2013)",
    "The Green Mile (1999)",
    "The Man from U.N.C.L.E. (2015)",
    "La La Land (2016)",
    "The Shawshank Redemption (1994)",
    "Limitless (2011)",
    "The Intouchables (2011)",
    "The Notebook (2004)",
    "Catch Me If You Can (2002)",
    "The Martian (2015)",
    "Crazy, Stupid, Love (2011)",
    "The Prestige (2006)",
    "The Blind Side (2009)",
    "Inception (2010)",
    "Me Before You (2016)",
    "The Wolf of Wall Street (2013)",
    "The Secret Life of Walter Mitty (2013)",
    "12 Years a Slave (2013)",
    "The Accountant (2016)",
    "A Beautiful Mind (2001)",
    "The Fault in Our Stars (2014)",
    "Edge of Tomorrow (2014)",
    "The Intern (2015)",
    "The Departed (2006)",
    "A Star Is Born (2018)",
    "The Lord of the Rings: The Fellowship of the Ring (2001)",
    "The Best of Me (2014)",
    "The Imitation Game (2014)",
    "The Grand Budapest Hotel (2014)",
    "Prisoners (2013)",
    "Eddie the Eagle (2015)",
    "The Social Network (2010)",
    "Forrest Gump (1994)",
    "The Curious Case of Benjamin Button (2008)",
    "The Big Short (2015)",
    "Silver Linings Playbook (2012)",
    "The Terminal (2004)",
    "The Theory of Everything (2014)",
    "Django Unchained (2012)",
    "The Adjustment Bureau (2011)",
    "Hidden Figures (2016)",
    "The Founder (2016)",
    "Eternal Sunshine of the Spotless Mind (2004)",
    "The Revenant (2015)",
    "The Greatest Showman (2017)",
    "Good Will Hunting (1997)",
    "The Last Samurai (2003)",
    "The Lucky One (2012)",
    "Ford v Ferrari (2019)",
    "The Pursuit of D.B. Cooper (1981)",
    "The Curious Case of Natalia Grace (2023)",
    "The Grandmaster (2013)",
    "Seven Pounds (2008)",
    "The King (2019)",
    "The Age of Adaline (2015)",
    "The Peanut Butter Falcon (2019)",
    "The Place Beyond the Pines (2012)"
  ],
  song: [
    "John Redcorn by SiR",
    "Only Human by Mariah the Scientist",
    "JACKIE BROWN by Brent Faiyaz",
    "Dreams, Fairytales, Fantasies (feat. Brent Faiyaz) by A$AP Ferg, Brent Faiyaz, Salaam Remi",
    "CYANIDE by Daniel Caesar",
    "Sativa by Jhené Aiko, Swae Lee",
    "Angel Numbers / Ten Toes by Chris Brown",
    "Made For Me by Muni Long",
    "Sure Thing by Miguel",
    "While We're Young by Jhené Aiko",
    "Die For You by The Weeknd",
    "Fire & Desire by Drake",
    "Bloom by Ayra Starr",
    "Right My Wrongs by Bryson Tiller",
    "Show Me by Joey Bada$$",
    "Playing Games (with Bryson Tiller) - Extended by Summer Walker, Bryson Tiller",
    "Session 32 by Summer Walker",
    "Been Away by Brent Faiyaz",
    "Broken Clocks by SZA",
    "To Summer, From Cole - Audio Hug by Summer Walker, J. Cole",
    "I Want You Around by Snoh Aalegra",
    "Adorn by Miguel",
    "Stranger by Hailey Knox",
    "act ii: date @ 8 by 4batz",
    "if u think i'm pretty by Artemas",
    "ALL MINE by Brent Faiyaz",
    "Under The Influence by Chris Brown",
    "U Got It Bad by Usher",
    "Saturday Nights by Khalid",
    "Reflections (feat. Toosii) by Dustystaytrue, Toosii",
    "Belong To You by Brave",
    "Stalling by Nasty C",
    "6K by Blackie",
    "Doomed by Moses Sumney",
    "Love Story / Interlude by Rod Wave",
    "No Love For A Thug by Kodak Black",
    "Cocoa by Baby Keem",
    "Ransom (feat. 6LACK, Kehlani) by SAINt JHN, 6LACK, Kehlani",
    "Trust by Brent Faiyaz",
    "Complicated by Olivia O'Brien",
    "Switch by 6LACK",
    "Higher by Tems",
    "Spread Thin by Mariah the Scientist",
    "Stay Ready (What A Life) by Jhené Aiko, Kendrick Lamar",
    "One Night Only by Sonder",
    "Break from Toronto by PARTYNEXTDOOR",
    "Rehab (Winter In Paris) by Brent Faiyaz",
    "Comfortable Numb by NoCap",
    "Nights Like This (feat. Ty Dolla $ign) by Kehlani, Ty Dolla $ign",
    "Losin Control by Russ",
    "Healing by Tay Iwar",
    "Chicago Freestyle (feat. Giveon) by Drake, Giveon",
    "Bad Blood by Stormzy, Nao",
    "Lost by Frank Ocean",
    "Often by The Weeknd",
    "Best Part (feat. H.E.R.) by Daniel Caesar, H.E.R.",
    "Boo'd Up by Ella Mai",
    "The Weekend by SZA",
    "Come Through and Chill (feat. J. Cole & Salaam Remi) by Miguel, J. Cole, Salaam Remi",
    "Girls Need Love by Summer Walker",
    "Pink + White by Frank Ocean",
    "Vibe Out by Tems",
    "Tryna Be by Giveon",
    "Antidote (feat. Adekunle Gold) by Nao, Adekunle Gold",
    "Ride for Me by B Young",
    "People (feat. Ayra Starr & Omah Lay) by Libianca, Ayra Starr, Omah Lay",
    "Living Room Flow - Bonus by Jhené Aiko",
    "Could've Been (feat. Bryson Tiller) by H.E.R., Bryson Tiller",
    "Smile (feat. H.E.R.) by Wizkid, H.E.R.",
    "Sucks To Be You by SAINt JHN",
    "Deep by Summer Walker",
    "Her Way by PARTYNEXTDOOR",
    "Teenage Fever by Drake",
    "God Bless the Internet by SAINt JHN",
    "3:15 (Breathe) by Russ",
    "Blessings (feat. Ty Dolla $ign, Anderson .Paak...) by Chance the Rapper, Ty Dolla $ign, Anderson .Paak",
    "Holy (feat. Chance The Rapper) by Justin Bieber, Chance the Rapper",
    "Alone by Russ",
    "Bed Peace by Jhené Aiko, Childish Gambino",
    "D.M.B. by A$AP Rocky",
    "Shut up My Moms Calling by Hotel Ugly",
    "DEVIL IS A LIE by Tommy Richman",
    "NIGHTS LIKE THIS by Kehlani",
    "BEST INTEREST by Tyler, The Creator",
    "BIRDS OF A FEATHER by Billie Eilish",
    "I Wanna Be Yours by Arctic Monkeys",
    "Electric by Alina Baraz, Khalid",
    "Son Of Anima by Jeymes Samuel",
    "Ruin by Usher, Pheelz",
    "Let You Down by Dawid Podsiadło",
    "Your Power by Billie Eilish",
    "THREAT by Rex Orange County",
    "2 Rocking Chairs by Jon Bellion",
    "LOYAL (feat. Drake) by PARTYNEXTDOOR, Drake",
    "Lady Of Namek by Tory Lanez",
    "Sunshine by Cleo Sol",
    "Exchange by Bryson Tiller",
    "Girls Need Love (with Drake) - Remix by Summer Walker, Drake",
    "Girls Want Girls (with Lil Baby) by Drake, Lil Baby",
    "Pretty Little Fears (feat. J. Cole) by 6LACK, J. Cole",
    "The Weekend by SZA",
    "Love is Gone by YungManny",
    "The Night We Met by Lord Huron",
    "Get You (feat. Kali Uchis) by Daniel Caesar, Kali Uchis",
    "Best Part (feat. H.E.R.) by Daniel Caesar, H.E.R.",
    "Wish - Audiomack Trap Symphony Version by Trippie Redd, Diplo",
    "Kiss of Life by Sade",
    "Is It a Crime by Mariah the Scientist, Kali Uchis",
    "Little Things by Ella Mai",
    "Oakland Pt. 2 by Karri",
    "SWV by Karri",
    "Napkins by RIZ LA VIE",
    "Timeless by Snoh Aalegra",
    "N o C h i l l by PARTYNEXTDOOR"
  ]
};

const noLines = [
  "Nice try. The site is still cute, sorry 🎀",
  "Bold choice🤣",
  "Rejected by a button. Brutal 😌",
  "Dey play, it is cute😏",
];

const SEG_ANGLE = 360 / PRIZES.length;
let currentRot = 0;
let currentPrize = null;
let spamTimer = null;

// Shuffled decks: each list is shuffled, then drawn one by one with no
// repeats until it runs out, and then it is reshuffled
const decks = {};

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function drawFrom(deckName, pool) {
  if (!decks[deckName] || decks[deckName].length === 0) {
    decks[deckName] = shuffle([...pool]);
  }
  return decks[deckName].pop();
}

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

// Every line from all three lists, for the spam pop-ups
function allLines() {
  return Object.values(LETTERS).flat().filter((line) => line && !line.startsWith("PASTE"));
}

function spamOnce() {
  const lines = allLines();
  if (!lines.length) return;
  if (document.querySelectorAll(".spam").length >= MAX_SPAM) return;

  const note = document.createElement("div");
  note.className = "spam";
  note.textContent = drawFrom("spam", lines);
  note.style.cssText = [
    "position: fixed",
    "z-index: 2",
    "pointer-events: none",
    "max-width: 70vw",
    "padding: 10px 16px",
    "border-radius: 16px",
    "background: #fff8fb",
    "color: #5a1a3d",
    "font-family: 'Dancing Script', cursive",
    "font-size: 1.2rem",
    "font-weight: 700",
    "box-shadow: 0 6px 16px rgba(255, 46, 147, 0.3)",
    "opacity: 0",
    "transition: opacity 0.6s ease",
    `left: ${Math.random() * 60 + 5}vw`,
    `top: ${Math.random() * 80 + 5}vh`
  ].join(";");

  document.body.appendChild(note);
  requestAnimationFrame(() => (note.style.opacity = "1"));

  setTimeout(() => {
    note.style.opacity = "0";
    setTimeout(() => note.remove(), 600);
  }, 3500);
}

function startSpam() {
  if (spamTimer) return;
  spamOnce();
  spamTimer = setInterval(spamOnce, 2000);
}

function stopSpam() {
  clearInterval(spamTimer);
  spamTimer = null;
  document.querySelectorAll(".spam").forEach((el) => el.remove());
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

// Pop-ups start here, once she has reached the envelope
function showLetterScreen() {
  wheelScreen.classList.add("hidden");
  letterScreen.classList.remove("hidden");
  startSpam();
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
  currentPrize = PRIZES[index];

  if (currentPrize.key === "spin") {
    // "Spin again" has no envelope, so she just spins once more
    wheelResult.textContent = "Spin again! 🔁";
    letterBtn.classList.add("hidden");
    spinBtn.disabled = false;
    return;
  }

  wheelResult.textContent = "You won: " + currentPrize.label;
  spinBtn.disabled = false;
  letterBtn.classList.remove("hidden");
});

// Build the letter from the list that matches the prize she won
function buildLetter(key) {
  const pool = (LETTERS[key] || []).filter((line) => !line.startsWith("PASTE"));
  const line = pool.length ? drawFrom("letter-" + key, pool) : "";
  return `Hey Agnes,\n\n${line}\n\nTake care 💖`;
}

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
    typeLetter(buildLetter(currentPrize ? currentPrize.key : ""));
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
  stopSpam();
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";

  envelopeOpened = false;
  currentPrize = null;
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

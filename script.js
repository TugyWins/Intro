// ---------- cursor spotlight ----------
document.addEventListener("mousemove", (e) => {
  document
    .getElementById("spotlight")
    .style.setProperty("--x", e.clientX + "px");
  document
    .getElementById("spotlight")
    .style.setProperty("--y", e.clientY + "px");
});

// ---------- footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- text scramble effect on the role line in hero ----------
const scrambleEl = document.getElementById("scramble");
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const finalText = scrambleEl.textContent.trim();

function runScramble(el, text, duration = 900) {
  const steps = 14;
  let frame = 0;
  const interval = setInterval(() => {
    frame++;
    let out = "";
    for (let i = 0; i < text.length; i++) {
      if (text[i] === " ") {
        out += " ";
        continue;
      }
      const revealPoint = (i / text.length) * steps;
      out +=
        frame >= revealPoint
          ? text[i]
          : chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    if (frame >= steps) {
      clearInterval(interval);
      el.textContent = text;
    }
  }, duration / steps);
}
window.addEventListener("load", () => runScramble(scrambleEl, finalText));

// ---------- reveal-on-scroll ----------
const revealTargets = document.querySelectorAll(".reveal, .skill");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);
revealTargets.forEach((t) => io.observe(t));

// ============================================================
// MASCOT — point this at your own image (local file or URL)
// ============================================================
const MASCOT_SRC = "./punpun.png"; // <-- put your image filename/path here
document.getElementById("mascot-img").src = MASCOT_SRC;

const mascotEl = document.getElementById("mascot");
const bubbleEl = document.getElementById("bubble");

// Lines the mascot can say. Edit freely — one array per section id,
// plus a "click" pool for random reactions on click/tap.
const mascotLines = {
  hero: ["Yo im Pun Pun.", "scroll if you want."],
  about: ["oh, so that's you.", "hehe try poking me."],
  skills: ["those bars better be accurate.", "impressive. or fine."],
  experience: ["i one time ate a bar of soap looked like a candy.", "fuck history class."],
  contact: ["go on say hi.", "there is nothing to stalk btw."],
  click: ["stop poking me.", "...", "what?", "fine, one more click.", "Pervert","I will end your bloodline", "Alishu"],
};

let bubbleTimeout;
function say(text, holdMs = 2600) {
  bubbleEl.textContent = text;
  bubbleEl.classList.add("show");
  clearTimeout(bubbleTimeout);
  bubbleTimeout = setTimeout(() => bubbleEl.classList.remove("show"), holdMs);
}
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// React once per section as the user scrolls into it
const seenSections = new Set();
const sectionIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id || "hero";
      if (entry.isIntersecting && !seenSections.has(id) && mascotLines[id]) {
        seenSections.add(id);
        mascotEl.classList.add("bounce");
        say(randomFrom(mascotLines[id]));
        setTimeout(() => mascotEl.classList.remove("bounce"), 650);
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll("section, .hero")
  .forEach((s) => sectionIO.observe(s));

// Click/tap reaction
mascotEl.addEventListener("click", () => {
  mascotEl.classList.add("bounce");
  say(randomFrom(mascotLines.click), 1800);
  setTimeout(() => mascotEl.classList.remove("bounce"), 650);
});

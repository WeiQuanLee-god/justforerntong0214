const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const btnRow = document.getElementById("btnRow");
const subtitle = document.getElementById("subtitle");
const result = document.getElementById("result");
const againBtn = document.getElementById("againBtn");
const confettiWrap = document.getElementById("confetti");

let noCount = 0;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function moveNoButton() {
  noCount++;

  noBtn.classList.add("floating");

  const rect = btnRow.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 6;
  const maxX = rect.width - btnRect.width - padding;
  const maxY = rect.height - btnRect.height - padding;

  btnRow.style.minHeight = "120px";

  const x = Math.random() * clamp(maxX, 80, maxX);
  const y = Math.random() * clamp(maxY, 40, maxY);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  const grow = 1 + Math.min(noCount * 0.10, 1.2);
  yesBtn.style.transform = `scale(${grow})`;

  const texts = [
    "WAIT 😭",
    "Are you sure?? 🥺",
    "Pleaseeee 💗",
    "Don’t break my heart 😔",
    "Ok you’re playing now 😤",
    "Last chance 😳",
    "I’m gonna cry 😭😭"
  ];
  subtitle.textContent = texts[Math.min(noCount - 1, texts.length - 1)];
}

noBtn.addEventListener("mouseenter", moveNoButton);

// Mobile: if they try to tap it, it moves
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });

// YES flow
yesBtn.addEventListener("click", () => {
  popConfetti(60);

  setTimeout(() => {
    window.location.href = "yes.html";
  }, 600);
});


againBtn.addEventListener("click", () => {
  btnRow.hidden = false;
  subtitle.hidden = false;
  result.hidden = true;

  noCount = 0;
  yesBtn.style.transform = "scale(1)";
  subtitle.textContent = "Please say yes 😭";
  noBtn.classList.remove("floating");
  noBtn.style.left = "";
  noBtn.style.top = "";
  btnRow.style.minHeight = "56px";

  confettiWrap.innerHTML = "";
});

function popConfetti(count = 120) {
  const colors = ["#ff4d7d", "#ff7aa0", "#ffd1dc", "#ffffff", "#ffb3c6", "#ff5fa2"];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";

    const sizeW = 6 + Math.random() * 10;
    const sizeH = 8 + Math.random() * 14;

    piece.style.width = `${sizeW}px`;
    piece.style.height = `${sizeH}px`;
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${-10 - Math.random() * 20}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = `${Math.random() * 6}px`;

    const duration = 1.8 + Math.random() * 1.8;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${Math.random() * 0.2}s`;

    confettiWrap.appendChild(piece);

    setTimeout(() => piece.remove(), (duration + 0.4) * 1000);
  }
}

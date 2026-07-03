
// 🎂 SET BIRTHDAY (MM-DD)
const birthdayMonthDay = "02-06";

// ---------------- DOM ----------------
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const messageEl = document.getElementById("message");
const titleEl = document.getElementById("title");
const countdownEl = document.getElementById("countdown");

const starsContainer = document.getElementById("stars");

// ---------------- CANVAS ----------------
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ---------------- STATE ----------------
let birthdayShown = false;
let particles = [];
let fireworksLoop;

// ---------------- UTIL ----------------
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

// ---------------- STAR BACKGROUND ----------------
function createStars() {
  for (let i = 0; i < 250; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = rand(0, 100) + "vw";
    star.style.top = rand(0, 100) + "vh";
    star.style.animationDelay = rand(0, 3) + "s";
    star.style.width = rand(2, 5) + "px";
    star.style.height = star.style.width;

    starsContainer.appendChild(star);
  }
}

// ---------------- BALLOONS ----------------
function createBalloons(side) {
  const container = document.querySelector(`.balloons.${side}`);

  const emojis = ["🎈", "❤️", "💖", "💝"];

  for (let i = 0; i < 12; i++) {
    const b = document.createElement("div");
    b.classList.add("balloon");

    b.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    b.style.left = rand(10, 90) + "px";
    b.style.animationDuration = rand(6, 10) + "s";
    b.style.fontSize = rand(20, 40) + "px";
    b.style.animationDelay = rand(0, 5) + "s";

    container.appendChild(b);
  }
}

// ---------------- DATE LOGIC ----------------
function isBirthdayToday() {
  const now = new Date();
  const [month, day] = birthdayMonthDay.split("-");

  return (
    now.getMonth() + 1 == month &&
    now.getDate() == day
  );
}

function getNextBirthday() {
  const now = new Date();
  const year = now.getFullYear();
  const [month, day] = birthdayMonthDay.split("-");

  let bday = new Date(year, month - 1, day);

  if (bday < now) bday = new Date(year + 1, month - 1, day);

  return bday;
}

// ---------------- COUNTDOWN ----------------
function updateCountdown() {
  const now = new Date();

  if (isBirthdayToday()) {
    if (!birthdayShown) {
      startBirthdayMode();
      birthdayShown = true;
    }
    return;
  }

  birthdayShown = false;

  const diff = getNextBirthday() - now;

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / 1000 / 60) % 60;
  const hours = Math.floor(diff / 1000 / 60 / 60) % 24;
  const days = Math.floor(diff / 1000 / 60 / 60 / 24);

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

// ---------------- BIRTHDAY MODE ----------------
function startBirthdayMode() {

  // fade transition
  countdownEl.style.opacity = "0";
  titleEl.style.opacity = "0";

  setTimeout(() => {
    countdownEl.style.display = "none";
    titleEl.style.display = "none";

    messageEl.classList.remove("hidden");

    messageEl.innerHTML = `
      <div style="font-size:3rem; font-weight:bold; animation: glow 1.5s infinite alternate;">
        🎉 Happy Birthday 🎉
      </div>
      <br>
      Dear Paavu,<br><br>

  Wishing you a wonderful year filled with happiness, joy, and health ❤️
    `;

    startFireworksLoop();
  }, 800);
}

// ---------------- FIREWORKS ENGINE ----------------
function createParticle(x, y) {
  return {
    x,
    y,
    vx: rand(-6, 6),
    vy: rand(-6, 6),
    life: 100,
    color: ["#ff4d4d", "#4dd2ff", "#ffd24d", "#ffffff", "#ff66ff"][Math.floor(rand(0, 5))]
  };
}

function launchFirework() {
  const x = rand(100, canvas.width - 100);
  const y = canvas.height;

  const firework = [];

  for (let i = 0; i < 60; i++) {
    firework.push(createParticle(x, y));
  }

  particles.push(...firework);
}

function startFireworksLoop() {
  if (fireworksLoop) return;

  fireworksLoop = setInterval(() => {
    launchFirework();
  }, 600);

  animateFireworks();
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life--;

    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
  });

  particles = particles.filter(p => p.life > 0);

  requestAnimationFrame(animateFireworks);
}

// ---------------- INIT ----------------
createStars();
createBalloons("left");
createBalloons("right");

setInterval(updateCountdown, 1000);
updateCountdown();
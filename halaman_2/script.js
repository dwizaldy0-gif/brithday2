function typeText(id) {
  const el = document.querySelector(`#${id} .typing`);
  if (!el) return;

  const text = el.getAttribute("data-text");
  el.innerHTML = "";

  let i = 0;

  function typing() {
  if (i < text.length) {
    el.innerHTML += text[i];

    let delay = 50;

    if (text[i] === "." || text[i] === ",") {
      delay = 300; // pause lebih lama
    }

    i++;
    setTimeout(typing, delay);
  }
}
  typing();
}

/* AUTO START SCREEN 1 */
window.addEventListener("load", () => {
  typeText("s1");
});

/* NAVIGATION */
function next(current, next) {
  document.getElementById(current).classList.remove("active");
  document.getElementById(next).classList.add("active");

  setTimeout(() => typeText(next), 100);

  if (next === "s4") {
  startConfetti();

  // munculin tombol NEXT WEB setelah 2 detik
  setTimeout(() => {
    const btn = document.querySelector("#s4 .next");
    if (btn) btn.style.opacity = "1";
  }, 2000);
}
}

function prev(current, prev) {
  document.getElementById(current).classList.remove("active");
  document.getElementById(prev).classList.add("active");

  setTimeout(() => typeText(prev), 100);
}

/* MUSIC */
window.addEventListener("click", () => {
  const music = document.getElementById("bgm");
  if (music) music.play();
}, { once: true });

/* CONFETTI */
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let pieces = [];

  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 6 + 2,
      speed: Math.random() * 3 + 2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      ctx.fillRect(p.x, p.y, p.size, p.size);
      p.y += p.speed;
      if (p.y > canvas.height) p.y = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}function goToWeb() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "../halaman_1/index.html";
  }, 500);
}
window.addEventListener("click", () => {
  const music = document.getElementById("bgm");

  if (music) {
    music.volume = 0;
    music.play();

    let v = 0;
    const fade = setInterval(() => {
      if (v < 1) {
        v += 0.05;
        music.volume = v;
      } else {
        clearInterval(fade);
      }
    }, 100);
  }
}, { once: true });
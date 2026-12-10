
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;
let candlesBlown = false;

function startSurprise() {
  intro.classList.add("hide");
  mainContent.classList.remove("hidden");

  bgMusic.volume = 0.5;
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicToggle.textContent = "♫ Music On";
  }).catch(() => {
    musicPlaying = false;
    musicToggle.textContent = "♫ Play Music";
  });

  setTimeout(() => {
    intro.style.display = "none";
  }, 1100);

  setTimeout(() => {
    revealMemories();
  }, 500);
}

function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicToggle.textContent = "♫ Music Off";
  } else {
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicToggle.textContent = "♫ Music On";
    }).catch(() => {
      musicToggle.textContent = "♫ Tap to Play";
    });
  }
}

function revealMemories() {
  const memories = document.querySelectorAll(".memory");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  memories.forEach(memory => observer.observe(memory));
}

function blowCandles() {
  if (candlesBlown) return;
  candlesBlown = true;

  document.getElementById("flame").style.display = "none";
  document.getElementById("wishMessage").textContent =
    "May all your wishes find their way to you! 💜✨";

  document.getElementById("blowButton").textContent = "Wish Made! 💜";
  launchFireworks();
}

function launchFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#d8b4ff", "#ffffff", "#a98aff", "#ffb7e8", "#8eeaff"];

  for (let i = 0; i < 180; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;

    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.6,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 3 + 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      if (p.life > 0) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = p.life / 100;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.globalAlpha = 1;

    if (particles.some(p => p.life > 0)) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

window.addEventListener("resize", () => {
  const canvas = document.getElementById("fireworks");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
                    

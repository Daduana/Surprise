
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;
let candlesBlown = false;

// OPEN THE SURPRISE
function startSurprise() {
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
        mainContent.classList.remove("hidden");
        musicToggle.classList.remove("hidden");
    }, 1000);

    bgMusic.volume = 0.5;

    bgMusic.play()
        .then(() => {
            musicPlaying = true;
            musicToggle.textContent = "♫ Pause Music";
        })
        .catch(() => {
            musicToggle.textContent = "♫ Play Music";
        });
}

// MUSIC CONTROL
function toggleMusic() {
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
        musicToggle.textContent = "♫ Play Music";
    } else {
        bgMusic.play()
            .then(() => {
                musicPlaying = true;
                musicToggle.textContent = "♫ Pause Music";
            })
            .catch(() => {
                musicToggle.textContent = "♫ Try Again";
            });
    }
}

// BLOW THE CANDLES
function blowCandles() {
    const flame = document.getElementById("flame");
    const message = document.getElementById("cakeMessage");

    if (candlesBlown) return;

    flame.style.display = "none";
    message.textContent =
        "Your wish has been sent to the universe! ✨";

    candlesBlown = true;
    launchFireworks();
}

// FIREWORKS
function launchFireworks() {
    const canvas = document.createElement("canvas");

    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "100";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 160; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.6,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: `hsl(${Math.random() * 360},100%,70%)`
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.035;
            p.life--;

            ctx.globalAlpha = Math.max(0, p.life / 100);
            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        particles = particles.filter(p => p.life > 0);

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            canvas.remove();
        }
    }

    animate();
               }
          

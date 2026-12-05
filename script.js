
const languageBtn = document.getElementById("languageBtn");
const musicBtn = document.getElementById("musicBtn");
const audio = document.getElementById("backgroundMusic");

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

let currentLanguage = "en";
let isPlaying = false;


// ==============================
// LANGUAGE SETTINGS
// ==============================

function setLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-uz][data-en]").forEach(element => {

        element.textContent = element.dataset[language];

    });

    updateMusicButton();

    languageBtn.textContent = language === "en"
        ? "EN / UZ"
        : "UZ / EN";

}


// ==============================
// LANGUAGE BUTTON
// ==============================

languageBtn.addEventListener("click", () => {

    const newLanguage = currentLanguage === "en" ? "uz" : "en";

    setLanguage(newLanguage);

});


// ==============================
// MUSIC BUTTON TEXT
// ==============================

function updateMusicButton() {

    const musicText = musicBtn.querySelector("span");

    if (!musicText) return;

    if (currentLanguage === "en") {

        musicText.textContent = isPlaying
            ? "Music playing"
            : "Play music";

    } else {

        musicText.textContent = isPlaying
            ? "Musiqa yoqilgan"
            : "Musiqani yoqish";

    }

}


// ==============================
// MUSIC PLAY / PAUSE
// ==============================

async function playMusic() {

    try {

        await audio.play();

        isPlaying = true;

        updateMusicButton();

        return true;

    } catch (error) {

        isPlaying = false;

        updateMusicButton();

        return false;

    }

}


function pauseMusic() {

    audio.pause();

    isPlaying = false;

    updateMusicButton();

}


musicBtn.addEventListener("click", async () => {

    if (audio.paused) {

        const success = await playMusic();

        if (!success) {

            alert(
                "Please check that assets/romantic.mp3 exists."
            );

        }

    } else {

        pauseMusic();

    }

});


// ==============================
// AUTOMATIC MUSIC
// ==============================

// Sahifa ochilganda musiqani ishga tushirishga urinish

window.addEventListener("load", async () => {

    await playMusic();

});


// Agar brauzer avtomatik musiqani bloklasa,
// birinchi foydalanuvchi harakatida musiqa ishga tushadi.

async function startMusicOnFirstInteraction() {

    if (audio.paused) {

        await playMusic();

    }

    document.removeEventListener(
        "click",
        startMusicOnFirstInteraction
    );

    document.removeEventListener(
        "touchstart",
        startMusicOnFirstInteraction
    );

    document.removeEventListener(
        "keydown",
        startMusicOnFirstInteraction
    );

}


document.addEventListener(
    "click",
    startMusicOnFirstInteraction
);

document.addEventListener(
    "touchstart",
    startMusicOnFirstInteraction
);

document.addEventListener(
    "keydown",
    startMusicOnFirstInteraction
);


// Audio holati o'zgarganda tugmani yangilash

audio.addEventListener("play", () => {

    isPlaying = true;

    updateMusicButton();

});

audio.addEventListener("pause", () => {

    isPlaying = false;

    updateMusicButton();

});

audio.addEventListener("error", () => {

    isPlaying = false;

    updateMusicButton();

    console.error("Music file not found: assets/romantic.mp3");

});


// ==============================
// SURPRISE BUTTON
// ==============================

surpriseBtn.addEventListener("click", () => {

    surpriseMessage.classList.toggle("show");

    if (surpriseMessage.classList.contains("show")) {

        burstHearts();

    }

});


// ==============================
// FLOATING HEARTS ANIMATION
// ==============================

const canvas = document.getElementById("heartsCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * pixelRatio;
    canvas.height = window.innerHeight * pixelRatio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

}


// ==============================
// CREATE HEARTS
// ==============================

function addHeart(
    x = Math.random() * window.innerWidth,
    y = window.innerHeight + 20
) {

    particles.push({

        x: x,
        y: y,

        size: 5 + Math.random() * 9,

        speed: 0.25 + Math.random() * 0.65,

        drift: (Math.random() - 0.5) * 0.45,

        alpha: 0.15 + Math.random() * 0.35,

        wobble: Math.random() * Math.PI * 2

    });

}


// ==============================
// DRAW HEARTS
// ==============================

function drawHeart(x, y, size, alpha) {

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(size / 18, size / 18);

    ctx.globalAlpha = alpha;

    ctx.fillStyle = "#c83a59";

    ctx.beginPath();

    ctx.moveTo(0, 6);

    ctx.bezierCurveTo(-18, -5, -10, -17, 0, -7);

    ctx.bezierCurveTo(10, -17, 18, -5, 0, 6);

    ctx.fill();

    ctx.restore();

}


// ==============================
// ANIMATION LOOP
// ==============================

function animate() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    if (particles.length < 28 && Math.random() < 0.12) {

        addHeart();

    }

    particles.forEach(p => {

        p.y -= p.speed;

        p.x += p.drift + Math.sin(p.wobble += 0.012) * 0.18;

        drawHeart(
            p.x,
            p.y,
            p.size,
            p.alpha
        );

    });

    particles = particles.filter(p => p.y > -30);

    requestAnimationFrame(animate);

}


// ==============================
// SURPRISE HEART BURST
// ==============================

function burstHearts() {

    for (let i = 0; i < 22; i++) {

        addHeart(
            window.innerWidth / 2 + (Math.random() - 0.5) * 180,
            window.innerHeight * 0.72 + Math.random() * 60
        );

    }

}


// ==============================
// INITIALIZE WEBSITE
// ==============================

window.addEventListener("resize", resizeCanvas);

// Sayt dastlab ingliz tilida ochiladi
setLanguage("en");

// Canvas o'lchamini moslashtirish
resizeCanvas();

// Yurakchalar animatsiyasini boshlash
animate();

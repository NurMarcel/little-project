const gift = document.getElementById("gift");
const santa = document.getElementById("santa-dancer");
gift.addEventListener("click", () => {
    if (gift.classList.contains("open")) return;
    gift.classList.add("open");
    document.getElementById("card").classList.add("show");
    document.querySelector(".hint").style.visibility = "hidden";
    confetti();
    santa.hidden = false;
    speakSanta();
    requestAnimationFrame(bounceSanta);
});

let santaX = 0;
let santaY = 0;
let santaVelocityX = 240;
let santaVelocityY = 210;
let lastFrameTime = 0;

function bounceSanta(time) {
    if (lastFrameTime) {
        const elapsed = Math.min((time - lastFrameTime) / 1000, 0.05);
        santaX += santaVelocityX * elapsed;
        santaY += santaVelocityY * elapsed;
    }
    lastFrameTime = time;

    const maxX = Math.max(0, window.innerWidth - santa.offsetWidth);
    const maxY = Math.max(0, window.innerHeight - santa.offsetHeight);
    if (santaX <= 0 || santaX >= maxX) {
        santaX = Math.max(0, Math.min(santaX, maxX));
        santaVelocityX *= -1;
    }
    if (santaY <= 0 || santaY >= maxY) {
        santaY = Math.max(0, Math.min(santaY, maxY));
        santaVelocityY *= -1;
    }

    santa.style.transform = `translate(${santaX}px, ${santaY}px)`;
    requestAnimationFrame(bounceSanta);
}

function speakSanta() {
    if (!("speechSynthesis" in window)) return;
    const greeting = new SpeechSynthesisUtterance("Ho, ho, ho!");
    greeting.lang = "en-US";
    greeting.pitch = 0.65;
    greeting.rate = 0.85;
    window.speechSynthesis.speak(greeting);
}

function confetti() {
    const colors = ["#e63946", "#ffd166", "#06d6a0", "#ffffff", "#4cc9f0"];
    for (let i = 0; i < 120; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.setProperty("--c", colors[i % colors.length]);
        piece.style.setProperty("--x", (Math.random() - 0.5) * 900 + "px");
        piece.style.setProperty("--y", (Math.random() - 0.7) * 700 + "px");
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 2500);
    }
}
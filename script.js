const gift = document.getElementById("gift");
gift.addEventListener("click", () => {
    if (gift.classList.contains("open")) return;
    gift.classList.add("open");
    document.getElementById("card").classList.add("show");
    document.querySelector(".hint").style.visibility = "hidden";
    confetti();
});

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
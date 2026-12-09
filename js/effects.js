/* =========================================
   THE UNIVERSE IS ABOUT YOU
   MAGICAL BACKGROUND EFFECTS
========================================= */


// =========================================
// EFFECT SETTINGS
// =========================================

const decorationEmojis = [
    "💗",
    "💕",
    "♡",
    "🦋",
    "🌸",
    "✨",
    "⭐",
    "🌙"
];

const maxDecorations = 22;


// =========================================
// CREATE FLOATING DECORATIONS
// =========================================

function createFloatingDecorations() {

    const container =
        document.getElementById("backgroundEffects");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < maxDecorations; i++) {

        const decoration =
            document.createElement("span");

        const emoji =
            decorationEmojis[
                Math.floor(Math.random() * decorationEmojis.length)
            ];

        decoration.classList.add("floating-decoration");

        decoration.textContent = emoji;

        decoration.style.left =
            `${Math.random() * 100}%`;

        decoration.style.animationDuration =
            `${8 + Math.random() * 12}s`;

        decoration.style.animationDelay =
            `${Math.random() * 10}s`;

        decoration.style.fontSize =
            `${12 + Math.random() * 18}px`;

        container.appendChild(decoration);

    }

}


// =========================================
// CREATE CLICK SPARKLES
// =========================================

function createClickSparkle(x, y) {

    const sparkle =
        document.createElement("span");

    sparkle.classList.add("click-sparkle");

    sparkle.textContent = "✨";

    sparkle.style.left = `${x}px`;

    sparkle.style.top = `${y}px`;

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 1000);

}


// =========================================
// CREATE SPARKLES ON CLICK
// =========================================

function initializeClickSparkles() {

    document.addEventListener("click", (event) => {

        createClickSparkle(
            event.clientX,
            event.clientY
        );

    });

}


// =========================================
// CREATE BACKGROUND STARS
// =========================================

function createBackgroundStars() {

    const container =
        document.getElementById("backgroundEffects");

    if (!container) return;

    for (let i = 0; i < 12; i++) {

        const star =
            document.createElement("span");

        star.classList.add("background-star");

        star.textContent = "✦";

        star.style.left =
            `${Math.random() * 100}%`;

        star.style.top =
            `${Math.random() * 100}%`;

        star.style.animationDelay =
            `${Math.random() * 4}s`;

        container.appendChild(star);

    }

}


// =========================================
// INITIALIZE ALL EFFECTS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    createFloatingDecorations();

    createBackgroundStars();

    initializeClickSparkles();

});


// =========================================
// GLOBAL ACCESS
// =========================================

window.createFloatingDecorations =
    createFloatingDecorations;

window.createClickSparkle =
    createClickSparkle;

window.createBackgroundStars =
    createBackgroundStars;
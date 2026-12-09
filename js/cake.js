/* =========================================
   THE UNIVERSE IS ABOUT YOU
   Birthday Cake Controller
========================================= */

let candlesBlown = false;


// =========================================
// INITIALIZE CAKE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const blowButton = document.getElementById("blowCandlesButton");

    if (blowButton) {
        blowButton.addEventListener("click", blowCandles);
    }

});


// =========================================
// BLOW OUT CANDLES
// =========================================

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    const flames = document.querySelectorAll("#cakeScreen .flame");

    const blowButton = document.getElementById("blowCandlesButton");

    const cakeMessage = document.getElementById("cakeMessage");

    // Blow out all candle flames
    flames.forEach((flame, index) => {

        setTimeout(() => {

            flame.classList.add("blown-out");

        }, index * 250);

    });

    // Update button
    if (blowButton) {
        blowButton.disabled = true;
        blowButton.textContent = "WISH GRANTED! ✨";
    }

    // Show celebration message
    setTimeout(() => {

        if (cakeMessage) {

            cakeMessage.textContent =
                "May all your wishes come true! 💗";

            cakeMessage.classList.add("fade-in");

        }

        createCakeCelebration();

    }, 900);

    // Move to surprise challenge
    setTimeout(() => {

        showScreen("challengeScreen");

    }, 3500);

}


// =========================================
// CAKE CELEBRATION EFFECTS
// =========================================

function createCakeCelebration() {

    const cakeScreen = document.getElementById("cakeScreen");

    if (!cakeScreen) return;

    const decorations = ["✨", "💗", "🎉", "🌸", "💕", "⭐"];

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        particle.style.position = "absolute";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.top = Math.random() * 80 + "%";

        particle.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        particle.style.pointerEvents = "none";

        particle.style.animation =
            "sparkle 2s ease-in-out infinite";

        particle.style.animationDelay =
            Math.random() * 2 + "s";

        cakeScreen.appendChild(particle);

        // Remove particles after celebration
        setTimeout(() => {
            particle.remove();
        }, 3000);

    }

}


// =========================================
// RESET CAKE
// =========================================

function resetCake() {

    candlesBlown = false;

    const flames = document.querySelectorAll("#cakeScreen .flame");

    const blowButton = document.getElementById("blowCandlesButton");

    const cakeMessage = document.getElementById("cakeMessage");

    flames.forEach((flame) => {
        flame.classList.remove("blown-out");
    });

    if (blowButton) {
        blowButton.disabled = false;
        blowButton.textContent = "BLOW OUT THE CANDLES 🕯️";
    }

    if (cakeMessage) {
        cakeMessage.textContent = "";
        cakeMessage.classList.remove("fade-in");
    }

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.blowCandles = blowCandles;
window.resetCake = resetCake;
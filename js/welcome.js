/* =========================================
   THE UNIVERSE IS ABOUT YOU
   Welcome Screen Controller
========================================= */

// Write your friend's name here
const birthdayGirlName = "Birthday Girl 💖";


// =========================================
// INITIALIZE WELCOME SCREEN
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const nameElements = document.querySelectorAll(".special-name");

    // Display birthday girl's name
    nameElements.forEach((element) => {
        element.textContent = birthdayGirlName;
    });

    // Welcome button
    const startButton = document.getElementById("startButton");

    if (startButton) {
        startButton.addEventListener("click", startBirthdayJourney);
    }

});


// =========================================
// START BIRTHDAY JOURNEY
// =========================================

function startBirthdayJourney() {

    const welcomeScreen = document.getElementById("welcomeScreen");

    if (!welcomeScreen) return;

    // Start background music
    if (typeof startMusic === "function") {
        startMusic();
    }

    // Add a small exit animation
    welcomeScreen.classList.add("fade-out");

    setTimeout(() => {

        welcomeScreen.classList.remove("fade-out");

        // Move to birthday cake screen
        showScreen("cakeScreen");

    }, 500);

}


// =========================================
// WELCOME SCREEN DECORATIONS
// =========================================

function createWelcomeDecorations() {

    const welcomeScreen = document.getElementById("welcomeScreen");

    if (!welcomeScreen) return;

    const decorations = ["💗", "✨", "🦋", "🌸", "💕"];

    for (let i = 0; i < 12; i++) {

        const decoration = document.createElement("span");

        decoration.classList.add("welcome-decoration");

        decoration.textContent =
            decorations[Math.floor(Math.random() * decorations.length)];

        decoration.style.left = Math.random() * 100 + "%";

        decoration.style.top = Math.random() * 100 + "%";

        decoration.style.animationDelay =
            Math.random() * 4 + "s";

        welcomeScreen.appendChild(decoration);

    }

}


// =========================================
// INITIALIZE DECORATIONS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    createWelcomeDecorations();

});


// =========================================
// GLOBAL ACCESS
// =========================================

window.startBirthdayJourney = startBirthdayJourney;

// =========================================
// NO THANKS - IMPOSSIBLE TO CATCH!
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const noThanksButton = document.getElementById("noThanksButton");
    const noThanksCloud = document.getElementById("noThanksCloud");
    const buttonContainer = document.querySelector(".welcome-button-container");
    const startButton = document.getElementById("startButton");

    if (!noThanksButton || !noThanksCloud || !buttonContainer || !startButton) return;

    let cloudTimer;
    let lastEscape = 0;

    const ESCAPE_DISTANCE = 115;
    const ESCAPE_COOLDOWN = 180;

    // Keep enough room for the button to run away
    buttonContainer.style.minHeight = "200px";

    function showCloud() {

        noThanksCloud.classList.remove("show");
        void noThanksCloud.offsetWidth;
        noThanksCloud.classList.add("show");

        clearTimeout(cloudTimer);

        cloudTimer = setTimeout(() => {
            noThanksCloud.classList.remove("show");
        }, 1600);

    }

    function escapeButton(pointerX = null, pointerY = null) {

        const now = Date.now();

        if (now - lastEscape < ESCAPE_COOLDOWN) return;

        lastEscape = now;

        const containerRect = buttonContainer.getBoundingClientRect();
        const startRect = startButton.getBoundingClientRect();

        const buttonWidth = noThanksButton.offsetWidth;
        const buttonHeight = noThanksButton.offsetHeight;

        const maxX = Math.max(0, containerRect.width - buttonWidth);
        const maxY = Math.max(0, containerRect.height - buttonHeight);

        let chosenPosition = null;

        // Find a position away from the cursor and LET'S GO
        for (let i = 0; i < 100; i++) {

            const x = Math.random() * maxX;
            const y = Math.random() * maxY;

            const proposedLeft = containerRect.left + x;
            const proposedTop = containerRect.top + y;

            const centerX = proposedLeft + buttonWidth / 2;
            const centerY = proposedTop + buttonHeight / 2;

            const distanceFromPointer = pointerX === null
                ? Infinity
                : Math.hypot(centerX - pointerX, centerY - pointerY);

            const overlapsStart =
                proposedLeft < startRect.right + 20 &&
                proposedLeft + buttonWidth > startRect.left - 20 &&
                proposedTop < startRect.bottom + 20 &&
                proposedTop + buttonHeight > startRect.top - 20;

            const tooCloseToPointer = distanceFromPointer < 170;

            if (!overlapsStart && !tooCloseToPointer) {
                chosenPosition = { x, y };
                break;
            }

        }

        // Fallback position if random positions are unsuitable
        if (!chosenPosition) {
            chosenPosition = {
                x: maxX,
                y: maxY
            };
        }

        noThanksButton.style.position = "absolute";
        noThanksButton.style.left = chosenPosition.x + "px";
        noThanksButton.style.top = chosenPosition.y + "px";

        showCloud();

    }

    // Detect approaching mouse
    buttonContainer.addEventListener("pointermove", (event) => {

        if (event.pointerType !== "mouse") return;

        const rect = noThanksButton.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distance = Math.hypot(
            event.clientX - centerX,
            event.clientY - centerY
        );

        if (distance < ESCAPE_DISTANCE) {
            escapeButton(event.clientX, event.clientY);
        }

    });

    // Escape as soon as someone tries touching it
   noThanksButton.addEventListener("pointerdown", (event) => {

    event.preventDefault();
    event.stopPropagation();

    escapeButton(event.clientX, event.clientY);

}, { passive: false });

    // Prevent accidental clicks completely
    noThanksButton.addEventListener("click", (event) => {

        event.preventDefault();
        event.stopPropagation();

        escapeButton();

    });

});
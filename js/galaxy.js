/* =========================================
   THE UNIVERSE IS ABOUT YOU
   GALAXY OF WISHES
========================================= */


// =========================================
// WISHES
// =========================================

const galaxyWishes = [

    {
        title: "  🦋☀️🦋",
        message: "May your life always be filled with happiness, and tall peoples like us."
    },

    {
        title: "Stay Little 🦋",
        message: "Never change being the little person you are. The world needs more people like you."
    },

    {
        title: "Endless Laughter 😜",
        message: "Try not to jump around all the time, it's can be liked."
    },

    {
        title: "Dream Big ⭐",
        message: "Yes, Dream big, not like u but like ur hairs."
    },

    {
        title: "You Matter 💗",
        message: "Sometimes you may not realise it, but your presence makes ordinary moments special."
    },

    {
        title: "Beautiful Memories 🌸",
        message: "I believe this year gave you memories that you can look back on and smile."
    },

    {
        title: "A Little Reminder 💌",
        message: "Whenever life gets difficult, just stop thinking or should i say overthinking."
    },

    {
        title: "The Biggest Wish 🌙",
        message: "Above everything else, sorry not that much above 😜."
    },

    {
        title: "One More Thing 💕",
        message: "Thank you for being YOU. well you are like jumping Dora The Explora but that can be handled."
    }

];


// =========================================
// GAME VARIABLES
// =========================================

let discoveredStars = [];

let galaxyInitialized = false;


// =========================================
// INITIALIZE GALAXY
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const closeStarButton =
        document.getElementById("closeStarMessage");

    const finishGalaxyButton =
        document.getElementById("finishGalaxyButton");

// Close the wish message when clicking anywhere
document.addEventListener("click", (event) => {

    const starMessage = document.getElementById("starMessage");

    if (!starMessage || !starMessage.classList.contains("show")) {
        return;
    }

    // Don't close when a new wishing star is clicked
    if (event.target.closest(".galaxy-star")) {
        return;
    }

    closeStarWish();

});


    // Finish galaxy after discovering all wishes
    if (finishGalaxyButton) {

        finishGalaxyButton.addEventListener("click", () => {

            if (discoveredStars.length !== galaxyWishes.length) {
                return;
            }

            showScreen("giftIntroScreen");

        });

    }


    // Close popup when clicking outside its content
    const starMessage =
        document.getElementById("starMessage");

    if (starMessage) {

        starMessage.addEventListener("click", (event) => {

            if (event.target === starMessage) {

                closeStarWish();

            }

        });

    }


    createGalaxy();

});


// =========================================
// CREATE GALAXY
// =========================================

function createGalaxy() {

    const galaxyContainer =
        document.getElementById("galaxyContainer");

    if (!galaxyContainer) return;

    galaxyContainer.innerHTML = "";

    discoveredStars = [];

    galaxyInitialized = true;


    // Create one clickable star for every wish
    galaxyWishes.forEach((wish, index) => {

        const star = document.createElement("button");

        star.type = "button";

        star.classList.add("galaxy-star");

        star.textContent = "✦";

        star.dataset.index = index;

        star.setAttribute(
            "aria-label",
            `Discover wish ${index + 1}`
        );


        // Give every star a random position
        const positions = [

            { top: "12%", left: "15%" },
            { top: "25%", left: "72%" },
            { top: "48%", left: "35%" },
            { top: "65%", left: "82%" },
            { top: "78%", left: "18%" },
            { top: "38%", left: "88%" },
            { top: "85%", left: "55%" },
            { top: "15%", left: "48%" },
            { top: "58%", left: "12%" }

        ];

        star.style.top = positions[index].top;

        star.style.left = positions[index].left;


        // Add animation delay
        star.style.animationDelay = `${index * 0.2}s`;


        // Star click event
        star.addEventListener("click", () => {

            revealStarWish(index, star);

        });


        galaxyContainer.appendChild(star);

    });


    updateStarsCounter();

    updateGalaxyProgress();

}


// =========================================
// REVEAL STAR WISH
// =========================================

function revealStarWish(index, starElement) {

    const starMessage =
        document.getElementById("starMessage");

    const starMessageText =
        document.getElementById("starMessageText");


    if (!starMessage || !starMessageText) return;


    const wish = galaxyWishes[index];


    // Remember discovered stars
    if (!discoveredStars.includes(index)) {

        discoveredStars.push(index);

    }


    // Mark the star as discovered
    starElement.classList.add("discovered");

    starElement.textContent = "⭐";

    starElement.setAttribute(
        "aria-label",
        `Discovered: ${wish.title}`
    );


    // Display wish content
    starMessageText.innerHTML = `
        <h3>${wish.title}</h3>
        <p>${wish.message}</p>
    `;


    // Show popup
    starMessage.hidden = false;

    starMessage.classList.add("show");


    // Update progress
    updateStarsCounter();

    updateGalaxyProgress();

}


// =========================================
// CLOSE STAR WISH
// =========================================

function closeStarWish() {

    const starMessage =
        document.getElementById("starMessage");

    if (!starMessage) return;

    starMessage.classList.remove("show");

    starMessage.hidden = true;

}


// =========================================
// UPDATE STAR COUNTER
// =========================================

function updateStarsCounter() {

    const starsCounter =
        document.getElementById("starsCounter");

    if (starsCounter) {

        starsCounter.textContent =
            `${discoveredStars.length}/${galaxyWishes.length}`;

    }

}


// =========================================
// UPDATE GALAXY PROGRESS
// =========================================

function updateGalaxyProgress() {

    const finishGalaxyButton =
        document.getElementById("finishGalaxyButton");


    if (!finishGalaxyButton) return;


    if (discoveredStars.length === galaxyWishes.length) {

        finishGalaxyButton.hidden = false;

        finishGalaxyButton.textContent =
            "You've Discovered Every Wish! Continue 💝";

    } else {

        finishGalaxyButton.hidden = true;

    }

}


// =========================================
// RESET GALAXY
// =========================================

function resetGalaxy() {

    discoveredStars = [];

    galaxyInitialized = false;

    closeStarWish();

    createGalaxy();

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.createGalaxy = createGalaxy;

window.resetGalaxy = resetGalaxy;

window.revealStarWish = revealStarWish;

window.closeStarWish = closeStarWish;
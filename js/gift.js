/* =========================================
   THE UNIVERSE IS ABOUT YOU
   MAGICAL GIFT REVEAL
========================================= */


// =========================================
// GIFT VARIABLES
// =========================================

let giftOpened = false;


// =========================================
// INITIALIZE GIFT
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const revealGiftButton =
        document.getElementById("revealGiftButton");

    const giftBox =
        document.getElementById("giftBox");

    const openPhotosButton =
        document.getElementById("openPhotosButton");


    // Enter the gift screen
    if (revealGiftButton) {

        revealGiftButton.addEventListener("click", () => {

            showScreen("giftScreen");

        });

    }


    // Open the gift box
    if (giftBox) {

        giftBox.addEventListener("click", openGift);

    }


    // Continue to the photo experience
    if (openPhotosButton) {

        openPhotosButton.addEventListener("click", () => {

            if (!giftOpened) return;

            showScreen("slideshowScreen");

        });

    }

});


// =========================================
// OPEN GIFT
// =========================================

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    const giftBox =
        document.getElementById("giftBox");

    const giftInstruction =
        document.getElementById("giftInstruction");

    const giftMessage =
        document.getElementById("giftMessage");

    const openPhotosButton =
        document.getElementById("openPhotosButton");


    // Stop further clicking
    if (giftBox) {

        giftBox.classList.add("gift-opened");

        giftBox.style.pointerEvents = "none";

    }


    // Hide the initial instruction
    if (giftInstruction) {

        giftInstruction.style.opacity = "0";

        setTimeout(() => {

            giftInstruction.hidden = true;

        }, 400);

    }


    // Create confetti celebration
    createGiftConfetti();


    // Reveal the special message
    setTimeout(() => {

        if (giftMessage) {

            giftMessage.hidden = false;

            giftMessage.classList.add("gift-message-revealed");

        }

    }, 1000);


    // Reveal the photos button
    setTimeout(() => {

        if (openPhotosButton) {

            openPhotosButton.hidden = false;

            openPhotosButton.classList.add("gift-message-revealed");

        }

    }, 2200);

}


// =========================================
// CREATE GIFT CONFETTI
// =========================================

function createGiftConfetti() {

    const giftScreen =
        document.getElementById("giftScreen");

    if (!giftScreen) return;


    const confettiContainer =
        document.createElement("div");

    confettiContainer.classList.add("gift-confetti-container");


    const confettiColors = [
        "#ffb6c1",
        "#e6c8ff",
        "#fff0c9",
        "#ff8fab",
        "#d8b4fe",
        "#ffd700",
        "#ffffff"
    ];


    // Create 65 confetti pieces
    for (let i = 0; i < 65; i++) {

        const confetti =
            document.createElement("span");

        confetti.classList.add("gift-confetti");

        confetti.style.left =
            `${Math.random() * 100}%`;

        confetti.style.backgroundColor =
            confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];

        confetti.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        confetti.style.animationDelay =
            `${Math.random() * 1.5}s`;

        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        confettiContainer.appendChild(confetti);

    }


    giftScreen.appendChild(confettiContainer);


    // Remove confetti after animation
    setTimeout(() => {

        confettiContainer.remove();

    }, 6500);

}


// =========================================
// RESET GIFT
// =========================================

function resetGift() {

    giftOpened = false;


    const giftBox =
        document.getElementById("giftBox");

    const giftInstruction =
        document.getElementById("giftInstruction");

    const giftMessage =
        document.getElementById("giftMessage");

    const openPhotosButton =
        document.getElementById("openPhotosButton");


    // Reset gift box
    if (giftBox) {

        giftBox.classList.remove("gift-opened");

        giftBox.style.pointerEvents = "auto";

    }


    // Restore instruction
    if (giftInstruction) {

        giftInstruction.hidden = false;

        giftInstruction.style.opacity = "1";

    }


    // Hide gift message
    if (giftMessage) {

        giftMessage.hidden = true;

        giftMessage.classList.remove("gift-message-revealed");

    }


    // Hide photos button
    if (openPhotosButton) {

        openPhotosButton.hidden = true;

        openPhotosButton.classList.remove("gift-message-revealed");

    }


    // Remove old confetti
    const oldConfetti =
        document.querySelector(".gift-confetti-container");

    if (oldConfetti) {

        oldConfetti.remove();

    }

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.openGift = openGift;

window.resetGift = resetGift;

window.createGiftConfetti = createGiftConfetti;
/* =========================================
   THE UNIVERSE IS ABOUT YOU
   GALAXY PORTAL + PRESERVED FINAL LETTER
========================================= */


// =========================================
// FINAL BIRTHDAY LETTER
// This letter is reserved for the LAST screen.
// =========================================

const birthdayLetter = `
and finally Bhagyashree... 💗

I hope this little surprise brings the biggest
smile to your face.

I know this is just a little digital surprise,
but I hope it made your day a little more special.

I may not have the perfect words or the
perfect gift, but This is something i can do 
for you.

Keep smiling, those dimples do suit you very much
keep annoying everyone, just don't scratch or bite anyone 😜
keep chasing your dreams and some height maybe 
and never lose that beautiful spark of yours.

No matter how short you are i'll still
find you "there are very few people with long hair and short height" 😜

well, i don't know much about writting and all 
So, HAPPY BIRTHDAY! 🎂

And remember...

THE UNIVERSE IS ABOUT YOU. ✨
`;


// Make the letter accessible to the final-letter section.
window.birthdayLetter = birthdayLetter;


// =========================================
// PORTAL VARIABLES
// =========================================

let portalOpened = false;


// =========================================
// INITIALIZE GALAXY PORTAL
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const openLetterButton =
        document.getElementById("openLetterButton");

    const birthdayEnvelope =
        document.getElementById("birthdayEnvelope");

    const continueButton =
        document.getElementById("continueToGalaxyButton");


    // Enter the portal screen
    openLetterButton?.addEventListener("click", () => {

        showScreen("letterScreen");

        // Make the Explore button visible
        if (continueButton) {
            continueButton.hidden = false;
            continueButton.disabled = false;
        }

    });


    // Clicking the envelope opens the galaxy
    birthdayEnvelope?.addEventListener("click", (event) => {

        event.preventDefault();

        openGalaxyPortal();

    });


    // Clicking EXPLORE YOUR UNIVERSE opens the galaxy
    continueButton?.addEventListener("click", (event) => {

        event.preventDefault();

        openGalaxyPortal();

    });

});


// =========================================
// OPEN GALAXY PORTAL
// =========================================

function openGalaxyPortal() {

    if (portalOpened) return;

    portalOpened = true;

    const envelope =
        document.getElementById("birthdayEnvelope");

    const continueButton =
        document.getElementById("continueToGalaxyButton");


    // Disable the Explore button during transition
    if (continueButton) {
        continueButton.disabled = true;
    }


    // Play envelope opening animation
    if (envelope) {
        envelope.classList.add("opened");
    }


    // Enter the Galaxy of Wishes
    setTimeout(() => {

        showScreen("galaxyScreen");

    }, 1500);

}


// =========================================
// RESET PORTAL FOR REPLAY
// =========================================

function resetLetter() {

    portalOpened = false;

    const envelope =
        document.getElementById("birthdayEnvelope");

    const continueButton =
        document.getElementById("continueToGalaxyButton");


    if (envelope) {
        envelope.classList.remove("opened");
    }


    if (continueButton) {
        continueButton.hidden = false;
        continueButton.disabled = false;
        continueButton.classList.remove("letter-revealed");
    }

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.openGalaxyPortal = openGalaxyPortal;
window.resetLetter = resetLetter; 
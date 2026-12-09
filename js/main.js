/* =========================================
   THE UNIVERSE IS ABOUT YOU
   Main Controller + Smooth Music Transitions
========================================= */

// All website screens in order
const screens = [
    "welcomeScreen",
    "cakeScreen",
    "challengeScreen",
    "gameScreen",
    "wishIntroScreen",
    "letterScreen",
    "galaxyScreen",
    "giftIntroScreen",
    "giftScreen",
    "slideshowScreen",
    "scrapbookScreen",
    "finalLetterScreen",
    "endingScreen"
];

let currentScreenIndex = 0;

// Music elements
const backgroundMusic = document.getElementById("backgroundMusic");
const birthdayMusic = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;
let preferredMusic = "background";
let fadeInterval = null;

const MUSIC_VOLUME = 0.45;
const FADE_DURATION = 1800;


// =========================================
// SCREEN NAVIGATION
// =========================================

function showScreen(screenId) {

    const targetScreen = document.getElementById(screenId);

    if (!targetScreen) {
        console.error("Screen not found:", screenId);
        return;
    }

    screens.forEach(id => {

        const screen = document.getElementById(id);

        if (screen) {
            screen.classList.remove("active");
            screen.hidden = true;
        }

    });

    targetScreen.hidden = false;

    requestAnimationFrame(() => {
        targetScreen.classList.add("active");
    });

    currentScreenIndex = screens.indexOf(screenId);

    updateProgress();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Switch to birthday music when the cake screen appears
    if (screenId === "cakeScreen") {

        preferredMusic = "birthday";

        if (musicPlaying) {
            switchMusic("birthday");
        }

    }
}


// =========================================
// PROGRESS BAR
// =========================================

function updateProgress() {

    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");

    if (!progressFill || !progressText) return;

    const totalScreens = screens.length;

    const progress = ((currentScreenIndex + 1) / totalScreens) * 100;

    progressFill.style.width = progress + "%";

    progressText.textContent =
        `Your birthday journey: ${Math.round(progress)}%`;
}


// =========================================
// MUSIC FADE SYSTEM
// =========================================

function stopFade() {

    if (fadeInterval) {
        clearInterval(fadeInterval);
        fadeInterval = null;
    }

}


function switchMusic(track) {

    if (!backgroundMusic || !birthdayMusic) return;

    preferredMusic = track;

    if (!musicPlaying) return;

    stopFade();

    const targetMusic =
        track === "birthday" ? birthdayMusic : backgroundMusic;

    const otherMusic =
        track === "birthday" ? backgroundMusic : birthdayMusic;

    targetMusic.volume = 0;

    targetMusic.play().catch(error => {
        console.log("Music playback could not start:", error);
    });

    const steps = 36;
    const intervalTime = FADE_DURATION / steps;
    let step = 0;

    fadeInterval = setInterval(() => {

        step++;

        const progress = Math.min(step / steps, 1);

        targetMusic.volume = MUSIC_VOLUME * progress;

        otherMusic.volume = MUSIC_VOLUME * (1 - progress);

        if (progress >= 1) {

            clearInterval(fadeInterval);
            fadeInterval = null;

            otherMusic.pause();
            otherMusic.currentTime = 0;
            otherMusic.volume = 0;

        }

    }, intervalTime);

}


// =========================================
// START MUSIC
// =========================================

function startMusic() {

    if (!backgroundMusic || !birthdayMusic) return;

    musicPlaying = true;

    const activeMusic =
        preferredMusic === "birthday"
            ? birthdayMusic
            : backgroundMusic;

    const inactiveMusic =
        preferredMusic === "birthday"
            ? backgroundMusic
            : birthdayMusic;

    stopFade();

    inactiveMusic.pause();
    inactiveMusic.currentTime = 0;
    inactiveMusic.volume = 0;

activeMusic.volume = MUSIC_VOLUME;

activeMusic.play().then(() => {
    updateMusicButton();
}).catch(error => {
    musicPlaying = false;
    console.log("Music playback could not start:", error);
    updateMusicButton();
});

updateMusicButton();

}

// =========================================
// MUSIC ON / OFF BUTTON
// =========================================

function toggleMusic() {

if (!musicPlaying) {

    startMusic();

} else {

    musicPlaying = false;

    stopFade();

    backgroundMusic.pause();
    birthdayMusic.pause();

    updateMusicButton();

}

}

function updateMusicButton() {

if (!musicToggle) return;

musicToggle.textContent = musicPlaying
    ? "🔊 Music On"
    : "🔇 Music Off";

}

// =========================================
// CANDLE MUSIC TRANSITION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

const blowCandlesButton =
    document.getElementById("blowCandlesButton");

if (blowCandlesButton) {

    blowCandlesButton.addEventListener("click", () => {

        // Return to the original dreamy instrumental
        preferredMusic = "background";

        if (musicPlaying) {
            switchMusic("background");
        }

    });

}

});

// =========================================
// REPLAY EXPERIENCE
// =========================================

function replayExperience() {

// Stop both music tracks
stopFade();

if (backgroundMusic) {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    backgroundMusic.volume = MUSIC_VOLUME;
}

if (birthdayMusic) {
    birthdayMusic.pause();
    birthdayMusic.currentTime = 0;
    birthdayMusic.volume = 0;
}

musicPlaying = false;
preferredMusic = "background";

updateMusicButton();

// Reset all sections
if (typeof resetCake === "function") resetCake();

if (typeof resetGame === "function") resetGame();

if (typeof resetGalaxy === "function") resetGalaxy();

if (typeof resetGift === "function") resetGift();

if (typeof resetGallery === "function") resetGallery();

if (typeof resetLetter === "function") resetLetter();

// Return to welcome screen
showScreen("welcomeScreen");

}

// =========================================
// INITIALIZATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

if (backgroundMusic) {
    backgroundMusic.volume = MUSIC_VOLUME;
}

if (birthdayMusic) {
    birthdayMusic.volume = 0;
}

musicToggle?.addEventListener("click", toggleMusic);

document.getElementById("replayButton")
    ?.addEventListener("click", replayExperience);

showScreen("welcomeScreen");

updateMusicButton();

});

// Make functions accessible to other JS files

window.showScreen = showScreen;
window.startMusic = startMusic;
window.toggleMusic = toggleMusic;
window.switchMusic = switchMusic;
window.replayExperience = replayExperience;
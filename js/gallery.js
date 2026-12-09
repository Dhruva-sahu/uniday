/* =========================================
   THE UNIVERSE IS ABOUT YOU
   AUTOMATIC PHOTO SLIDESHOW
   + SCRAPBOOK
   + FINAL PERSONAL LETTER
========================================= */


// =========================================
// PHOTO COLLECTION
// =========================================

const birthdayPhotos = [

    {
        src: "assets/images/photos/photo1.jpg",
        caption: "💗💗💗"
    },

    {
        src: "assets/images/photos/photo2.jpg",
        caption: "Accidentally found this one 😜"
    },

    {
        src: "assets/images/photos/photo3.jpg",
        caption: "Still short are we? 😜"
    },

    {
        src: "assets/images/photos/photo4.jpg",
        caption: "The Screenshot from Snapchat 😜"
    },

    {
        src: "assets/images/photos/photo5.jpg",
        caption: "Same same but different 😜"
    },

    {
        src: "assets/images/photos/photo6.jpg",
        caption: "Not good as my mustache 😜"
    },

    {
        src: "assets/images/photos/photo7.jpg",
        caption: "The only pic I have! ❤️"
    }

];


// =========================================
// FINAL PERSONAL MESSAGE
// =========================================

const finalBirthdayMessage = `
And finally, Bhagyashree... ❤️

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
So, HAPPY BIRTHDAY! 🎂💗

`;


// =========================================
// GALLERY SETTINGS
// =========================================

const PHOTO_DURATION = 1600;

let currentPhotoIndex = 0;

let slideshowTimer = null;

let finalLetterTimer = null;

let slideshowRunning = false;

let finalLetterOpened = false;


// =========================================
// INITIALIZE GALLERY
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const finalLetterButton =
        document.getElementById("finalLetterButton");

    const finalEnvelope =
        document.getElementById("finalEnvelope");

    const openFinalLetterButton =
        document.getElementById("openFinalLetterButton");


    // Hide manual slideshow controls

    const previousButton =
        document.getElementById("previousPhotoButton");

    const nextButton =
        document.getElementById("nextPhotoButton");

    const scrapbookButton =
        document.getElementById("viewScrapbookButton");


    if (previousButton) previousButton.hidden = true;

    if (nextButton) nextButton.hidden = true;

    if (scrapbookButton) scrapbookButton.hidden = true;


    // Final letter navigation

    finalLetterButton?.addEventListener("click", () => {

        showScreen("finalLetterScreen");

    });


    // Open final envelope

    finalEnvelope?.addEventListener("click", openFinalLetter);

    openFinalLetterButton?.addEventListener(
        "click",
        openFinalLetter
    );


    // Load first photo without starting the timer

    displayPhoto();


    // Watch for slideshow screen activation

    const slideshowScreen =
        document.getElementById("slideshowScreen");


    if (slideshowScreen) {

        const observer = new MutationObserver(() => {

            if (
                slideshowScreen.classList.contains("active") &&
                !slideshowScreen.hidden
            ) {

                if (!slideshowRunning) {

                    startAutomaticSlideshow();

                }

            } else {

                stopAutomaticSlideshow();

            }

        });


        observer.observe(slideshowScreen, {

            attributes: true,

            attributeFilter: ["class", "hidden"]

        });

    }

});


// =========================================
// DISPLAY CURRENT PHOTO
// =========================================

function displayPhoto() {

    const currentPhoto =
        document.getElementById("currentPhoto");

    const photoCaption =
        document.getElementById("photoCaption");

    const photoCounter =
        document.getElementById("photoCounter");


    if (!currentPhoto || birthdayPhotos.length === 0) return;


    const photo =
        birthdayPhotos[currentPhotoIndex];


    // Remove previous animation

    currentPhoto.classList.remove("photo-changing");


    // Update image

    currentPhoto.src = photo.src;

    currentPhoto.alt =
        `Birthday memory ${currentPhotoIndex + 1}`;


    // Restart animation

    void currentPhoto.offsetWidth;

    currentPhoto.classList.add("photo-changing");


    // Update caption

    if (photoCaption) {

        photoCaption.textContent = photo.caption;

    }


    // Update photo counter

    if (photoCounter) {

        photoCounter.textContent =
            `${currentPhotoIndex + 1} / ${birthdayPhotos.length}`;

    }

}


// =========================================
// START AUTOMATIC SLIDESHOW
// =========================================

function startAutomaticSlideshow() {

    if (slideshowRunning || birthdayPhotos.length === 0) return;


    slideshowRunning = true;

    currentPhotoIndex = 0;


    // Display first photo

    displayPhoto();


    // Start automatic sequence

    scheduleNextPhoto();

}


// =========================================
// SCHEDULE NEXT PHOTO
// =========================================

function scheduleNextPhoto() {

    clearTimeout(slideshowTimer);


    slideshowTimer = setTimeout(() => {

        // If more photos remain

        if (currentPhotoIndex < birthdayPhotos.length - 1) {

            currentPhotoIndex++;

            displayPhoto();

            scheduleNextPhoto();

        } else {

            // All photos have been displayed

            finishSlideshow();

        }

    }, PHOTO_DURATION);

}


// =========================================
// FINISH SLIDESHOW
// =========================================

function finishSlideshow() {

    clearTimeout(slideshowTimer);

    slideshowTimer = null;

    slideshowRunning = false;


    // Small pause before scrapbook appears

    setTimeout(() => {

        const slideshowScreen =
            document.getElementById("slideshowScreen");


        if (
            slideshowScreen &&
            slideshowScreen.classList.contains("active") &&
            !slideshowScreen.hidden
        ) {

            createScrapbook();

            showScreen("scrapbookScreen");

        }

    }, 500);

}


// =========================================
// STOP AUTOMATIC SLIDESHOW
// =========================================

function stopAutomaticSlideshow() {

    clearTimeout(slideshowTimer);

    slideshowTimer = null;

    slideshowRunning = false;

}


// =========================================
// CREATE SCRAPBOOK
// =========================================

function createScrapbook() {

    const scrapbookContainer =
        document.getElementById("scrapbookContainer");


    if (!scrapbookContainer) return;


    scrapbookContainer.innerHTML = "";


    birthdayPhotos.forEach((photo, index) => {

        const polaroid =
            document.createElement("div");


        polaroid.classList.add("polaroid");


        // Random scrapbook rotation

        const rotation =
            Math.random() * 8 - 4;


        polaroid.style.setProperty(
            "--rotation",
            `${rotation}deg`
        );


        // Photo

        const image =
            document.createElement("img");


        image.src = photo.src;

        image.alt = `Birthday memory ${index + 1}`;

        image.loading = "lazy";


        // Caption

        const caption =
            document.createElement("p");


        caption.textContent = photo.caption;


        // Decorative heart

        const decoration =
            document.createElement("span");


        decoration.classList.add("polaroid-heart");

        decoration.textContent = "♡";


        // Assemble scrapbook card

        polaroid.appendChild(image);

        polaroid.appendChild(caption);

        polaroid.appendChild(decoration);


        scrapbookContainer.appendChild(polaroid);

    });

}


// =========================================
// OPEN FINAL BIRTHDAY LETTER
// =========================================

function openFinalLetter() {

    if (finalLetterOpened) return;

    finalLetterOpened = true;

    const envelope = document.getElementById("finalEnvelope");
    const openButton = document.getElementById("openFinalLetterButton");
    const finalMessage = document.getElementById("finalMessage");
    const personalMessage = document.getElementById("finalPersonalMessage");
    const questionContainer = document.getElementById("finalQuestionContainer");

    // Open the final envelope
    if (envelope) {
        envelope.classList.add("opened");
    }

    // Hide the envelope button
    if (openButton) {
        openButton.hidden = true;
    }

    // Reveal the complete birthday letter
    if (finalMessage) {
        finalMessage.hidden = false;
        finalMessage.classList.add("gift-message-revealed");
    }

    // Insert the letter preserved in letter.js
    if (personalMessage) {
        personalMessage.textContent = window.birthdayLetter;
    }

    // Show the final question and buttons
    if (questionContainer) {
        questionContainer.hidden = false;
    }

    // No automatic closing or transition!
}


// =========================================
// RESET GALLERY
// =========================================

function resetGallery() {

    // Stop all running timers

    stopAutomaticSlideshow();

    clearTimeout(finalLetterTimer);

    finalLetterTimer = null;


    // Reset variables

    currentPhotoIndex = 0;

    finalLetterOpened = false;


    // Reset slideshow

    displayPhoto();


    // Reset final envelope

    const finalEnvelope =
        document.getElementById("finalEnvelope");


    if (finalEnvelope) {

        finalEnvelope.classList.remove("opened");

    }


    // Restore final letter button

    const openFinalLetterButton =
        document.getElementById("openFinalLetterButton");


    if (openFinalLetterButton) {

        openFinalLetterButton.hidden = false;

    }


    // Hide final message

    const finalMessage =
        document.getElementById("finalMessage");


    if (finalMessage) {

        finalMessage.hidden = true;

        finalMessage.classList.remove("final-message-revealed");

    }


    // Clear personal message

    const finalPersonalMessage =
        document.getElementById("finalPersonalMessage");


    if (finalPersonalMessage) {

        finalPersonalMessage.textContent = "";

    }


    // Clear scrapbook

    const scrapbookContainer =
        document.getElementById("scrapbookContainer");


    if (scrapbookContainer) {

        scrapbookContainer.innerHTML = "";

    }

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.displayPhoto = displayPhoto;

window.startAutomaticSlideshow = startAutomaticSlideshow;

window.stopAutomaticSlideshow = stopAutomaticSlideshow;

window.createScrapbook = createScrapbook;

window.openFinalLetter = openFinalLetter;

window.resetGallery = resetGallery;

// =========================================
// FINAL YES / ESCAPING NO
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const yesButton = document.getElementById("finalYesButton");
    const noButton = document.getElementById("finalNoButton");
    const wrapper = document.getElementById("finalNoWrapper");
    const cloud = document.getElementById("finalNoCloud");
    const buttonArea = document.querySelector(".final-choice-buttons");

    if (!yesButton || !noButton || !wrapper || !buttonArea) return;

    buttonArea.style.position = "relative";
    buttonArea.style.minHeight = "240px";

    // YES opens the ending
    yesButton.addEventListener("click", () => {
        showScreen("endingScreen");
    });

    let lastEscape = 0;

    function escapeNo(event) {

        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        // Reveal the cloud message
        if (cloud) {
            cloud.classList.add("show");
        }

        // Make the wrapper freely movable
        wrapper.classList.add("escaping");

        const now = Date.now();

        if (now - lastEscape < 140) return;
        lastEscape = now;

        const area = buttonArea.getBoundingClientRect();
        const yes = yesButton.getBoundingClientRect();

        const wrapperWidth = wrapper.offsetWidth;
        const wrapperHeight = wrapper.offsetHeight;

        const padding = 8;

        const maxX = area.width - wrapperWidth - padding * 2;
        const maxY = area.height - wrapperHeight - padding * 2;

        if (maxX <= 0 || maxY <= 0) return;

        let chosen = null;

        // Find a position far away from YES and the pointer
        for (let i = 0; i < 200; i++) {

            const x = padding + Math.random() * maxX;
            const y = padding + Math.random() * maxY;

            const left = area.left + x;
            const top = area.top + y;

            const wrapperCenterX = left + wrapperWidth / 2;
            const wrapperCenterY = top + wrapperHeight / 2;

            const yesCenterX = yes.left + yes.width / 2;
            const yesCenterY = yes.top + yes.height / 2;

            const distanceFromYes = Math.hypot(
                wrapperCenterX - yesCenterX,
                wrapperCenterY - yesCenterY
            );

            const pointerX = event?.clientX ?? -10000;
            const pointerY = event?.clientY ?? -10000;

            const distanceFromPointer = Math.hypot(
                wrapperCenterX - pointerX,
                wrapperCenterY - pointerY
            );

            if (
                distanceFromYes > 140 &&
                distanceFromPointer > 130
            ) {
                chosen = { x, y };
                break;
            }
        }

        // Fallback: choose the farthest corner from YES
        if (!chosen) {

            const corners = [
                { x: padding, y: padding },
                { x: maxX + padding, y: padding },
                { x: padding, y: maxY + padding },
                { x: maxX + padding, y: maxY + padding }
            ];

            corners.sort((a, b) => {

                const distanceA = Math.hypot(
                    area.left + a.x + wrapperWidth / 2 - (yes.left + yes.width / 2),
                    area.top + a.y + wrapperHeight / 2 - (yes.top + yes.height / 2)
                );

                const distanceB = Math.hypot(
                    area.left + b.x + wrapperWidth / 2 - (yes.left + yes.width / 2),
                    area.top + b.y + wrapperHeight / 2 - (yes.top + yes.height / 2)
                );

                return distanceB - distanceA;
            });

            chosen = corners[0];
        }

        wrapper.style.left = chosen.x + "px";
        wrapper.style.top = chosen.y + "px";
    }


    // Run away when the cursor approaches
    buttonArea.addEventListener("pointermove", event => {

        if (event.pointerType !== "mouse") return;

        const rect = wrapper.getBoundingClientRect();

        const distance = Math.hypot(
            event.clientX - (rect.left + rect.width / 2),
            event.clientY - (rect.top + rect.height / 2)
        );

        if (distance < 160) {
            escapeNo(event);
        }
    });


    // Escape when touched on mobile
    noButton.addEventListener("pointerdown", escapeNo);

    // Prevent NO from being selected
    noButton.addEventListener("click", escapeNo);

});
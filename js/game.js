/* =========================================
   THE UNIVERSE IS ABOUT YOU
   CUSTOM MATCHING CARDS GAME
========================================= */

// =========================================
// GAME SETTINGS
// =========================================

// Six pairs of matching cards
const gameSymbols = [
    {
        id: "heart",
        type: "emoji",
        content: "❤️"
    },
    {
        id: "shinchan",
        type: "image",
        content: "assets/images/decorations/shinchan.jpg"
    },
    {
        id: "butterfly",
        type: "emoji",
        content: "🦋"
    },
    {
        id: "doubleHeart",
        type: "emoji",
        content: "💕"
    },
    {
        id: "bauni",
        type: "text",
        content: "BAUNI"
    },
    {
        id: "teasing",
        type: "emoji",
        content: "😜"
    }
];


// =========================================
// GAME VARIABLES
// =========================================

let gameCards = [];
let flippedCards = [];

let matchedPairs = 0;
let moves = 0;
let gameSeconds = 0;

let gameTimerInterval = null;

let lockBoard = false;
let gameStarted = false;


// =========================================
// INITIALIZE GAME
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const startGameButton =
        document.getElementById("startGameButton");

    if (startGameButton) {

        startGameButton.addEventListener("click", () => {

            startGame();

            showScreen("gameScreen");

        });

    }

});


// =========================================
// START GAME
// =========================================

function startGame() {

    resetGame();

    gameStarted = true;

    // Create exactly two copies of each card
    gameCards = [
        ...gameSymbols,
        ...gameSymbols
    ];

    // Randomly shuffle all 12 cards
    shuffleCards(gameCards);

    // Create the card board
    createGameBoard();

    // Start game timer
    startGameTimer();

    // Update game statistics
    updateGameStats();

    const gameMessage =
        document.getElementById("gameMessage");

    if (gameMessage) {

        gameMessage.textContent =
            "Find all 6 matching pairs, Bauni! 💗";

    }

}


// =========================================
// SHUFFLE CARDS
// =========================================

function shuffleCards(cards) {

    for (let i = cards.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [cards[i], cards[j]] =
            [cards[j], cards[i]];

    }

}


// =========================================
// CREATE GAME BOARD
// =========================================

function createGameBoard() {

    const gameBoard =
        document.getElementById("gameBoard");

    if (!gameBoard) return;

    gameBoard.innerHTML = "";

    gameCards.forEach((symbol, index) => {

        const card = document.createElement("button");

        card.classList.add("heart-card");

        card.type = "button";

        // Initially hide every card
        card.textContent = "💝";

        card.dataset.id = symbol.id;

        card.dataset.index = index;

        card.setAttribute(
            "aria-label",
            "Hidden matching card"
        );

        // Add special classes for styling
        if (symbol.type === "image") {

            card.classList.add("image-card");

        }

        if (symbol.type === "text") {

            card.classList.add("text-card");

        }

        // Card click event
        card.addEventListener("click", () => {

            flipCard(card);

        });

        gameBoard.appendChild(card);

    });

}


// =========================================
// DISPLAY CARD CONTENT
// =========================================

function revealCard(card) {

    const cardIndex =
        Number(card.dataset.index);

    const symbol =
        gameCards[cardIndex];

    card.innerHTML = "";

    // SHINCHAN IMAGE
    if (symbol.type === "image") {

        const image = document.createElement("img");

        image.src = symbol.content;

        image.alt = "Shinchan cartoon";

        image.classList.add("shinchan-card-image");

        card.appendChild(image);

    }

    // EMOJI CARDS
    else if (symbol.type === "emoji") {

        card.textContent = symbol.content;

    }

    // BAUNI TEXT CARDS
    else if (symbol.type === "text") {

        const text = document.createElement("span");

        text.textContent = symbol.content;

        text.classList.add("bauni-card-text");

        card.appendChild(text);

    }

    card.setAttribute(
        "aria-label",
        `Card showing ${symbol.id}`
    );

}


// =========================================
// HIDE CARD CONTENT
// =========================================

function hideCard(card) {

    card.innerHTML = "💝";

    card.setAttribute(
        "aria-label",
        "Hidden matching card"
    );

}


// =========================================
// FLIP CARD
// =========================================

function flipCard(card) {

    // Prevent invalid moves
    if (
        !gameStarted ||
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {

        return;

    }

    // Reveal the selected card
    card.classList.add("flipped");

    revealCard(card);

    flippedCards.push(card);

    // Check when two cards are flipped
    if (flippedCards.length === 2) {

        moves++;

        updateGameStats();

        checkMatch();

    }

}


// =========================================
// CHECK MATCH
// =========================================

function checkMatch() {

    const [firstCard, secondCard] = flippedCards;

    const isMatch =
        firstCard.dataset.id === secondCard.dataset.id;

    if (isMatch) {

        // Keep matching cards visible
        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        matchedPairs++;

        flippedCards = [];

        updateGameStats();

        const gameMessage =
            document.getElementById("gameMessage");

        if (gameMessage) {

            const messages = [
                "YAY! You found a matching pair! 💗",
                "Another perfect match! 🦋",
                "Look at you, Bauni! 🌸",
                "You're getting closer! 😜",
                "One step closer to your surprise! 🎁"
            ];

            gameMessage.textContent =
                messages[
                    Math.floor(Math.random() * messages.length)
                ];

        }

        // Check if all six pairs are matched
        if (matchedPairs === gameSymbols.length) {

            winGame();

        }

    } else {

        // Lock board while mismatched cards are visible
        lockBoard = true;

        const gameMessage =
            document.getElementById("gameMessage");

        if (gameMessage) {

            gameMessage.textContent =
                "Oops! Not a match. Try again, Bauni! 😜";

        }

        // Flip both cards back after one second
        setTimeout(() => {

            firstCard.classList.remove("flipped");

            secondCard.classList.remove("flipped");

            hideCard(firstCard);

            hideCard(secondCard);

            flippedCards = [];

            lockBoard = false;

        }, 1000);

    }

}


// =========================================
// GAME TIMER
// =========================================

function startGameTimer() {

    clearInterval(gameTimerInterval);

    gameSeconds = 0;

    gameTimerInterval = setInterval(() => {

        if (!gameStarted) return;

        gameSeconds++;

        updateGameStats();

    }, 1000);

}


// =========================================
// UPDATE GAME STATISTICS
// =========================================

function updateGameStats() {

    const moveCount =
        document.getElementById("moveCount");

    const matchCount =
        document.getElementById("matchCount");

    const gameTimer =
        document.getElementById("gameTimer");

    if (moveCount) {

        moveCount.textContent = moves;

    }

    if (matchCount) {

        matchCount.textContent =
            `${matchedPairs}/6`;

    }

    if (gameTimer) {

        const minutes =
            Math.floor(gameSeconds / 60);

        const seconds =
            gameSeconds % 60;

        gameTimer.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    }

}


// =========================================
// WIN GAME
// =========================================

function winGame() {

    gameStarted = false;

    clearInterval(gameTimerInterval);

    lockBoard = true;

    const gameMessage =
        document.getElementById("gameMessage");

    if (gameMessage) {

        gameMessage.innerHTML = `
            🎉 YOU DID IT! 🎉

            <br><br>

            You matched all 6 pairs!

            <br>

            You're a genius, Bauni! 😜

            <br><br>

            Your birthday surprise is waiting! 💌
        `;

    }

    // Unlock birthday letter introduction
    setTimeout(() => {

        lockBoard = false;

        showScreen("wishIntroScreen");

    }, 3000);

}


// =========================================
// RESET GAME
// =========================================

function resetGame() {

    clearInterval(gameTimerInterval);

    gameCards = [];

    flippedCards = [];

    matchedPairs = 0;

    moves = 0;

    gameSeconds = 0;

    lockBoard = false;

    gameStarted = false;

    updateGameStats();

    const gameBoard =
        document.getElementById("gameBoard");

    if (gameBoard) {

        gameBoard.innerHTML = "";

    }

    const gameMessage =
        document.getElementById("gameMessage");

    if (gameMessage) {

        gameMessage.textContent = "";

    }

}


// =========================================
// GLOBAL ACCESS
// =========================================

window.startGame = startGame;

window.resetGame = resetGame;

window.flipCard = flipCard;
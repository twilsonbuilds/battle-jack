const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const wall = new Image();
wall.src = "assets/wall.png";

const table = new Image();
table.src = "assets/table.png";

const dealer = new Image();
dealer.src = "assets/dealer.png";

const cards = new Image();
cards.src = "assets/cards.png";

const HEART = 2;
const DIAMOND = 3;
const CLUB = 4;
const SPADE = 5;

const DARK = 5;
const RED = 18;

const deck = [];
function fillDeck() {
    deck.length = 0;
    for (const suit of [HEART, DIAMOND, CLUB, SPADE]) {
        for (let value = 1; value <= 13; value++) {
            deck.push({ suit: suit, value: value });
        }
    }
    shuffle(deck);
}
function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = list[i];
        list[i] = list[j];
        list[j] = temp;
    }
}

fillDeck();
console.log(deck);
let playerHand = [deck.pop(), deck.pop()];
let dealerHand = [deck.pop(), deck.pop()];
console.log(dealerHand);
let standing = false;

function cardPoints(card) {
    if (card.value > 10) {
        return 10;
    }
    return card.value;
}

function handTotal(hand) {
    let total = 0;
    let hasAce = false;
    for (const card of hand) {
        total = total + cardPoints(card);
        if (card.value === 1) {
            hasAce = true;
        }
    }
    if (hasAce && total + 10 <= 21) {
        return total + 10;
    }
    return total;
}

function drawPiece(piece, x, y) {
    ctx.drawImage(cards, 0, piece * 32, 22, 30, x, y, 44, 60);

}
function colorFor(suit) {
    if (suit === HEART || suit === DIAMOND) {
        return RED;
    }
    return DARK;
}
function drawCard(suit, number, x, y) {
    drawPiece(0, x, y);
    drawPiece(suit, x, y);
    drawPiece(number, x, y);
}

function drawScene() {
    ctx.drawImage(wall, 0, 0, 640, 360);
    ctx.drawImage(dealer, 0, 0, 640, 360);
    ctx.drawImage(table, 0, 0, 640, 360);
    for (let i = 0; i < playerHand.length; i++) {
        const card = playerHand[i];
        drawCard(card.suit, colorFor(card.suit) + card.value, 324 - playerHand.length * 24 + i * 48, 290);
    }
    drawPiece(0, 276, 226);
    drawPiece(1, 276, 226);
    const upCard = dealerHand[1];
    drawCard(upCard.suit, colorFor(upCard.suit) + upCard.value, 324, 226);
    if (standing) {
        const hiddenCard = dealerHand[0];
        drawCard(hiddenCard.suit, colorFor(hiddenCard.suit) + hiddenCard.value, 276, 226);
    }
    ctx.fillStyle = "#ffffff";
    ctx.font = "20px monospace";
    ctx.fillText(handTotal(playerHand), 332 + playerHand.length * 24, 327);
    if (handTotal(playerHand) > 21) {
        ctx.fillText("Bust!", 384, 262);
    }
}

let loaded = 0;

function imageLoaded() {
    loaded = loaded + 1;
    if (loaded === 4) {
        drawScene();
    }
}

wall.onload = imageLoaded;
dealer.onload = imageLoaded;
table.onload = imageLoaded;
cards.onload = imageLoaded;

const dealButton = document.getElementById("dealButton");

dealButton.addEventListener("click", function () {
    if (deck.length < 10) {
        fillDeck();
    }
    playerHand = [deck.pop(), deck.pop()];
    dealerHand = [deck.pop(), deck.pop()];
    standing = false;
    drawScene();
});

const hitButton = document.getElementById("hitButton");

hitButton.addEventListener("click", function () {
    if (handTotal(playerHand) >= 21) {
        return;
    }
    playerHand.push(deck.pop());
    drawScene();
});

const standButton = document.getElementById("standButton");

standButton.addEventListener("click", function () {
    standing = true;
    console.log("Stand clicked");
    drawScene();
});
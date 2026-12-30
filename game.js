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
let playerHand = [];
let dealerHand = [];
let standing = false;
let chips = 150;
let bet = 25;
let target = 200;
let handsLeft = 8;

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

function isBlackjack(hand) {
  return hand.length === 2 && handTotal(hand) === 21;
}
function getResult() {
  const playerTotal = handTotal(playerHand);
  const dealerTotal = handTotal(dealerHand);
  if (playerHand.length === 0) {
        if (chips >= target) {
      return "Table beaten!";
    }
    if (handsLeft === 0 || chips < 5) {
      return "Run over";
    }
    return "Press Deal";
  }
  if (playerTotal > 21) {
    return "Bust!";
  }
  if (!standing) {
    return "";
  }
    if (isBlackjack(playerHand) && !isBlackjack(dealerHand)) {
    return "Blackjack!";
  }

  if (dealerTotal > 21 || playerTotal > dealerTotal) {
    return "You win!";
  }
  if (playerTotal < dealerTotal) {
    return "Dealer wins";
  }
  return "Push";
}

function payOut() {
  const result = getResult();
  if (result === "You win!") {
    chips = chips + bet * 2;
  }
  if (result === "Push") {
    chips = chips + bet;
  }
    if (result === "Blackjack!") {
    chips = chips + bet + Math.ceil(bet * 1.5);
  }
}
function drawScene() {
    ctx.drawImage(wall, 0, 0, 640, 360);
    ctx.drawImage(dealer, 0, 0, 640, 360);
    ctx.drawImage(table, 0, 0, 640, 360);
    for (let i = 0; i < playerHand.length; i++) {
        const card = playerHand[i];
        drawCard(card.suit, colorFor(card.suit) + card.value, 324 - playerHand.length * 24 + i * 48, 290);
    }
   for (let i = 0; i < dealerHand.length; i++) {
  const card = dealerHand[i];
  const x = 324 - dealerHand.length * 24 + i * 48;
  if (i === 0 && !standing) {
    drawPiece(0, x, 226);
    drawPiece(1, x, 226);
  } else {
    drawCard(card.suit, colorFor(card.suit) + card.value, x, 226);
  }
}
     ctx.fillStyle = "#ffffff";
  ctx.font = "20px monospace";
  if (playerHand.length > 0) {
    ctx.fillText(handTotal(playerHand), 332 + playerHand.length * 24, 327);
  }
  if (standing) {
    ctx.fillText(handTotal(dealerHand), 332 + dealerHand.length * 24, 262);
  }
  ctx.fillText(getResult(), 480, 245);
  ctx.fillText("Chips: " + chips, 20, 30);
  ctx.fillText("Bet: " + bet, 20, 55);
  ctx.fillText("Target: " + target, 20, 80);
  ctx.fillText("Hands left: " + handsLeft, 20, 105);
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
      if (getResult() !== "" && playerHand.length > 0) {
    playerHand = [];
    dealerHand = [];
    standing = false;
    drawScene();
    return;
  }
    if (getResult() === "Table beaten!" || getResult() === "Run over") {
    chips = 150;
    handsLeft = 8;
    drawScene();
    return;
  }
      if (getResult() === "" || chips < bet) {
    return;
  }
    if (deck.length < 10) {
        fillDeck();
    }
    playerHand = [deck.pop(), deck.pop()];
    dealerHand = [deck.pop(), deck.pop()];
    standing = false;
    chips = chips - bet;
    handsLeft = handsLeft - 1;
        if (isBlackjack(playerHand) || isBlackjack(dealerHand)) {
      standing = true;
      payOut();
    }
    drawScene();
});

const hitButton = document.getElementById("hitButton");

hitButton.addEventListener("click", function () {
     if (getResult() !== "" || handTotal(playerHand) >= 21) {
        return;
    }
    playerHand.push(deck.pop());
    payOut();
    drawScene();
});

const standButton = document.getElementById("standButton");

standButton.addEventListener("click", function () {
     if (getResult() !== "") {
    return;
  }
    standing = true;
    while (handTotal(dealerHand) < 17) {
  dealerHand.push(deck.pop());
}
    payOut();
    drawScene();
});
const tableBox = document.getElementById("table");

function fitTable() {
  const size = Math.min(window.innerWidth / 640, window.innerHeight / 360);
  tableBox.style.transform = "translate(-50%, -50%) scale(" + size + ")";
}

fitTable();
window.addEventListener("resize", fitTable);

const betDown = document.getElementById("betDown");
betDown.addEventListener("click", function () {
      if (playerHand.length > 0 || bet <= 5) {
    return;
  }
  bet = bet - 5;
  drawScene();
});

const betUp = document.getElementById("betUp");
betUp.addEventListener("click", function () {
 if (playerHand.length > 0 || bet >= 25) {
    return;
  }
  bet = bet + 5;
  drawScene();
});

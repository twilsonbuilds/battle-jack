const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const wall = new Image();
wall.src = "assets/wall.png";

const table = new Image ();
table.src = "assets/table.png";

const dealer = new Image ();
dealer.src = "assets/dealer.png";

const cards = new Image ();
cards.src = "assets/cards.png";

const HEART = 2;
const DIAMOND = 3;
const CLUB = 4;
const SPADE = 5;

const DARK = 5;
const RED = 18;

function drawPiece(piece, x, y) {
    ctx.drawImage(cards, 0, piece * 32, 22, 30, x, y, 44, 60);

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
  drawCard(HEART, RED + 7, 276, 290);
  drawCard(SPADE, DARK + 13, 324, 290);
  drawPiece(0, 276, 226);
  drawPiece(1, 276, 226);
  drawCard(DIAMOND, RED + 5, 324, 226);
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

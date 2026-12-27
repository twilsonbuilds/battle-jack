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

function drawPiece(piece, x, y) {
    ctx.drawImage(cards, 0, piece * 32, 22, 30, x, y, 44, 60);

}
function drawScene() {
  ctx.drawImage(wall, 0, 0, 640, 360);
  ctx.drawImage(dealer, 0, 0, 640, 360);
  ctx.drawImage(table, 0, 0, 640, 360);
  drawPiece(0, 276, 290);
  drawPiece(2, 276, 290);
  drawPiece(25, 276, 290);
  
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

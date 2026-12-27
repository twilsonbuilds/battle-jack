const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const wall = new Image();
wall.src = "assets/wall.png";

wall.onload = function () {
  ctx.drawImage(wall, 0, 0, 640, 360);
};

const table = new Image ();
table.src = "assets/table.png";

table.onload = function () {
    ctx.drawImage(table, 0, 0, 640, 360);
};
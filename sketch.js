const DESIGN_WIDTH = 600;
const DESIGN_HEIGHT = 400;
const TREE_LEFT = 210;
const TREE_RIGHT = 415;
const paintMarks = [];
let sceneScale = 1;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop();
  renderScene();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  renderScene();
}

function renderScene() {
  sceneScale = max(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);
  sceneScale = min(sceneScale, (width * 0.9) / (TREE_RIGHT - TREE_LEFT));
  const offsetX = width / 2 - ((TREE_LEFT + TREE_RIGHT) / 2) * sceneScale;
  const offsetY = (height - DESIGN_HEIGHT * sceneScale) / 2;

  background(184, 39, 21);
  push();
  translate(offsetX, offsetY);
  scale(sceneScale);
  fill("yellow");
  rect(300, 50, 10);
  fill("yellow");
  rect(270, 215, 10);
  fill("yellow");
  rect(350, 165, 10);
  fill(0, 170, 74);
  rect(300, 60, 15);
  fill(0, 170, 74);
  rect(290, 60, 15);
  fill(0, 170, 74);
  rect(300, 70, 20);
  fill(0, 170, 74);
  rect(290, 70, 15);
  fill(0, 170, 74);
  rect(280, 90, 35);
  fill(0, 170, 74);
  rect(260, 105, 45);
  fill(0, 170, 74);
  rect(270, 120, 50);
  fill(0, 170, 74);
  rect(290, 125, 55);
  fill(0, 170, 74);
  rect(300, 145, 45);
  fill(0, 170, 74);
  rect(340, 175, 45);
  fill(0, 170, 74);
  rect(320, 195, 35);
  fill(0, 170, 74);
  rect(310, 205, 30);
  fill(0, 170, 74);
  rect(300, 215, 35);
  fill(0, 170, 74);
  rect(280, 215, 45);
  fill(0, 170, 74);
  rect(260, 225, 55);
  fill(0, 170, 74);
  rect(240, 250, 35);
  fill(0, 170, 74);
  rect(290, 250, 35);
  fill(0, 170, 74);
  rect(220, 250, 35);
  fill(0, 170, 74);
  rect(310, 270, 30);
  fill(0, 170, 74);
  rect(330, 265, 20);
  fill(0, 170, 74);
  rect(340, 255, 30);
  fill(0, 170, 74);
  rect(370, 275, 25);
  fill(0, 170, 74);
  rect(390, 265, 15);
  fill(0, 170, 74);
  rect(400, 255, 15);
  fill(0, 170, 74);
  rect(210, 275, 25);
  fill(0, 170, 74);
  rect(330, 110, 35);
  fill(37, 23, 8);
  rect(290, 300, 55);
  fill(0, 170, 74);
  rect(300, 80, 30);
  fill(255, 232, 170);
  rect(-100, 350, 800, 200);
  pop();

  for (const mark of paintMarks) {
    fill(mark.color);
    circle(mark.x * width, mark.y * height, 10 * sceneScale);
  }
}

function mousePressed() {
  paintMarks.push({
    x: mouseX / width,
    y: mouseY / height,
    color: color(random(255), random(255), random(255)),
  });
  renderScene();
}

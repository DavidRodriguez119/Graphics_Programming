// Code from a modified Daniel Shiffman example
// https://thecodingtrain.com/

var angle = 0;
var seed;
let originalColor;
let finalColor;

function setup() {
  createCanvas(400, 400);
  seed = random(1000);
  originalColor = color(62, 39, 35);
  finalColor = color(188, 138, 95);
}
////////////////////////////////////////////////
function draw() {
  background(225);
  angleMode(DEGREES);
  randomSeed(seed);
  angle = random(20, 35);
  stroke(255);
  translate(200, height);
  branch(100, 12);
}
/////////////////////////////////////////////////
function branch(len, thickness) {
  let presentColor = lerpColor(originalColor, finalColor, map(len, 100, 1, 0, 0.8))
  stroke(presentColor);
  strokeWeight(thickness);
  line(0, 0, 0, -len);
  translate(0, -len);
  const noiseValue = noise(frameCount * 0.006 + len * 0.05);
  const wind = map(noiseValue, 0, 1, -2, 5);
  if (len > 4) {
    push();
    rotate(angle + wind);
    branch(len * random(0.5, 0.8), thickness*0.8);
    pop();
    push();
    rotate(-angle + wind);
    branch(len * 0.67, thickness*0.72);
    pop();
  } else {
    fill(168, 32, 36, random(55, 100));
    noStroke();
    ellipse(0, 0, random(5, 12), random(7, 20))
  }
}

var font;
function preload() {
  font = loadFont('assets/Calistoga-Regular.ttf');
}

var points;

function setup() {
  createCanvas(900, 400);
  fill(255, 104, 204, 150);
  noStroke();

  points = font.textToPoints('c o d e', 50, 300, 300, {
    sampleFactor: .3,
    simplifyThreshold: 0
  });
}

function draw() {
    background(0);

    // *** your code here ****
    for(let i = 0; i < points.length; i++){
      const newRange = map(mouseX, 0, width, 0, 100);
      ellipse(points[i].x + random(-newRange, newRange), points[i].y + random(-newRange, newRange), 10, 10);
      //ellipse(points[i].x + random(-mouseX, mouseX), points[i].y + random(-mouseX, mouseX), 10, 10);
    };

    noLoop();
}

function mouseMoved(){
    loop();
}

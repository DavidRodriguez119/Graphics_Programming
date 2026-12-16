var points;
var font;
function preload() {
  font = loadFont('assets/Calistoga-Regular.ttf');
}

//////////////////////////////////////////////////////////////////////
function setup() {
  createCanvas(900, 400);
  noStroke();
  background(0);

  points = font.textToPoints('c o d e', 50, 300, 300, {
    sampleFactor: .3,
    simplifyThreshold: 0
  });
}

//////////////////////////////////////////////////////////////////////
function draw() {
    fill(0, 5);
    rect(0,0,width,height);

    // **** Your code here ****
    fill(255, 104, 204, 150);

    const amt = map(mouseX, 0, width, 0, 80);
    
    for(let i = 0; i < points.length; i++){
      const nX = noise((frameCount + points[i].x + points[i].y) * 0.01);
      const nY = noise((frameCount + points[i].y + points[i].x) * 0.01 + 1000);
      const newX = map(nX, 0, 1, -amt, amt);
      const newY = map(nY, 0, 1, -amt, amt);
      ellipse(points[i].x + newX, points[i].y + newY, 10, 10);
      //ellipse(points[i].x + random(-mouseX, mouseX), points[i].y + random(-mouseX, mouseX), 10, 10);
    };
}

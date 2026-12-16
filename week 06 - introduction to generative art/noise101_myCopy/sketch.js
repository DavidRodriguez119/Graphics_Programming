let time = 0;
function setup() {
    createCanvas(900, 600);
    background(0);
    rectMode(CENTER);
}

function draw() {
    background(0);

    var nX = noise(time);
    var locX = map(nX, 0, 1, 0, width);

    var nY = noise(time);
    var locY = map(nY, 0, 1, 0, height);

    translate(locX, height / 2);

    fill(255);
    rect(0, 0, 50, 50);

    time += 0.01;
}

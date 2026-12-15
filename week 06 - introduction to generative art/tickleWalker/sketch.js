let x;
let y;

function setup() {
    createCanvas(900, 600);
    x = width / 2;
    y = height / 2;
}

function draw() {
    background(0);
    fill(255);
    const newCoordinates = tickleWalker(x, y);
    x = newCoordinates.x;
    y = newCoordinates.y;
    ellipse(x, y, 50, 50);
}

function tickleWalker(x, y) {
    if(x - mouseX > 0 && x - mouseX < 20){
        x += random(0, 10);
    } else if (x - mouseX < 0 && x - mouseX > -20){
        x += random(-10, 0);
    };

    if(y - mouseY > 0 && y - mouseY < 20){
        y += random(0, 10);
    } else if (y - mouseY < 0 && y - mouseY > -20){
        y += random(-10, 0);
    }

    return { x: x, y: y };
};


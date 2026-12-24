let startSize;

function setup() {
    createCanvas(900, 750);
    background(255);

    fill(0);

    rectMode(CENTER);
    startSize = pow(3, 6) //3*3*3*3*3*3
}

function draw() {
    translate(width/2, height/2);
    mySquare(startSize)
}

function mySquare(side){
    side = side/3;

    if(side >= 1){
        rect(0, 0, side, side)

        push()
        translate(-side, 0);
        mySquare(side)
        pop()

        push()
        translate(-side, -side);
        mySquare(side)
        pop()

        push()
        translate(0, -side);
        mySquare(side)
        pop()

        push()
        translate(0, side);
        mySquare(side)
        pop()

        push()
        translate(side, side);
        mySquare(side)
        pop()

        push()
        translate(side, 0);
        mySquare(side)
        pop()

        push()
        translate(-side, side);
        mySquare(side)
        pop()

        push()
        translate(side, -side);
        mySquare(side)
        pop()
    };
};

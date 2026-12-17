function setup() {
    createCanvas(900, 600);
    background(0);
    angleMode(DEGREES);
}

//OPTION #1

// function draw() {
//     background(0);

//     translate(width/2, height/2);

//     const radius = 200;

//     for(let theta = 0; theta < 360; theta += 10){
//         const x = radius * cos(theta);
//         const y = radius * sin(theta);
//         fill(random(255), random(255), random(255));
//         ellipse(x, y, 10, 10);
//     };
// }

// OPTION #2

function draw() {

    translate(width/2, height/2);
    
    noStroke();

    const radius = frameCount / 10;
    const theta = frameCount;

    const x = radius * cos(theta);
    const y = radius * sin(theta);

    fill(255);
    ellipse(x, y, 10, 10)
};
// module aliases
var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    World = Matter.World,
    Bodies = Matter.Bodies;

var engine;
var box1;
var ground;

function setup() {
    createCanvas(1400, 700);
    engine = Engine.create();

}
 
function draw() {
    background(0);
    Engine.update(engine);

}

function drawVertices(vertices){
    beginShape();
    for(let i = 0; i < vertices.length; i++){
        vertex(vertices[i].x, vertices[i].y);
    };
    endShape(CLOSE);
};

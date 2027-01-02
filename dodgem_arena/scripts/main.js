// module aliases
var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    World = Matter.World,
    Bodies = Matter.Bodies;

var engine;
var arena;

function setup() {
    createCanvas(1400, 700);
    engine = Engine.create();
    arena = new Arena(engine.world, 0, 0)
}
 
function draw() {
    background(0);
    Engine.update(engine);

    arena.drawBoundaries();
}

function drawVertices(vertices){
    beginShape();
    for(let i = 0; i < vertices.length; i++){
        vertex(vertices[i].x, vertices[i].y);
    };
    endShape(CLOSE);
};

// module aliases
var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    World = Matter.World,
    Bodies = Matter.Bodies;

var engine;
var box1;
var ground;
var ground2;

function setup() {
    createCanvas(900, 600);
    engine = Engine.create();

    box1 = Bodies.rectangle(200, 100, 80, 80, { restitution: 0.8, friction: 0.5 });
    ground = Bodies.rectangle(150, 200, 300, 20, {isStatic: true, angle: Math.PI * 0.06});
    ground2 = Bodies.rectangle(450, 500, 900, 20, {isStatic: true, angle: Math.PI * -0.06});
    World.add(engine.world, [box1, ground, ground2]);
}

function draw() {
    background(0);
    Engine.update(engine);

    fill(255);
    drawVertices(box1.vertices);

    fill(127);
    drawVertices(ground.vertices);
    drawVertices(ground2.vertices);
}

function drawVertices(vertices){
    beginShape();
    for(let i = 0; i < vertices.length; i++){
        vertex(vertices[i].x, vertices[i].y);
    };
    endShape(CLOSE);
};

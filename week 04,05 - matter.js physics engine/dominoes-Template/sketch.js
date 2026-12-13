     // Example is based on examples from:
// http://brm.io/matter-js/
// https://github.com/shiffman/p5-matter
// https://github.com/b-g/p5-matter-examples

// module aliases
var Engine = Matter.Engine;
var Render = Matter.Render;
var World = Matter.World;
var Bodies = Matter.Bodies;
var Composites = Matter.Composites;

var engine;
var ball;
var ground;
var stack;
let dominoes;

function setup() {
  createCanvas(1200, 600);

  // create an engine
  engine = Engine.create();

  ball = Bodies.circle(30, 0, 20, {restitution:1, friction: 0, density: 0.003});

  var options = {isStatic: true, angle: Math.PI * 0};
  ground = Bodies.rectangle(width/2, 500, width, 10, options);
  smallGround = Bodies.rectangle(50, 470, 100, 10, {isStatic: true, angle: Math.PI * 0.2});

  // add all of the bodies to the world
  World.add(engine.world, [ground, ball, smallGround]);

  setupDominoes();
}
/////////////////////////////////////////////////////////
function draw() {
  background(0);
  Engine.update(engine);

  fill(255);
  drawVertices(ball.vertices);

  drawDominoes();

  fill(128);
  drawVertices(ground.vertices);
  drawVertices(smallGround.vertices);
}
/////////////////////////////////////////////////////////
function setupDominoes(){
  dominoes = Composites.stack(150, 300, 30, 1, 15, 0, function(x, y) {
    return Bodies.rectangle(x, y, 10, 200, {
      friction: 0.6,
      restitution: 0.1
    });
  });

  World.add(engine.world, dominoes);
}
/////////////////////////////////////////////////////////
function drawDominoes(){
  // your code here
  fill(255);
  for (let i = 0; i < dominoes.bodies.length; i++) {
    drawVertices(dominoes.bodies[i].vertices);
  }
}
/////////////////////////////////////////////////////////
// ********* HELPER FUNCTIONS **********
/////////////////////////////////////////////////////////
function drawVertices(vertices) {
  beginShape();
  for (var i = 0; i < vertices.length; i++) {
    vertex(vertices[i].x, vertices[i].y);
  }
  endShape(CLOSE);
}

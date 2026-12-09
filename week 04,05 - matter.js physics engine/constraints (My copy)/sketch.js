//////////////////////////////////////////////////
// COURSERA GRAPHICS PROGRAMMING
//////////////////////////////////////////////////
// Example is based on examples from:
// http://brm.io/matter-js/
// https://github.com/shiffman/p5-matter
// https://github.com/b-g/p5-matter-examples

// module aliases
var Engine = Matter.Engine;
var Render = Matter.Render;
var World = Matter.World;
var Bodies = Matter.Bodies;
var Constraint = Matter.Constraint;

var engine;
var box;
var ground;
var constraint1;
var poly1A;
var poly1B;


////////////////////////////////////////////////////////////////
function setup() {
  createCanvas(900, 600);

  // create an engine
  engine = Engine.create();

  // ground
  ground = Bodies.rectangle(width/2, height-10, 900, 10, {isStatic: true});

  //polygons
  poly1A = Bodies.polygon(700, 100, 6, 20);
  poly1B = Bodies.polygon(710, 250, 1, 35);

  constraint1 = Constraint.create({
    bodyA: poly1A,
    pointA: { x: 0, y: 0 },
    bodyB: poly1B,
    pointB: { x: -10, y: -10 },
    stiffness: 0.01
  });

  World.add(engine.world, [ground, poly1A, poly1B, constraint1]);
}
/////////////////////////////////////////////////////////////
function draw() {
  background(0);
  Engine.update(engine);

  fill(255);
  drawVertices(poly1A.vertices);
  drawVertices(poly1B.vertices);

  stroke(128);
  strokeWeight(3);
  drawConstraint(constraint1);

  fill(128);
  drawVertices(ground.vertices);
}
/////////////////////////////////////////////////////////////////
// ********** HELPER FUNCTIONS *************
function drawConstraint(constraint) {
  var offsetA = constraint.pointA;
  var posA = {x:0, y:0};
  if (constraint.bodyA) {
    posA = constraint.bodyA.position;
  }
  var offsetB = constraint.pointB;
  var posB = {x:0, y:0};
  if (constraint.bodyB) {
    posB = constraint.bodyB.position;
  }
  line(
    posA.x + offsetA.x,
    posA.y + offsetA.y,
    posB.x + offsetB.x,
    posB.y + offsetB.y
  );
}
////////////////////////////////////////////////////////////////////
function drawVertices(vertices) {
  beginShape();
  for (var i = 0; i < vertices.length; i++) {
    vertex(vertices[i].x, vertices[i].y);
  }
  endShape(CLOSE);
}

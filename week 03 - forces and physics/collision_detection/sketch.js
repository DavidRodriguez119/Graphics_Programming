//////////////////////////////////
// COURSERA GRAPHICS PROGRAMMING
//////////////////////////////////
// Adapted from https://github.com/nature-of-code/
// released under MIT license

var balls;
////////////////////////////////////////////////////
function setup() {
  createCanvas(900, 600);
  balls = [];
}
////////////////////////////////////////////////////
function draw() {
  background(0);

  var gravity = createVector(0, 0.1);
  
  var square = new Square(300, 300, 100);
  square.run();
  
  for (let i = balls.length - 1; i >= 0; i--) {
    var friction = balls[i].velocity.copy();
    friction.mult(-1);
    friction.normalize();
    friction.mult(0.01);
    
    balls[i].applyForce(friction);
    balls[i].applyForce(gravity);
    balls[i].run();

    //collision detection with square
    if(balls[i].location.x + balls[i].size/2 > square.location.x &&
       balls[i].location.x - balls[i].size/2 < square.location.x + square.size &&
       balls[i].location.y + balls[i].size/2 > square.location.y &&
       balls[i].location.y - balls[i].size/2 < square.location.y + square.size) {
      // Handle collision (e.g., bounce off the square)
      balls[i].color = color(255, 0, 0); // Change color on collision
    }

    if (balls[i].age <= 0) {
      balls.splice(i, 1);
    }
  }
}

function mouseDragged() {
  balls.push(new Ball(mouseX, mouseY));
}

//////////////////////////////////////////////////////
class Ball {

  constructor(locationX, locationY) {
    this.velocity = createVector(random(-3, 3), random(-3, 3));
    this.location = createVector(locationX, locationY);
    this.acceleration = createVector(0, 0);
    this.size = random(10, 40);
    this.age = 255;
    this.color = color(random(255), random(255), random(255));
  }

  run() {
    this.draw();
    this.move();
    this.bounce();
    this.age -= 1; 
  }

  draw() {
    noStroke();
    fill(red(this.color), green(this.color), blue(this.color), this.age);
    ellipse(this.location.x, this.location.y, this.size, this.size);
  }

  move() {
    this.velocity.add(this.acceleration);
    this.location.add(this.velocity);
    this.acceleration.mult(0);
  }

  bounce() {
    if (this.location.x > width - this.size / 2) {
      this.location.x = width - this.size / 2;
      this.velocity.x *= -1;
    } else if (this.location.x < this.size / 2) {
      this.velocity.x *= -1;
      this.location.x = this.size / 2;
    }
    if (this.location.y > height - this.size / 2) {
      this.velocity.y *= -1;
      this.location.y = height - this.size / 2;
    } else if (this.location.y < this.size / 2) {
      this.velocity.y *= -1;
      this.location.y = this.size / 2;
    }
  }

  applyForce(force) {
    this.acceleration.add(force);
  }
}

class Square {

  constructor (locationX, locationY, size){
    this.location = createVector(locationX, locationY);
    this.size = size;
  }

  run() {
    this.draw();
  }

  draw(){
    noStroke();
    fill(255, 0, 0, 100);
    rect(this.location.x, this.location.y, this.size, this.size);
  }
    
};
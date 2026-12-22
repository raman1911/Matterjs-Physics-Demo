const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;

var engine, world;
var blocks = [];
var balls = [];

function setup() {
  createCanvas(800, 400);
  engine = Engine.create();
  world = engine.world;

  addBlock(400, 390, 800, 20, "brown");      
  addBlock(280, 320, 100, 120, "red");        
  addBlock(420, 320, 100, 120, "green");      
  addBlock(590, 320, 100, 20, "yellow", -30); 
  addBlock(-10, 200, 20, 2000, "brown");
  addBlock(810, 200, 20, 2000, "brown");

  addBall(620, 100);
}

function draw() {
  background("lightgreen");
  Engine.update(engine);

  for (const block of blocks) drawShape(block);
  for (const ball of balls) drawShape(ball);

  fill("black");
  textSize(16);
  text("Click to drop a ball. Press R to restart.", 20, 30);
}

// make a block that does not move
function addBlock(x, y, w, h, colour, degrees = 0) {
  const body = Bodies.rectangle(x, y, w, h, {
    isStatic: true,
    angle: radians(degrees)
  });
  body.colour = colour;
  blocks.push(body);
  World.add(world, body);
}

// make a bouncing ball
function addBall(x, y) {
  const body = Bodies.circle(x, y, 20, { restitution: 0.8 });
  body.colour = "red";
  balls.push(body);
  World.add(world, body);
}

// draw a body exactly where the physics engine says it is
function drawShape(body) {
  fill(body.colour);
  beginShape();
  for (const v of body.vertices) vertex(v.x, v.y);
  endShape(CLOSE);
}

function mousePressed() {
  addBall(mouseX, mouseY);
}

function keyPressed() {
  if (key === "r" || key === "R") {
    for (const ball of balls) World.remove(world, ball);
    balls = [];
    addBall(620, 100);
  }
}

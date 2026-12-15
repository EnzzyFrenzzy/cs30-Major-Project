// Project Title
// Your Name
// Date
//
// References
// - https://p5js.org/examples/
// - https://github.com/schellenberg/cs30-class-demos/blob/main/16-platformer-file-io/sketch.js
// - https://brm.io/matter-js/demo/#manipulation
//
// Modules used:
// - https://github.com/bmoren/p5.collide2D
// - https://brm.io/matter-js/docs/
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let physicsEngine = Matter.Engine.create();
let physicsRunner = Matter.Runner.create();
let physicsRenderer;

physicsRunner.delta = 1/60;
let composites = [];

let playerBody;
let interactableBox;

function setup() {
  createCanvas(0, 0);
  
  setupPhysicsEngine();
  setupComposites();
  beginPhysicsRunning();
}
function setupPhysicsEngine() {
  physicsEngine.gravity.scale = 0; // allows for a top down 2d characte esc.

  physicsRenderer = Matter.Render.create({
    element: document.body,
    engine: physicsEngine,

    options: {
      width: windowWidth,
      height: windowHeight,
    }});
}
function setupComposites() {
  let newPlayer = Matter.Bodies.circle(450, 50, 25, [], 5);
  let boxA = Matter.Bodies.rectangle(400, 200, 80, 80);

  const WALL_SIZE = 50;
  let topWall = Matter.Bodies.rectangle(windowWidth/2, 0, windowWidth, WALL_SIZE, { isStatic: true });
  let bottomWall = Matter.Bodies.rectangle(windowWidth/2, windowHeight, windowWidth, WALL_SIZE, { isStatic: true });
  let leftWall = Matter.Bodies.rectangle(0, windowHeight / 2, WALL_SIZE, windowHeight, { isStatic: true });
  let rightWall = Matter.Bodies.rectangle(windowWidth, windowHeight / 2, WALL_SIZE, windowHeight, { isStatic: true });

  interactableBox = boxA;
  playerBody = newPlayer;
  composites.push(playerBody, boxA, topWall, bottomWall, leftWall, rightWall);

  Matter.Composite.add(physicsEngine.world, composites);
}
function beginPhysicsRunning() {
  Matter.Runner.run(physicsRunner, physicsEngine);
  Matter.Render.run(physicsRenderer);
}

function draw() {
  RenderTransformation();
  moveCircleAViaKeyboard();
}

function moveCircleAViaKeyboard() {
  playerBody.frictionAir = 0.33; // smoother character movement.
  let forceX = 0;
  let forceY = 0;

  let speed = 40;
  if ((keyIsDown('w') || keyIsDown('s')) && (keyIsDown('a') || keyIsDown('d'))) {
    speed /= sqrt(2);
  }
  if (keyIsDown("w")) {
    forceY = -speed;
  }
  else if (keyIsDown("s")) {
    forceY = speed;
  }
  if (keyIsDown("a")) {
    forceX = -speed;
  }
  else if (keyIsDown("d")) {
    forceX = speed;
  }

  let appliedForce = Matter.Vector.create(forceX, forceY);
  let bodyOrigin = playerBody.position;
  // let angle = atan2(mouseY - bodyOrigin.y, mouseX - bodyOrigin.x);

  Matter.Body.applyForce(playerBody, playerBody.position, appliedForce);
  // Matter.Body.setAngle(playerBody, angle); 
}

function RenderTransformation() {
  if (playerBody) {
    let padding = Matter.Vector.create(512, 512);
    Matter.Render.lookAt(physicsRenderer, playerBody, padding);
  }
}















////////////////////////////////////////// OLD
// let playerCharacter;

// class Character {
//   #position;

//   constructor(spawnX, spawnY) {
//     this.#position = createVector(spawnX, spawnY);
//   }

//   move(directionX, directionY, speed) {
//     let characterCanMove = ((directionX !== 0 || directionY !== 0) && speed !== 0);
//     if (characterCanMove) {
//       let movementX = (directionX * Math.abs(speed));
//       let movementY = (directionY * Math.abs(speed));
//       let additionalX = movementX;
//       let additionalY = movementY;

//       let posX = this.#position.x
//       let posY = this.#position.y

//       let hitOnX = collidePointCircle((posX + movementX), posY, posX, posY, 30);
//       if (hitOnX) {
//         additionalX = 0;
//       }

//       // TESTING STUFF HERE! -------------------------
//       // let hitX = collidePointCircle(mouseX, mouseY, (this.#position.x + additionalX), this.#position.y, 30);
//       // let hitY = collidePointCircle(mouseX, mouseY, this.#position.x, (this.#position.y + additionalY), 30);
//       // let currentPosition = this.#position.copy();
//       // let newPosition;

//       // if (hitX) {
//       //   newPosition = currentPosition.add(0, additionalY);
//       // }
//       // if (hitY) {
//       //   newPosition = currentPosition.add(additionalX, 0);
//       // }
//       // ----------------------------------------------

//       // we seem to move faster when going in a diagonal...
//       this.#position.add(additionalX, additionalY);
//     }
//   }

//   display() {
//     circle(this.#position.x, this.#position.y, 30);
//   }
// }

// async function setup() {
//   createCanvas(windowWidth, windowHeight);

//   playerCharacter = new Character(50, 50);
// }

// function displayAllCharacter() {
//   playerCharacter.display();
// }
// function playerMovesCharacter() {
//   let newDirX = 0;
//   let newDirY = 0;

//   // it seems that when the player has the w and s pressed, then they cant
//   // go sideways. But if they have both a and d pressed, they can still go
//   // up and down?
//   if (keyIsDown("w")) {
//     newDirY--;
//   }
//   if (keyIsDown("s")) {
//     newDirY++;
//   }
//   if (keyIsDown("a")) {
//     newDirX--;
//   }
//   if (keyIsDown("d")) {
//     newDirX++;
//   }

//   playerCharacter.move(newDirX, newDirY, 2);
// }

// function draw() {
//   background(220);
//   rect(300, 300, 400, 200);

//   displayAllCharacter();
//   playerMovesCharacter();

// }
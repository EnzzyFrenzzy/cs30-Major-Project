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

let physicsEngine;
let physicsRunner;
let physicsRenderer;

let player;

class Character {
  // #position;
  #collider;

  #movementInfo = {
    movementFriction: 0.25,
    movementSpeed: 0.025,
  };


  #setupCharacterCollider(collider) {
    collider.frictionAir = this.#movementInfo.movementFriction;

    this.#collider = collider;
  }
  #placeCharacterAtSpawnCoords(spawnX, spawnY) {
    let spawnPosition = Matter.Vector.create(spawnX, spawnY);
    let collider = this.#collider;

    Matter.Body.setPosition(collider, spawnPosition);
    // this.#position = {x: spawnX, y: spawnY};
  }

  constructor(spawnX, spawnY, collider) {
    this.#setupCharacterCollider(collider)
    this.#placeCharacterAtSpawnCoords(spawnX, spawnY);

    return this;
  }

  getCollider() {
    return this.#collider;
  }

  move(x = 0, y = 0) {
    let speed = this.#movementInfo.movementSpeed;
    let forceX = 0;
    let forceY = 0;



    // if ((keyIsDown('w') || keyIsDown('s')) && (keyIsDown('a') || keyIsDown('d'))) {
    //   speed /= sqrt(2);
    // }
    // if (keyIsDown("w")) {
    //   forceY = -speed;
    // }
    // else if (keyIsDown("s")) {
    //   forceY = speed;
    // }
    // if (keyIsDown("a")) {
    //   forceX = -speed;
    // }
    // else if (keyIsDown("d")) {
    //   forceX = speed;
    // }

    let force = Matter.Vector.create(forceX, forceY);
    let position = this.getCollider().position; // may change
    let body = this.getCollider();

    Matter.Body.applyForce(body, position, force);
  }
}

function setupPhysicsEngine() {
  physicsEngine = Matter.Engine.create();

  // Its a top down 2D game, there shouldn't be gravity that drags down everything 
  // towards the bottom of the screen/below it.
  physicsEngine.gravity.scale = 0;
}
function setupPhysicsRunner() {
  physicsRunner = Matter.Runner.create();
}
function setupPhysicsRenderer() {
  physicsRenderer = Matter.Render.create({
    element: document.body,
    engine: physicsEngine,

    options: {
      width: windowWidth,
      height: windowHeight,
    }});
}
function beginPhysicsComputation() {
  Matter.Runner.run(physicsRunner, physicsEngine);
  Matter.Render.run(physicsRenderer);
}

function createPlayer() {
  let spawnX = (windowWidth / 2);
  let spawnY = (windowHeight / 2);
  let collider = Matter.Bodies.circle(450, 50, 25, [], 5);

  player = new Character(spawnX, spawnY, collider);
  Matter.Composite.add(physicsEngine.world, player.getCollider());
}

function setup() {
  createCanvas(0, 0);

  setupPhysicsEngine();
  setupPhysicsRunner();
  setupPhysicsRenderer();
  beginPhysicsComputation();

  createPlayer();
}

//////////////////////////////////////////////////////

function updatePlayerCamera() {
  if (player) {
    let padding = Matter.Vector.create(111, 111);
    Matter.Render.lookAt(physicsRenderer, player.getCollider(), padding);
  }
}
function updatePlayerMovement() {
  player.move();
}
function draw() {
  // updatePlayerCamera();
  updatePlayerMovement();
}















//////////////////////////////////////////////////////////////////////////////

// let physicsEngine = Matter.Engine.create();
// let physicsRunner = Matter.Runner.create();
// let physicsRenderer;

// physicsRunner.delta = 1/60;
// let composites = [];

// let playerBody;
// let interactableBox;

// function setup() {
//   createCanvas(0, 0);
  
//   setupPhysicsEngine();
//   setupComposites();
//   beginPhysicsRunning();
// }
// function setupPhysicsEngine() {
//   physicsEngine.gravity.scale = 0; // allows for a top down 2d characte esc.

//   physicsRenderer = Matter.Render.create({
//     element: document.body,
//     engine: physicsEngine,

//     options: {
//       width: windowWidth,
//       height: windowHeight,
//     }});
// }
// function setupComposites() {
//   let newPlayer = Matter.Bodies.circle(450, 50, 25, [], 5);
//   let boxA = Matter.Bodies.rectangle(400, 200, 80, 80);

//   const WALL_SIZE = 50;
//   let topWall = Matter.Bodies.rectangle(windowWidth/2, 0, windowWidth, WALL_SIZE, { isStatic: true });
//   let bottomWall = Matter.Bodies.rectangle(windowWidth/2, windowHeight, windowWidth, WALL_SIZE, { isStatic: true });
//   let leftWall = Matter.Bodies.rectangle(0, windowHeight / 2, WALL_SIZE, windowHeight, { isStatic: true });
//   let rightWall = Matter.Bodies.rectangle(windowWidth, windowHeight / 2, WALL_SIZE, windowHeight, { isStatic: true });

//   interactableBox = boxA;
//   playerBody = newPlayer;
//   composites.push(playerBody, boxA, topWall, bottomWall, leftWall, rightWall);

//   Matter.Composite.add(physicsEngine.world, composites);
// }
// function beginPhysicsRunning() {
//   Matter.Runner.run(physicsRunner, physicsEngine);
//   Matter.Render.run(physicsRenderer);
// }

// function draw() {
//   RenderTransformation();
//   moveCircleAViaKeyboard();
// }

// function moveCircleAViaKeyboard() {
//   playerBody.frictionAir = 0.33; // smoother character movement.
//   let forceX = 0;
//   let forceY = 0;

//   let speed = 40;
//   if ((keyIsDown('w') || keyIsDown('s')) && (keyIsDown('a') || keyIsDown('d'))) {
//     speed /= sqrt(2);
//   }
//   if (keyIsDown("w")) {
//     forceY = -speed;
//   }
//   else if (keyIsDown("s")) {
//     forceY = speed;
//   }
//   if (keyIsDown("a")) {
//     forceX = -speed;
//   }
//   else if (keyIsDown("d")) {
//     forceX = speed;
//   }

//   let appliedForce = Matter.Vector.create(forceX, forceY);
//   // let bodyOrigin = playerBody.position;
//   // let angle = atan2(mouseY - bodyOrigin.y, mouseX - bodyOrigin.x);

//   Matter.Body.applyForce(playerBody, playerBody.position, appliedForce);
//   // Matter.Body.setAngle(playerBody, angle); 
// }

// function RenderTransformation() {
//   if (playerBody) {
//     let padding = Matter.Vector.create(512, 512);
//     Matter.Render.lookAt(physicsRenderer, playerBody, padding);
//   }
// }


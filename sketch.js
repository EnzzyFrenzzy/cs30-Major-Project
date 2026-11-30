// Project Title
// Your Name
// Date
//
// Modules used:
// - https://github.com/bmoren/p5.collide2D
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// The playing area should be on its own axis, one that all
// characters on it will be able to interact with. (there can
// also be invisible boundaries in case anyone leaves it?)

// The actual player will have a different view, which their
// camera position will change depending on the level.

// In simple terms, the position of the level, and the characters in it
// cannot be changed. the only thing the player can actually "change" is
// their camera position, of which is originated from the players character

class Player {
  
}

class Character {
  #collisionCircle;
  #position;
  #rotation;

  constructor(spawnX, spawnY, rotationAngle, collisionSize) {
    this.#position = createVector(spawnX, spawnY);
    this.#rotation = 0;

    this.#collisionCircle = {
      diameter: collisionSize,
      position: this.#position,
    };
  }

  move(directionX, directionY, speed) {
    
  }
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  circle(mouseX, mouseY, 25);
}

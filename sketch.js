// Project Title
// Your Name
// Date
//
// References
// - https://p5js.org/examples/
// - https://github.com/schellenberg/cs30-class-demos/blob/main/16-platformer-file-io/sketch.js
//
// Modules used:
// - https://github.com/bmoren/p5.collide2D
// - https://brm.io/matter-js/docs/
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

let playerCharacter;

class Character {
  #position;

  constructor(spawnX, spawnY) {
    this.#position = createVector(spawnX, spawnY);
  }

  move(directionX, directionY, speed) {
    let characterCanMove = ((directionX !== 0 || directionY !== 0) && speed !== 0);
    if (characterCanMove) {
      let movementX = (directionX * Math.abs(speed));
      let movementY = (directionY * Math.abs(speed));
      let additionalX = movementX;
      let additionalY = movementY;

      let posX = this.#position.x
      let posY = this.#position.y

      let hitOnX = collidePointCircle((posX + movementX), posY, posX, posY, 30);
      if (hitOnX) {
        additionalX = 0;
      }

      // TESTING STUFF HERE! -------------------------
      // let hitX = collidePointCircle(mouseX, mouseY, (this.#position.x + additionalX), this.#position.y, 30);
      // let hitY = collidePointCircle(mouseX, mouseY, this.#position.x, (this.#position.y + additionalY), 30);
      // let currentPosition = this.#position.copy();
      // let newPosition;

      // if (hitX) {
      //   newPosition = currentPosition.add(0, additionalY);
      // }
      // if (hitY) {
      //   newPosition = currentPosition.add(additionalX, 0);
      // }
      // ----------------------------------------------

      // we seem to move faster when going in a diagonal...
      this.#position.add(additionalX, additionalY);
    }
  }

  display() {
    circle(this.#position.x, this.#position.y, 30);
  }
}

async function setup() {
  createCanvas(windowWidth, windowHeight);

  playerCharacter = new Character(50, 50);
}

function displayAllCharacter() {
  playerCharacter.display();
}
function playerMovesCharacter() {
  let newDirX = 0;
  let newDirY = 0;

  // it seems that when the player has the w and s pressed, then they cant
  // go sideways. But if they have both a and d pressed, they can still go
  // up and down?
  if (keyIsDown("w")) {
    newDirY--;
  }
  if (keyIsDown("s")) {
    newDirY++;
  }
  if (keyIsDown("a")) {
    newDirX--;
  }
  if (keyIsDown("d")) {
    newDirX++;
  }

  playerCharacter.move(newDirX, newDirY, 2);
}

function draw() {
  background(220);
  rect(300, 300, 400, 200);

  displayAllCharacter();
  playerMovesCharacter();

}
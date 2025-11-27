class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 3;
    this.width = 65;
    this.height = 145;
    this.canMove = false;
    this.animate = 0;
    this.direction = 1;
    this.handWashed = false;
    this.collisionArea = {
      x: this.x - 7,
      y: this.y + 24,
      size: this.width - 50,
    };
    this.detectArea = {
      x: this.x - 7,
      y: this.y + 24,
      size: 100,
    };
    this.detectedDropzone = null;
    this.detectedFood = null;
    this.attachedFood = null;
    this.instructionDelay = 100;
    this.currentInstruction = "";
  }

  draw() {
    fill(0, 255, 0);
    imageMode(CENTER);
    if (this.animate >= 0 && this.animate < 20) {
      image(playerImg, this.x - 10, this.y - 27, this.width, this.height);
    } else {
      image(playerImg, this.x - 10, this.y - 25.5, this.width, this.height - 3);
    }

    if (this.animate == 50) {
      this.animate = 0;
    } else {
      this.animate++;
    }

    if (this.detectedFood && !this.attachedFood) {
      drawHelpText(
        this.detectedFood.x,
        this.detectedFood.y,
        this.detectedFood.name
      );

      if (this.detectedFood.name == "Waste Food") {
        drawTaskText("Throw the trash into the trash can.");
      }
      if (this.detectedFood.name == "Ready to serve") {
        drawTaskText(this.detectedFood.readyFoodMessage);
      }
      if (this.detectedFood.name == "Fruit") {
        drawTaskText(this.detectedFood.message);
      }
    }

    if (this.attachedFood) {
      this.attachedFood.x = this.x - 15;
      this.attachedFood.y = this.y - 5;
      this.attachedFood.draw();
      // text(this.detectedFood.name, this.x, this.y - 30);
      if (
        this.attachedFood.name == "Waste Food" &&
        (!this.detectedDropzone || this.detectedDropzone.type !== "Waste Food")
      ) {
        drawTaskText("Throw the trash into the trash can.");
        drawHelpText(250, 130, "Trash Can");
      }
      if (
        this.attachedFood.name == "Ready to serve" &&
        (!this.detectedDropzone ||
          this.detectedDropzone.type !== "Ready to serve")
      ) {
        drawTaskText("Move the food to the table");
        drawHelpText(width / 2 + 20, height / 2 + 40, "Table");
      }
      if (
        this.attachedFood.name == "Fruit" &&
        (!this.detectedDropzone || this.detectedDropzone.type !== "Fruit")
      ) {
        drawTaskText("Place fruit into the sink");
        drawHelpText(415, 140, "Sink ");
      }
    }

    if (this.detectedDropzone) {
      if (this.detectedDropzone.type == "Besin" && !putOn) {
        drawTaskText("Press space key to wash your hands.");
      } else if (this.attachedFood) {
        if (
          this.attachedFood.name == "Waste Food" &&
          this.detectedDropzone.type == "Waste Food"
        ) {
          drawTaskText("Press the space key to drop trash into the trash can.");
        }
        if (
          this.attachedFood.name == "Ready to serve" &&
          this.detectedDropzone.type == "Ready to serve"
        ) {
          drawTaskText("Press the space key to place on the table.");
        }
        if (
          this.attachedFood.name == "Fruit" &&
          this.detectedDropzone.type == "Fruit"
        ) {
          drawTaskText("Press the space bar to drop the fruit into the sink.");
        }
      }
    }

    if (this.currentInstruction && this.instructionDelay > 0) {
      drawTaskText(this.currentInstruction);
      this.instructionDelay--;
    }
  }

  move() {
    if (!this.canMove) return;
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
      if (this.x <= moveableArea.pll) {
        this.x = moveableArea.pll;
      } else if (
        this.x <= moveableArea.plbr &&
        this.x > moveableArea.plbr - 10 &&
        this.y > moveableArea.plbt &&
        this.y < moveableArea.plbb
      ) {
        this.x = moveableArea.plbr;
      } else {
        this.x -= this.speed;
      }
    }
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
      if (this.x >= moveableArea.plr) {
        this.x = moveableArea.plr;
      } else if (
        this.x >= moveableArea.plbl &&
        this.x < moveableArea.plbl + 10 &&
        this.y > moveableArea.plbt &&
        this.y < moveableArea.plbb
      ) {
      } else {
        this.x += this.speed;
      }
    }
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
      if (this.y <= moveableArea.plt) {
        this.y = moveableArea.plt;
      } else if (
        this.y <= moveableArea.plbb &&
        this.y > moveableArea.plbb - 10 &&
        this.x < moveableArea.plbr &&
        this.x > moveableArea.plbl
      ) {
      } else {
        this.y -= this.speed;
      }
    }
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
      if (this.y >= moveableArea.plb) {
        this.y = moveableArea.plb;
      } else if (
        this.y >= moveableArea.plbt &&
        this.y < moveableArea.plbt + 10 &&
        this.x < moveableArea.plbr &&
        this.x > moveableArea.plbl
      ) {
      } else {
        this.y += this.speed;
      }
    }
    this.collisionArea = {
      x: this.x - 7,
      y: this.y + 24,
      size: this.width - 40,
    };
    this.detectArea = {
      x: this.x - 7,
      y: this.y + 20,
      size: 120,
    };
  }

  addInstruction(text, time = 100) {
    this.instructionDelay = time;
    this.currentInstruction = text;
  }

  collidesWith(other) {
    let d = dist(this.collisionArea.x, this.collisionArea.y, other.x, other.y);
    return d < this.collisionArea.size / 2 + other.size / 2;
  }

  detectFood(other) {
    let d = dist(this.detectArea.x, this.detectArea.y, other.x, other.y);
    return d < this.detectArea.size / 2 + other.size / 2;
  }

  detectDropzone(other) {
    let d = dist(this.detectArea.x, this.detectArea.y, other.x, other.y);
    return d < this.detectArea.size / 2 + other.size / 2;
  }
  detectedMan(other) {}
}

class Food {
  constructor(x, y, img, name) {
    this.id = makeid(6);
    this.isAttached = false;
    this.x = x;
    this.y = y;
    this.size = 40;
    this.name = name;
    this.img = img;
    this.interactable = true;
    this.message = "";
    this.readyFoodMessage = "";
    this.detectArea = {
      x: this.x,
      y: this.y,
      size: 150,
    };
    // Other properties such as type of food can be added
  }

  draw() {
    imageMode(CENTER);
    if (this.name == "Fruit") {
      image(this.img, this.x, this.y, this.size + 20, this.size + 10);
    } else {
      image(this.img, this.x, this.y, this.size + 10, this.size + 10);
    }

    this.detectArea = {
      x: this.x,
      y: this.y,
      size: 100,
    };
    // fill(234, 34, 54, 54);
    // circle(this.detectArea.x, this.detectArea.y, this.detectArea.size);
  }

  collidesWith(other) {
    let d = dist(this.detectArea.x, this.detectArea.y, other.x, other.y);
    return d < this.detectArea.size / 2 + other.size / 2;
  }
  takeAction(other) {
    if (this.name == "Ready to serve") {
      if (other.name == "Waste Food" || other.name == "Fruit") {
        if (frameCount % 60 == 0) {
          // health -= 10;
        }
        drawTaskText("Keep far from waste food and Fruit.");
      }
    }
    if (this.name == "Waste Food") {
      if (other.name == "Ready to serve" || other.name == "Fruit") {
        if (frameCount % 60 == 0) {
          // health -= 10;
        }
        drawTaskText("Keep far from Ready to serve and Fruit.");
      }
    }
    if (this.name == "Fruit") {
      if (other.name == "Waste Food" || other.name == "Ready to serve") {
        if (frameCount % 60 == 0) {
          // health -= 10;
        }
        drawTaskText("Keep far from waste food and Ready to serve.");
      }
    }
  }
}

// class Hazard {
//   constructor(x, y) {
//     this.x = x;
//     this.y = y;
//     this.size = 60;
//     // this.system = new ParticleSystem(createVector(this.x, this.y));
//     // Other properties such as type of hazard can be added
//   }

//   draw() {
//     // this.system.addParticle();
//     // this.system.run();
//     image(playerImg, this.x, this.y - 45, this.size, this.size * 2);
//   }
// }

class Man {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 60;
    this.ditractMessage;
    let manImagesPosition = floor(random(0, manImages.length));
    this.manImg = manImages[manImagesPosition];
  }

  draw() {
    imageMode(CENTER);
    image(this.manImg, this.x - 10, this.y - 50, this.size, this.size * 2 + 10);
    fill(200, 0, 0, 120);
    // circle(this.x, this.y, 30);
  }
}

class DropArea {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.type = type;
    this.hasItem = false;
  }
  draw() {
    fill(0, 255, 30, 160);
  }
  // takeAction(other) {
  //   if (this.type == "trash") {
  //     drawHelpText("hello");
  //   }
  // }
}

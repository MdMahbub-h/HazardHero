function preload() {
  backgroundImg = loadImage("/images/background.png");
  foodlessBg = loadImage("/images/foodlessbg.png");
  burgerImg = loadImage("/images/barger.png");
  readyFood = loadImage("/images/readyfood1.png");
  fruitImg1 = loadImage("/images/fruits1.png");
  fruitImg2 = loadImage("/images/fruits2.png");
  fruitImg3 = loadImage("/images/fruits3.png");
  fruitImg4 = loadImage("/images/fruits4.png");
  fruitImg5 = loadImage("/images/fruits5.png");
  wasteFoodImg = loadImage("/images/westfood.png");
  playerImg = loadImage("/images/chef.png");
  keysImg = loadImage("/images/keys.png");
  man1Img = loadImage("/images/man1.png");
  man2Img = loadImage("/images/man2.png");
  man3Img = loadImage("/images/man3.png");
  man4Img = loadImage("/images/man4.png");
  man5Img = loadImage("/images/man5.png");
  man6Img = loadImage("/images/man6.png");
  arrowImg = loadImage("/images/arrows.png");
  spaceImg = loadImage("/images/spaceBar.png");
  manImages = [man2Img, man3Img, man4Img, man6Img];
  fruitImgs = [fruitImg1, fruitImg2, fruitImg3, fruitImg4, fruitImg5];
}

function setup() {
  createCanvas(width, height);
  textAlign(CENTER, CENTER);
  player = new Player(width / 1.25, height / 1.25);
  Andriod = isMobile();
  let fruitArrD = [...fruitArea];
  let burgerArrD = [...burgerArea];
  let manPositionsD = [...manPositions];

  for (let i = 0; i < 2; i++) {
    let randomPos = floor(random(burgerArrD.length));
    let food1 = new Food(
      burgerArrD[randomPos].x,
      burgerArrD[randomPos].y,
      burgerImg,
      "Ready to serve"
    );
    foods.push(food1);
    burgerArrD.splice(randomPos, 1);
    let randomPos2 = floor(random(burgerArrD.length));
    let food2 = new Food(
      burgerArrD[randomPos2].x,
      burgerArrD[randomPos2].y,
      readyFood,
      "Ready to serve"
    );
    foods.push(food2);
    burgerArrD.splice(randomPos2, 1);
    let fruitImgsArrPos = floor(random(0, fruitImgs.length));
    fruitImg = fruitImgs[fruitImgsArrPos];
    let randomPos3 = floor(random(fruitArrD.length));
    let food3 = new Food(
      fruitArrD[randomPos3].x,
      fruitArrD[randomPos3].y,
      fruitImg,
      "Fruit"
    );
    foods.push(food3);
    fruitArrD.splice(randomPos3, 1);
    let fruitImgsArrPos2 = floor(random(0, fruitImgs.length));
    fruitImg = fruitImgs[fruitImgsArrPos2];
    let randomPos4 = floor(random(fruitArrD.length));
    let food4 = new Food(
      fruitArrD[randomPos4].x,
      fruitArrD[randomPos4].y,
      fruitImg,
      "Fruit"
    );
    foods.push(food4);
    fruitArrD.splice(randomPos4, 1);
  }

  let wasteFood = new Food(
    random(manArea.top[0].x, manArea.top[1].x),
    random(manArea.top[0].y, manArea.top[1].y),
    wasteFoodImg,
    "Waste Food"
  );
  foods.push(wasteFood);
  let wasteFood2 = new Food(
    random(manArea.bottom[0].x, manArea.bottom[1].x),
    random(manArea.bottom[0].y, manArea.bottom[1].y),
    wasteFoodImg,
    "Waste Food"
  );
  foods.push(wasteFood2);

  // Create mans
  for (let i = 0; i < 4; i++) {
    let randomManPosXY = floor(random(manPositionsD.length));
    let man = new Man(
      manPositionsD[randomManPosXY].x,
      manPositionsD[randomManPosXY].y
    );
    mans.push(man);
    manPositionsD.splice(randomManPosXY, 1);
  }

  for (let i = 0; i < dropArea.length; i++) {
    let t;
    if (i == 0 || i == 1) {
      t = "Waste Food";
    } else if (i == 2 || i == 3 || i == 4 || i == 5) {
      t = "Fruit";
    } else if (i == 6) {
      t = "Besin";
    } else {
      t = "Ready to serve";
    }
    let area = new DropArea(dropArea[i].x, dropArea[i].y, t);
    drops.push(area);
  }

  windowResized();
}

function draw() {
  switch (page) {
    case 1:
      page1Draw();
      break;
    case 2:
      page2Draw();
      break;
    case 3:
      page3Draw();
      break;
    case 4:
      page4Draw();
      break;
    default:
      page1Draw();
      break;
  }
}

function page1Draw() {
  image(backgroundImg, 0, 0, width, height);
  if (page == 1 && step == 1) {
    fill(shadow);
    rect(0, 0, width * 2, height * 2);
    drawButtonBox(width / 2, height / 2 + 20, 360, 300);
    textSize(36);
    fill(0);
    text("Hazard Heros", width / 2, height / 2 - 50);
    textSize(20);
    text("Made by Md. Mahabub ", width / 2, height / 2 + 15);
    drawButton(width / 2, height / 2 + 100, 200, 50, "Start Game");
    image(playerImg, 600, 260, 110, 250);

    if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 75 &&
      mouseY < height / 2 + 125
    ) {
      cursor("pointer");
    } else {
      cursor("default");
    }
  } else if (page == 1 && step == 2) {
    image(backgroundImg, 0, 0, width, height);
    fill(shadow2);
    rect(0, 0, width * 2, height * 2);
    textSize(42);
    stroke(2);
    fill("black");
    text("Credits", width / 2, height / 2 - 270);
    textSize(32);
    text(
      "This game aims to educate about food safety practices by\nincorporating  the  SafeServ manual.  Accompanying the\ngame is a booklet presented as a personal narrative.  You\n can access the file through this link to read more.",
      width / 2,
      height / 2 - 140
    );
    // image(keysImg, 100, height / 2 - 70, width - 200, 100);
    text("Languages:", width / 2, height / 2);
    text("HTML, CSS, JavaScript, P5JS", width / 2, height / 2 + 40);
    text("Version Control :  GitHub", width / 2, height / 2 + 100);
    text("Images :  Photoshop, Illustrator", width / 2, height / 2 + 160);
    drawButton(width - 200, height - 100, 200, 50, "Next");
    if (
      mouseX > width - 300 &&
      mouseX < width - 100 &&
      mouseY > height - 125 &&
      mouseY < height - 75
    ) {
      cursor("pointer");
    } else {
      cursor("default");
    }
  } else if (page == 1 && step == 3) {
    image(backgroundImg, 0, 0, width, height);
    fill(shadow2);
    rect(0, 0, width * 2, height * 2);
    textSize(32);
    stroke(2);
    fill("black");
    text(
      "Keep foods safe for our health. Be a Hazard Hero!!",
      width / 2,
      height / 2 - 170
    );
    text(
      "Avoid Hazard symbols and be on the lookout for any danger.",
      width / 2,
      height / 2 - 120
    );
    image(keysImg, 100, height / 2 - 70, width - 200, 100);
    text("Use A,S,D,W and Arrow keys for move,", width / 2, height / 2 + 90);
    text("and Space key for any action.", width / 2, height / 2 + 140);
    drawButton(width - 200, height - 100, 200, 50, "Okey");
    if (
      mouseX > width - 300 &&
      mouseX < width - 100 &&
      mouseY > height - 125 &&
      mouseY < height - 75
    ) {
      cursor("pointer");
    } else {
      cursor("default");
    }
  }
}

function page2Draw() {
  if (okeyPressed) {
    if (frameCount % 60 == 0 && seconds > 0) {
      if (seconds > 0) {
        seconds--;
      }
    }
  }
  if (health <= 0) {
    page = 3;
  }
  if (score >= 1700) {
    score = 1700;
    page = 4;
  }

  clear();
  background(shadow);
  imageMode(CORNER);
  image(foodlessBg, 0, 50, width, height - 50);
  fill(shadow2);

  // Buttons

  // draw foods
  for (let food of foods) {
    if (!food.isAttached) {
      food.draw();
    }
  }
  for (let man of mans) {
    if (player.y + 30 >= man.y) {
      man.draw();
    }
  }
  player.draw();
  for (let man of mans) {
    if (player.y + 30 < man.y) {
      man.draw();
    }
  }

  for (let drop of drops) {
    drop.draw();
  }
  if (player.handWashed) {
    delayChat = 150;
  }
  if (!player.handWashed) {
    if (
      (!player.detectedDropzone || player.detectedDropzone.type !== "Besin") &&
      delayChat < 0
    ) {
      drawTaskText(washingHandText[randomNumber(washingHandText.length)]);
    }
    delayChat -= frameRate() / 60;
    drawHelpText(340, 140, "Besin");

    if (!okeyPressed) handWashText();
    // drawTaskText("At first, Wash your hand.");
    // step = 2;
    // okeyPressed = true;
    // player.canMove = true;
  } else {
    let detected = false;
    for (let food of foods) {
      if (player.detectFood(food)) {
        detected = true;
        if (food.interactable) {
          if (!player.detectedFood || player.detectedFood.id !== food.id) {
            player.detectedFood = food;
            player.detectedFood.message =
              fruitText[randomNumber(fruitText.length)];
            player.detectedFood.readyFoodMessage =
              readyToServeText[randomNumber(readyToServeText.length)];
          }
        }
        if (player.attachedFood) {
          randomN = true;
          if (food.id !== player.attachedFood.id) {
            if (player.attachedFood.collidesWith(food)) {
              player.attachedFood.takeAction(food);
            }
          }
        }
      }
    }
    if (!detected && player.detectedFood) {
      player.detectedFood.message = null;
      player.detectedFood.readyFoodMessage = null;
      player.detectedFood = null;
    }
  }

  player.move();
  if (Andriod === true) {
    imageMode(CORNER);
    image(arrowImg, 20, 580, 160, 100);
    image(spaceImg, 630, 630, 180, 50);
    imageMode(CENTER);
  }

  // Check for man encounters

  for (let man of mans) {
    if (player.collidesWith(man)) {
      if (chatBoxOn) {
        chatBox(man.x + man.size * 1.3, man.y - man.size * 2.3, manMessage);
      }
      handleManCollision();
    }
  }
  if (!chatBoxOn) {
    if (delayChat < 0) {
      chatBoxOn = true;
      delayChat = 100;
      manMessage = distractText[floor(random(0, distractText.length))];
    }
    delayChat -= frameRate() / 60;
  }

  let areaDetected = false;
  for (let drop of drops) {
    if (!drop.hasItem) {
      if (player.detectDropzone(drop)) {
        areaDetected = true;
        // Handle man collision
        if (
          !player.detectedDropzone ||
          player.detectedDropzone.type !== drop.type
        ) {
          player.detectedDropzone = drop;
        }
      }
    }
  }

  if (!areaDetected && player.detectedDropzone) {
    player.detectedDropzone = null;
  }
  if (putOn == true) {
    // drawButtonBox(width / 2, height / 2 + 20, 360, 280);
    // fill(0);
    // textSize(24);
    // text(
    //   "Hey, you have washed your\nhands to get rid of any germs\nlurking around. Put on gloves\nbefore dealing with food. ",
    //   width / 2,
    //   height / 2 - 20
    // );
    // drawButton(width / 2, height / 2 + 100, 200, 50, "Put on Gloves");

    // if (mouseIsPressed == true) {
    //   if (
    //     mouseX > width / 2 - 100 &&
    //     mouseX < width / 2 + 100 &&
    //     mouseY > height / 2 + 75 &&
    //     mouseY < height / 2 + 125
    //   ) {
    player.handWashed = true;
    randomN = true;
    player.detectedDropzone.hasItem = true;
    score += 100;
    player.addInstruction(
      "Now that your hands are squeaky clean, \n take a look around. Do you spot any other potential hazards in the kitchen?",
      200
    );
    putOn = false;
    player.canMove = true;
    // }
    // }
    // if (
    //   mouseX > width / 2 - 100 &&
    //   mouseX < width / 2 + 100 &&
    //   mouseY > height / 2 + 75 &&
    //   mouseY < height / 2 + 125
    // ) {
    //   cursor("pointer");
    // } else {
    //   cursor("default");
    // }
  }
  scoreBoard();
  if (player.canMove && mouseIsPressed === true && Andriod === true) {
    if (mouseX > 20 && mouseX < 74 && mouseY > 635 && mouseY < 680) {
      if (player.x <= moveableArea.pll) {
        player.x = moveableArea.pll;
      } else if (
        player.x <= moveableArea.plbr &&
        player.x > moveableArea.plbr - 10 &&
        player.y > moveableArea.plbt &&
        player.y < moveableArea.plbb
      ) {
        player.x = moveableArea.plbr;
      } else {
        player.x -= player.speed;
      }
    }
    if (mouseX > 134 && mouseX < 185 && mouseY > 635 && mouseY < 680) {
      if (player.x >= moveableArea.plr) {
        player.x = moveableArea.plr;
      } else if (
        player.x >= moveableArea.plbl &&
        player.x < moveableArea.plbl + 10 &&
        player.y > moveableArea.plbt &&
        player.y < moveableArea.plbb
      ) {
      } else {
        player.x += player.speed;
      }
    }
    if (mouseX > 80 && mouseX < 130 && mouseY > 580 && mouseY < 630) {
      if (player.y <= moveableArea.plt) {
        player.y = moveableArea.plt;
      } else if (
        player.y <= moveableArea.plbb &&
        player.y > moveableArea.plbb - 10 &&
        player.x < moveableArea.plbr &&
        player.x > moveableArea.plbl
      ) {
      } else {
        player.y -= player.speed;
      }
    }
    if (mouseX > 80 && mouseX < 130 && mouseY > 640 && mouseY < 680) {
      if (player.y >= moveableArea.plb) {
        player.y = moveableArea.plb;
      } else if (
        player.y >= moveableArea.plbt &&
        player.y < moveableArea.plbt + 10 &&
        player.x < moveableArea.plbr &&
        player.x > moveableArea.plbl
      ) {
      } else {
        player.y += player.speed;
      }
    }
  }
}

function page3Draw() {
  textAlign(CENTER, CENTER);
  imageMode(CORNER);
  image(backgroundImg, 0, 0, width, height);
  fill(shadow);
  rect(0, 0, width * 2, height * 2);
  drawButtonBox(width / 2, height / 2 + 20, 320, 300);
  textSize(38);
  fill(0);
  text("Try Again", width / 2, height / 2 - 50);
  textSize(28);
  text("Score: " + score, width / 2, height / 2 + 15);
  if (
    mouseX > width / 2 - 100 &&
    mouseX < width / 2 + 100 &&
    mouseY > height / 2 + 75 &&
    mouseY < height / 2 + 125
  ) {
    cursor("pointer");
  } else {
    cursor("default");
  }
  drawButton(width / 2, height / 2 + 100, 200, 50, "Play Again");
}

function page4Draw() {
  textAlign(CENTER, CENTER);
  imageMode(CORNER);
  image(backgroundImg, 0, 0, width, height);
  fill(shadow);
  rect(0, 0, width * 2, height * 2);
  drawButtonBox(width / 2, height / 2 + 20, 320, 320);
  textSize(38);
  fill(0);
  text("Good Job!", width / 2, height / 2 - 70);
  textSize(24);
  text("Score: " + score, width / 2, height / 2 - 25);
  text("Bonus: " + bonus, width / 2, height / 2 + 5);
  textSize(28);
  let total = score + bonus;
  text("Total Point: " + total, width / 2, height / 2 + 40);

  if (
    mouseX > width / 2 - 100 &&
    mouseX < width / 2 + 100 &&
    mouseY > height / 2 + 75 &&
    mouseY < height / 2 + 125
  ) {
    cursor("pointer");
  } else {
    cursor("default");
  }
  drawButton(width / 2, height / 2 + 100, 200, 50, "Play Again");
}

function mousePressed() {
  if (page == 1 && step == 1) {
    // Check if the mouse is over the button
    if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 75 &&
      mouseY < height / 2 + 125
    ) {
      step = 2;
      cursor("default");
    }
  } else if (page == 1 && step == 2) {
    if (
      mouseX > width - 300 &&
      mouseX < width - 100 &&
      mouseY > height - 125 &&
      mouseY < height - 75
    ) {
      page = 1;
      step = 3;
      cursor("default");
    }
  } else if (page == 1 && step == 3) {
    if (
      mouseX > width - 300 &&
      mouseX < width - 100 &&
      mouseY > height - 125 &&
      mouseY < height - 75
    ) {
      page = 2;
      step = 1;
      cursor("default");
    }
  } else if (page == 2) {
    // space key
    if (
      mouseX > 630 &&
      mouseX < 810 &&
      mouseY > 630 &&
      mouseY < 680 &&
      Andriod === true
    ) {
      if (
        page == 2 &&
        !player.handWashed &&
        player.detectedDropzone &&
        player.detectedDropzone.type == "Besin"
      ) {
        player.handWashed = true;
        randomN = true;
        player.detectedDropzone.hasItem = true;
        score += 100;
        player.addInstruction(
          "Now that your hands are squeaky clean, \n take a look around. Do you spot any other potential hazards in the kitchen?",
          200
        );
      }
      if (page == 2 && player.detectedFood && !player.attachedFood) {
        player.attachedFood = player.detectedFood;
        player.attachedFood.isAttached = true;
      }
      if (page == 2 && player.detectedDropzone && player.attachedFood) {
        if (player.attachedFood.name == player.detectedDropzone.type) {
          score += 100;
          player.attachedFood.isAttached = false;
          player.attachedFood.interactable = false;
          player.attachedFood.x = player.detectedDropzone.x;
          player.attachedFood.y = player.detectedDropzone.y;
          if (player.attachedFood.name !== "Ready to serve") {
            player.handWashed = false;
            randomN = true;
            for (let i = 0; i < drops.length; i++) {
              if (drops[i].type == "Besin") {
                drops[i].hasItem = false;
              }
            }
          }
          player.attachedFood = null;
          player.detectedFood = null;
          player.detectedDropzone.hasItem = true;
          let greating = greatings[floor(random(0, greatings.length))];
          player.addInstruction(greating);
        } else {
          health -= 20;
          drawTaskText("Hey, you are wrong, place it in the right place!");
        }
      }
    }
    if (okeyPressed == false) {
      if (
        mouseX > width / 2 - 100 &&
        mouseX < width / 2 + 100 &&
        mouseY > height / 2 + 45 &&
        mouseY < height / 2 + 95
      ) {
        step = 1;
        okeyPressed = true;
        player.canMove = true;
        cursor("default");
      }
    }
  } else if (page == 3 || page == 4) {
    if (
      mouseX > width / 2 - 100 &&
      mouseX < width / 2 + 100 &&
      mouseY > height / 2 + 75 &&
      mouseY < height / 2 + 125
    ) {
      reset();
      setup();
    }
  }
}

function keyPressed() {
  if (keyCode === 32) {
    if (
      page == 2 &&
      !player.handWashed &&
      player.detectedDropzone &&
      player.detectedDropzone.type == "Besin"
    ) {
      // putOnGlovew?
      putOn = true;
      player.canMove = false;
    }
    if (page == 2 && player.detectedFood && !player.attachedFood) {
      player.attachedFood = player.detectedFood;
      player.attachedFood.isAttached = true;
    }
    if (page == 2 && player.detectedDropzone && player.attachedFood) {
      if (player.attachedFood.name == player.detectedDropzone.type) {
        score += 100;
        player.attachedFood.isAttached = false;
        player.attachedFood.interactable = false;
        player.attachedFood.x = player.detectedDropzone.x;
        player.attachedFood.y = player.detectedDropzone.y;
        if (player.attachedFood.name !== "Ready to serve") {
          player.handWashed = false;
          randomN = true;
          for (let i = 0; i < drops.length; i++) {
            if (drops[i].type == "Besin") {
              drops[i].hasItem = false;
            }
          }
        }
        player.attachedFood = null;
        player.detectedFood = null;
        player.detectedDropzone.hasItem = true;
        let greating = greatings[floor(random(0, greatings.length))];
        player.addInstruction(greating);
      } else {
        health -= 20;
        drawTaskText("Hey, you are wrong, place it in the right place!");
      }
    }
  }
}

function windowResized() {
  var winWidth = windowWidth - 40;
  var winHeight = windowHeight - 40;
  var winRatio = winWidth / winHeight;
  var gameRatio = width / height;
  if (winRatio < gameRatio) {
    canvas.style.width = winWidth + "px";
    canvas.style.height = winWidth / gameRatio + "px";
  } else {
    canvas.style.width = winHeight * gameRatio + "px";
    canvas.style.height = winHeight + "px";
  }
}

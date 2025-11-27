function handWashText() {
  drawButtonBox(width / 2, height / 2 + 15, 400, 220);
  fill(0);
  textSize(24);
  text(
    "Head to the sink and wash your \nhands  to  ensure  they're  clean\n and  ready for cooking! ",
    width / 2,
    height / 2 - 15
  );
  drawButton(width / 2, height / 2 + 70, 200, 50, "Let's do this");
  if (
    mouseX > width / 2 - 100 &&
    mouseX < width / 2 + 100 &&
    mouseY > height / 2 + 45 &&
    mouseY < height / 2 + 95
  ) {
    cursor("pointer");
  } else {
    cursor("default");
  }
}

function makeid(length) {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

function drawHelpText(x, y, t) {
  textSize(20);
  rectMode(CENTER);
  textAlign(CENTER);
  let w = textWidth(t);
  let h = 30;
  let l = x < width - w + 30;
  fill(0, 200, 200, 180);
  stroke(3);
  strokeWeight(1);
  if (l) {
    rect(x + w / 2 + 15, y - (35 + h / 2), w + 30, h, 5);
    triangle(x + 10, y - 35, x + 25, y - 35, x, y - 10);
    fill(20);
    noStroke();
    text(t, x + w / 2 + 15, y - (35 + h / 2));
  } else {
    rect(x - (w / 2 + 15), y - (35 + h / 2), w + 30, h, 5);
    triangle(x - 10, y - 35, x - 25, y - 35, x, y - 10);
    fill(20);
    noStroke();
    text(t, x - (w / 2 + 15), y - (35 + h / 2));
  }
}

function drawTaskText(t) {
  textSize(20);
  rectMode(CENTER);
  textAlign(CENTER);
  let w = textWidth(t);
  fill(255, 50, 50, 200);
  stroke(1);
  strokeWeight(1);
  rect(width / 2, 50, w + 40, 50, 10);
  noStroke();
  textSize(20);
  fill(250);
  text(t, width / 2, 50);
}

function drawButtonBox(x, y, w, h) {
  fill(100);
  rectMode(CENTER);
  noStroke();
  rect(x, y, w, h, 13);
  fill(230);
  rectMode(CENTER);
  rect(x, y, w - 10, h - 10, 10);
}

function drawButton(x, y, w, h, label) {
  fill(170);
  rectMode(CENTER);
  rect(x, y, w, h, 12);
  fill(0, 126, 10);
  rect(x, y, w - 6, h - 6, 10);
  fill(255);
  textSize(20);
  text(label, x, y);
}

function scoreBoard() {
  fill(255, 40, 40);
  textSize(24);
  textAlign("left");
  // text("Health: " + health, width / 2 - 50, 25);
  textStyle("bold");
  fill(0, 0, 200);
  text("Score: " + score, 20, 25);
  fill(0, 200, 0);
  // text(
  //   "Time Left: " + floor(seconds / 60) + ":" + (seconds % 60),
  //   width - 180,
  //   25
  // );
}

function handleManCollision() {
  if (frameCount % 60 == 0 && seconds > 0) {
  }
  drawTaskText("Be aware of your surroundings. But don’t get distracted!");
}
function chatBox(x, y, t) {
  player.canMove = false;
  textSize(20);
  rectMode(CENTER);
  textAlign(CENTER);
  let w = textWidth(t);
  let h = 70;
  let l = x < width - w + 30;
  let d = 180;
  fill(200, 200, 50, 230);
  stroke(3);
  strokeWeight(1.5);
  if (l) {
    ellipse(x + 10, y - 5, w + 40, h);
    ellipse(x - 50, y + 35, 20, 10);
    ellipse(x - 60, y + 45, 10, 5);
    fill(20);
    noStroke();
    text(t, x + 10, y - 10, w + 30, h);
    stroke(1);
    fill(0, 200, 50);
    rect(x - 15, y + 13, 50, 20, 5);
    fill(240);
    text("Yes", x - 15, y + 15, 40, 20);
    fill(200, 50, 50);
    rect(x + 40, y + 13, 50, 20, 5);
    fill(240);
    text("No", x + 40, y + 15, 40, 20);
    noStroke();

    if (
      (mouseX > x - 40 &&
        mouseX < x + 10 &&
        mouseY > y + 5 &&
        mouseY < y + 25) ||
      (mouseX > x + 20 && mouseX < x + 70 && mouseY > y + 5 && mouseY < y + 25)
    ) {
      cursor("pointer");
    } else {
      cursor("default");
    }
    if (mouseIsPressed === true) {
      if (
        (mouseX > x - 40 &&
          mouseX < x + 10 &&
          mouseY > y + 5 &&
          mouseY < y + 25) ||
        (mouseX > x + 15 &&
          mouseX < x + 65 &&
          mouseY > y + 5 &&
          mouseY < y + 25)
      ) {
        chatBoxOn = false;
        player.canMove = true;
        cursor("default");
      }
    }
  } else {
    ellipse(x - 180, y - 5, w + 40, h);
    ellipse(x - 115, y + 35, 20, 10);
    ellipse(x - 105, y + 45, 10, 5);
    fill(20);
    noStroke();
    text(t, x - 180, y - 10, w + 30, h);
    stroke(1);
    fill(0, 200, 50);
    rect(x - 25 - d, y + 13, 50, 20, 5);
    fill(240);
    text("Yes", x - 25 - d, y + 15, 40, 20);
    fill(200, 50, 50);
    rect(x + 30 - d, y + 13, 50, 20, 5);
    fill(240);
    text("No", x + 30 - d, y + 15, 40, 20);
    noStroke();
    if (
      (mouseX > x - 50 - d &&
        mouseX < x + 0 - d &&
        mouseY > y + 5 &&
        mouseY < y + 25) ||
      (mouseX > x + 10 - d &&
        mouseX < x + 60 - d &&
        mouseY > y + 5 &&
        mouseY < y + 25)
    ) {
      cursor("pointer");
    } else {
      cursor("default");
    }
    if (mouseIsPressed === true) {
      if (
        (mouseX > x - 40 - d &&
          mouseX < x + 10 - d &&
          mouseY > y + 5 &&
          mouseY < y + 25) ||
        (mouseX > x + 20 - d &&
          mouseX < x + 70 - d &&
          mouseY > y + 5 &&
          mouseY < y + 25)
      ) {
        chatBoxOn = false;
        player.canMove = true;
        cursor("default");
      }
    }
  }
}
function randomNumber(x) {
  if (randomN) {
    z = floor(random(x));
  }
  randomN = false;
  return z;
}
function isMobile() {
  var check = false;
  (function (a) {
    if (
      /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(
        a
      ) ||
      /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
        a.substr(0, 4)
      )
    )
      check = true;
  })(navigator.userAgent || navigator.vendor || window.opera);
  return check;
}

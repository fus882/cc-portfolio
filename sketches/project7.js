
let scene = 0;
let corn = 0;
let wheat = 0;
let carrot = 0;
let added = [false, false, false];
let dragging = 0;
let milk = 0;
let butter = 0;
let farmer;

function setup() {
  createCanvas(600, 400);
  farmer = new Farmer(65, 295);
  textAlign(CENTER, CENTER);
  textFont('Arial Rounded MT Bold');
}

function draw() {
  background(245, 234, 210);

  switch (scene) {
    case 0:
      startScreen();
      break;
    case 1:
      harvestScene();
      break;
    case 2:
      feedScene();
      break;
    case 3:
      cowScene();
      break;
    case 4:
      milkScene();
      break;
    case 5:
      butterScene();
      break;
    case 6:
      sellScene();
      break;
    case 7:
      endScreen();
      break;
  }
}

// Main character
class Farmer {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  show() {
    let x = this.x;
    let y = this.y;

    noStroke();
    fill(73, 45, 32);
    ellipse(x, y - 31, 42, 48);

    fill(245, 193, 147);
    ellipse(x, y - 34, 33, 34);

    fill(60, 40, 30);
    ellipse(x - 7, y - 36, 3, 3);
    ellipse(x + 7, y - 36, 3, 3);

    fill(232, 174, 65);
    rect(x - 25, y - 56, 50, 8, 4);
    rect(x - 17, y - 68, 34, 15, 4);

    fill(104, 145, 188);
    rect(x - 16, y - 14, 32, 35, 5);

    stroke(245, 193, 147);
    strokeWeight(7);
    line(x - 13, y - 6, x - 26, y + 12);
    line(x + 13, y - 6, x + 26, y + 12);

    stroke(65, 52, 41);
    strokeWeight(8);
    line(x - 9, y + 21, x - 9, y + 37);
    line(x + 9, y + 21, x + 9, y + 37);
    noStroke();
  }
}

// Text and buttons
function heading(title, instruction) {
  noStroke();
  fill(76, 55, 39);
  textSize(25);
  text(title, 300, 32);
  textSize(13);
  text(instruction, 300, 65);
}

function button(label, x, y, w, h) {
  stroke(91, 69, 46);
  strokeWeight(2);
  fill(244, 205, 123);
  rect(x, y, w, h, 10);

  noStroke();
  fill(69, 48, 34);
  textSize(17);
  text(label, x + w / 2, y + h / 2);
}

function inside(x, y, w, h) {
  return mouseX > x &&
         mouseX < x + w &&
         mouseY > y &&
         mouseY < y + h;
}

// Background
function ground() {
  noStroke();
  fill(176, 207, 139);
  rect(0, 330, 600, 70);

  stroke(139, 177, 105);
  strokeWeight(2);

  for (let x = 10; x < 600; x += 32) {
    line(x, 347, x + 4, 337);
  }
  noStroke();
}

function barn() {
  background(224, 189, 148);

  noStroke();
  fill(182, 126, 83);
  rect(0, 315, 600, 85);

  stroke(170, 126, 87);
  strokeWeight(2);

  for (let y = 90; y < 310; y += 43) {
    line(0, y, 600, y);
  }
  noStroke();
}

// Crops
function drawCorn(x, y) {
  stroke(75, 133, 66);
  strokeWeight(5);
  line(x, y + 34, x, y - 28);
  line(x, y + 8, x - 18, y - 9);
  line(x, y + 10, x + 18, y - 10);

  noStroke();
  fill(247, 198, 65);
  ellipse(x, y, 23, 47);

  fill(99, 156, 75);
  triangle(x - 10, y + 24, x - 18, y + 1, x, y + 20);
}

function drawWheat(x, y) {
  stroke(154, 120, 56);
  strokeWeight(3);
  line(x, y + 35, x, y - 24);

  noStroke();
  fill(222, 177, 79);

  for (let i = 0; i < 4; i++) {
    ellipse(x - 6, y - 25 + i * 11, 12, 17);
    ellipse(x + 6, y - 25 + i * 11, 12, 17);
  }
}

function drawCarrot(x, y) {
  noStroke();
  fill(239, 136, 59);
  triangle(x - 14, y - 8, x + 14, y - 8, x, y + 39);

  stroke(75, 143, 64);
  strokeWeight(4);
  line(x, y - 8, x, y - 29);
  line(x, y - 8, x - 12, y - 23);
  line(x, y - 8, x + 12, y - 24);
  noStroke();
}

// Cow
function drawCow() {
  noStroke();
  fill(248, 243, 226);
  ellipse(375, 231, 230, 145);
  rect(300, 272, 25, 65, 6);
  rect(432, 272, 25, 65, 6);

  fill(90, 69, 53);
  ellipse(337, 214, 55, 58);
  ellipse(421, 257, 43, 35);

  fill(248, 243, 226);
  ellipse(479, 196, 100, 102);
  ellipse(438, 156, 36, 25);
  ellipse(516, 156, 36, 25);

  fill(94, 69, 51);
  ellipse(466, 190, 7, 9);
  ellipse(495, 190, 7, 9);

  fill(236, 161, 166);
  ellipse(480, 221, 65, 39);

  fill(152, 89, 99);
  ellipse(466, 222, 8, 7);
  ellipse(494, 222, 8, 7);

  fill(236, 161, 166);
  ellipse(375, 296, 57, 25);

  stroke(236, 161, 166);
  strokeWeight(8);
  line(357, 300, 357, 315);
  line(375, 302, 375, 317);
  line(393, 300, 393, 315);
  noStroke();
}

// Bowl
function drawBowl() {
  noStroke();
  fill(135, 99, 73);
  ellipse(305, 300, 195, 85);

  fill(242, 214, 173);
  ellipse(305, 278, 195, 60);

  fill(180, 140, 90);
  ellipse(305, 282, 158, 37);
}

// Feed bag
function drawFeed(x, y) {
  stroke(122, 94, 58);
  strokeWeight(2);
  fill(224, 196, 137);
  rect(x - 29, y - 32, 58, 64, 8);

  noStroke();
  fill(112, 148, 81);
  ellipse(x, y, 26, 25);

  fill(75, 59, 41);
  textSize(11);
  text('FEED', x, y + 21);
}

// Butter
function drawButter(x, y) {
  noStroke();
  fill(255, 250, 221);
  ellipse(x, y + 22, 104, 23);

  fill(248, 210, 81);
  rect(x - 34, y - 13, 68, 36, 5);

  fill(255, 228, 126);
  rect(x - 34, y - 13, 68, 9, 4);
}

// Start screen
function startScreen() {
  background(198, 224, 231);
  ground();

  noStroke();
  fill(244, 246, 232);
  ellipse(115, 92, 100, 35);
  ellipse(485, 83, 110, 38);

  fill(190, 112, 85);
  rect(445, 235, 100, 95);
  triangle(430, 235, 495, 181, 560, 235);

  fill(245, 222, 180);
  rect(479, 273, 33, 57);

  farmer.show();

  fill(85, 66, 44);
  textSize(45);
  text('SELLING BUTTER', 300, 137);

  textSize(15);
  text('A little story from my grandma\'s farm', 300, 174);

  button('PLAY', 235, 220, 130, 48);
}

// Scene 1: Harvest
function harvestScene() {
  background(211, 231, 209);
  ground();
  heading('1. Harvest Crops', 'Click 2 corn, 2 wheat, and 2 carrots');

  fill(75, 58, 41);
  textSize(16);
  text('Corn: ' + corn + '/2', 115, 105);
  text('Wheat: ' + wheat + '/2', 300, 105);
  text('Carrot: ' + carrot + '/2', 485, 105);

  for (let i = corn; i < 2; i++) {
    drawCorn(95 + i * 60, 245);
  }

  for (let i = wheat; i < 2; i++) {
    drawWheat(270 + i * 60, 245);
  }

  for (let i = carrot; i < 2; i++) {
    drawCarrot(445 + i * 60, 245);
  }

  farmer.show();

  if (corn === 2 && wheat === 2 && carrot === 2) {
    button('NEXT', 455, 342, 120, 43);
  }
}

// Scene 2: Make Feed
function feedScene() {
  barn();
  heading('2. Make Cow Feed', 'Drag all 3 ingredients into the bowl, then click MIX');

  drawBowl();

  if (added[0]) {
    drawCorn(280, 264);
  }

  if (added[1]) {
    drawWheat(308, 261);
  }

  if (added[2]) {
    drawCarrot(335, 261);
  }

  if (!added[0]) {
    drawCorn(dragging === 1 ? mouseX : 130,
             dragging === 1 ? mouseY : 159);
  }

  if (!added[1]) {
    drawWheat(dragging === 2 ? mouseX : 300,
              dragging === 2 ? mouseY : 159);
  }

  if (!added[2]) {
    drawCarrot(dragging === 3 ? mouseX : 470,
               dragging === 3 ? mouseY : 159);
  }

  if (added[0] && added[1] && added[2]) {
    button('MIX', 456, 322, 110, 49);
  }

  farmer.show();
}

// Scene 3: Feed Cow
function cowScene() {
  barn();
  heading('3. Feed the Cow', 'Drag the feed bag to the cow\'s mouth');

  drawCow();

  drawFeed(
    dragging === 4 ? mouseX : 149,
    dragging === 4 ? mouseY : 248
  );

  farmer.show();
}

// Scene 4: Milking
function milkScene() {
  barn();
  heading('4. Milk the Cow', 'Click the pink udder 5 times to fill the bucket');

  drawCow();

  fill(162, 174, 181);
  rect(340, 338, 73, 50, 6);

  fill(247);
  rect(344, 383 - milk * 7, 65, milk * 7, 3);

  fill(64, 46, 34);
  textSize(18);
  text('Milk: ' + milk + '/5', 120, 160);

  if (milk === 5) {
    button('NEXT', 55, 220, 125, 44);
  }

  farmer.show();
}

// Scene 5: Make Butter
function butterScene() {
  barn();
  heading('5. Make Butter', 'Click the churn 8 times to make butter');

  fill(247, 231, 192);
  rect(150, 99, 300, 27, 6);

  fill(130, 181, 117);
  rect(150, 99, butter * 37.5, 27, 6);

  fill(76, 53, 36);
  textSize(16);
  text('Progress: ' + butter + '/8', 300, 150);

  stroke(116, 77, 48);
  strokeWeight(10);
  line(300, 194, 300, 277);

  noStroke();
  fill(145, 95, 54);
  rect(235, 239, 130, 113, 14);

  stroke(103, 66, 43);
  strokeWeight(5);
  line(238, 260, 362, 260);
  line(238, 322, 362, 322);
  noStroke();

  if (butter === 8) {
    button('NEXT', 420, 307, 130, 48);
  }

  farmer.show();
}

// Scene 6: Sell Butter
function sellScene() {
  background(206, 229, 214);
  ground();
  heading('6. Sell Your Butter', 'Drag the butter onto the market table');

  fill(163, 110, 68);
  rect(295, 218, 230, 24);
  rect(315, 242, 17, 90);
  rect(490, 242, 17, 90);

  fill(243, 220, 171);
  rect(292, 122, 237, 28);

  fill(208, 112, 96);
  for (let x = 295; x < 520; x += 50) {
    rect(x, 122, 25, 28);
  }

  fill(80, 55, 40);
  textSize(17);
  text('FARM MARKET', 410, 109);

  drawButter(
    dragging === 5 ? mouseX : 153,
    dragging === 5 ? mouseY : 275
  );

  farmer.show();
}

// End screen
function endScreen() {
  background(224, 239, 210);
  ground();

  farmer.show();
  drawButter(300, 248);

  fill(81, 58, 42);
  textSize(38);
  text('BUTTER SOLD!', 300, 124);

  textSize(17);
  text('You made butter on grandma\'s farm!', 300, 166);

  button('RESTART', 232, 297, 136, 52);
}

// Mouse click
function mousePressed() {

  if (scene === 0 && inside(235, 220, 130, 48)) {
    scene = 1;
  }

  else if (scene === 1) {

    if (inside(65, 198, 130, 95) && corn < 2) {
      corn++;
    }

    else if (inside(240, 198, 130, 95) && wheat < 2) {
      wheat++;
    }

    else if (inside(415, 198, 130, 95) && carrot < 2) {
      carrot++;
    }

    else if (corn === 2 && wheat === 2 &&
             carrot === 2 && inside(455, 342, 120, 43)) {
      scene = 2;
    }
  }

  else if (scene === 2) {

    if (!added[0] && inside(95, 110, 70, 100)) {
      dragging = 1;
    }

    else if (!added[1] && inside(265, 110, 70, 100)) {
      dragging = 2;
    }

    else if (!added[2] && inside(435, 110, 70, 100)) {
      dragging = 3;
    }

    else if (added[0] && added[1] && added[2] &&
             inside(456, 322, 110, 49)) {
      scene = 3;
    }
  }

  else if (scene === 3 && inside(116, 210, 66, 75)) {
    dragging = 4;
  }

  else if (scene === 4) {

    if (inside(348, 282, 57, 41) && milk < 5) {
      milk++;
    }

    else if (milk === 5 && inside(55, 220, 125, 44)) {
      scene = 5;
    }
  }

  else if (scene === 5) {

    if (inside(235, 194, 130, 158) && butter < 8) {
      butter++;
    }

    else if (butter === 8 && inside(420, 307, 130, 48)) {
      scene = 6;
    }
  }

  else if (scene === 6 && inside(108, 240, 90, 70)) {
    dragging = 5;
  }

  else if (scene === 7 && inside(232, 297, 136, 52)) {
    resetGame();
  }
}

// Mouse release
function mouseReleased() {

  if (scene === 2 && dragging >= 1 && dragging <= 3) {

    if (mouseX > 210 && mouseX < 405 &&
        mouseY > 240 && mouseY < 331) {
      added[dragging - 1] = true;
    }
  }

  if (scene === 3 && dragging === 4) {

    if (mouseX > 439 && mouseX < 524 &&
        mouseY > 196 && mouseY < 245) {
      scene = 4;
    }
  }

  if (scene === 6 && dragging === 5) {

    if (mouseX > 295 && mouseX < 525 &&
        mouseY > 180 && mouseY < 257) {
      scene = 7;
    }
  }

  dragging = 0;
}

// Restart
function resetGame() {
  scene = 0;
  corn = 0;
  wheat = 0;
  carrot = 0;
  added = [false, false, false];
  dragging = 0;
  milk = 0;
  butter = 0;
}
//for this project, i made a small farming game called Selling Butter. the idea came from my childhood memories of watching my grandma take care of animals in our backyard. i wanted to turn those memories into a simple and fun game. 
//the most challenging part was making the different scenes connect and getting the mouse interactions to work, especially dragging objects. i also learned how to use classes and objects, switch statements and if statements to organize my code. 
//i am happy with how the game turned out because i was able to turn a personal memory into something interactive. if i had more time, i would add more animations and little details to make the farm feel more alive. 
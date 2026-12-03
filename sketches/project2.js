let face = 1;
let blushSize1 = 40;
let blushSize2 = 40;
let browMove = 0;
let mouthSize = 35;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(235, 225, 245);

  // face
  fill(255, 225, 210);
  stroke(0);
  strokeWeight(2);
  ellipse(200, 200, 240, 200);

	 // hair
  stroke(80, 50, 30);
  strokeWeight(3);
  line(170, 108, 165, 88);
  line(190, 102, 188, 78);
  line(210, 102, 214, 78);
  line(230, 108, 238, 88);

  // blush
  noStroke();
  fill(255, 170, 190);
  ellipse(145, 230, blushSize1, 22);
  ellipse(255, 230, blushSize2, 22);

  // eyes
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(165, 180, 30, 24);
  ellipse(235, 180, 30, 24);

  // pupils
  fill(0);
  noStroke();
  ellipse(165 + mouseX / 100, 180 + mouseY / 150, 8, 8);
  ellipse(235 + mouseX / 100, 180 + mouseY / 150, 8, 8);

  // eyebrows
  stroke(80);
  strokeWeight(3);

  if (face == 1) {
    line(148, 158 + browMove, 178, 164 + browMove);
    line(222, 164 + browMove, 252, 158 + browMove);
  }

  if (face == 2) {
    line(148, 164 + browMove, 178, 158 + browMove);
    line(222, 158 + browMove, 252, 164 + browMove);
  }

  // nose
  stroke(0);
  strokeWeight(2);
  line(200, 195, 198, 215);

  // mouth
  if (face == 1) {
    noFill();
    stroke(200, 90, 130);
    strokeWeight(3);
    arc(200, 245, mouthSize, 18, 0, PI);
  }

  if (face == 2) {
    fill(255, 150, 170);
    stroke(200, 90, 130);
    strokeWeight(2);
    ellipse(200, 245, 20, mouthSize / 2);
  }
}

function mousePressed() {
  if (face == 1) {
    face = 2;
  } else {
    face = 1;
  }
  blushSize1 = random(35, 45);
  blushSize2 = random(35, 45);
  browMove = random(-3, 3);
  mouthSize = random(30, 40);
}
//reflection: for this assignment, i first drew two version of the same face. one face had smaller and simpler features, and the other one had bigger and more expressive features. i wanted the face looks shy and cute so i added blush, eyebrowns and two different mouth expressions. 
//when i started coding, i used basic shapes like ellipse, line and arc to build the face. i used variables to control the blush, eyebrows and mouth. i also used random so some small details can change when i click the mouse. i used mousepressed to switch between two different face expressions. i also used mouseX and mouseY in the sketch to meet the interaction requirement. 
//what i discovered: through this assignment, i learned that even small changes of number can make a face look extremely different. changing the eyebrow angle, mouth shape, ad blush can change the expression a lot. i also learned that parameterized deign does not mean making everything completely random. i can choose a small range and still control the style of the face. this helped me understand how code can create different versions of one design while still keeping the same overall look. 
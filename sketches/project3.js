//the tree has 19 leaves.Each leaf falls every 3 sec. after 60 sec the tree resets and the leaves return. 
function setup() {
  createCanvas(600, 600);
}
function draw() {
  background(210, 225, 300);
  // ground
 noStroke();
 fill(190, 170, 190);
  rect(0, 500, 600, 100);
  // tree
fill(110, 75, 45);
rect(280, 260, 40, 240);
	
	 stroke(110, 75, 45);
   strokeWeight(12);
	line(300, 300, 220, 220);
  line(300, 320, 380, 220);
  line(300, 280, 300, 180);
  line(260, 260, 210, 270);
  line(340, 260, 390, 270);
  noStroke();
  //leaf1
  fill(220, 100, 40);

  if (second() < 3) {
    ellipse(210, 180, 35, 22);
  } else {
    ellipse(140, 515, 35, 22);
  }


  //leaf2
  fill(240, 150, 40);

  if (second() < 6) {
ellipse(250, 150, 35, 22);
  } else {
    ellipse(170, 525, 35, 22);
  }

  //leaf3
  fill(200, 70, 35);
  if (second() < 9) {
    ellipse(290, 140, 35, 22);
  } else {
    ellipse(200, 515, 35, 22);
  }
  //leaf4
  fill(230, 120, 40);
  if (second() < 12) {
    ellipse(330, 150, 35, 22);
  } else {
    ellipse(230, 530, 35, 22);
  }

  //leaf5
fill(245, 170, 45);

  if (second() < 15) {
    ellipse(370, 180, 35, 22);
  } else {
    ellipse(260, 515, 35, 22);
  }

  //leaf6
  fill(210, 90, 40);

  if (second() < 18) {
    ellipse(190, 220, 35, 22);
  } else {
    ellipse(290, 530, 35, 22);
  }

  //leaf7
  fill(235, 140, 35);

  if (second() < 21) {
    ellipse(230, 210, 35, 22);
  } else {
    ellipse(320, 515, 35, 22);
  }
  //leaf8
  fill(200, 75, 30);

  if (second() < 24) {
    ellipse(270, 190, 35, 22);
  } else {
    ellipse(350, 530, 35, 22);
  }
  //leaf9
  fill(245, 160, 40);

  if (second() < 27) {
    ellipse(320, 190, 35, 22);
  } else {
    ellipse(380, 515, 35, 22);
  }
  //leaf10
  fill(220, 100, 35);
  if (second() < 30) {
    ellipse(365, 215, 35, 22);
  } else {
    ellipse(410, 530, 35, 22);
  }
  //leaf11
  fill(240, 135, 35);

  if (second() < 33) {
    ellipse(405, 220, 35, 22);
  } else {
    ellipse(440, 515, 35, 22);
  }
  //leaf12
fill(210, 80, 35);
  if (second() < 36) {
    ellipse(220, 260, 35, 22);
  } else {
    ellipse(155, 550, 35, 22);
  }

  //leaf13
  fill(245, 175, 45);

if (second() < 39) {
    ellipse(255, 245, 35, 22);
  } else {
    ellipse(195, 550, 35, 22);
  }


  //leaf14
  fill(220, 110, 40);

  if (second() < 42) {
    ellipse(345, 245, 35, 22);
  } else {
    ellipse(235, 550, 35, 22);
  }
  //leaf15
  fill(235, 145, 30);

  if (second() < 45) {
    ellipse(385, 260, 35, 22);
  } else {
    ellipse(275, 550, 35, 22);
  }

  //leaf16
  fill(200, 70, 30);
  if (second() < 48) {
    ellipse(245, 290, 35, 22);
  } else {
    ellipse(320, 550, 35, 22);
  }

  //leaf17
  fill(240, 155, 40);
  if (second() < 51) {
    ellipse(275, 270, 35, 22);
  } else {
    ellipse(365, 550, 35, 22);
  }

  //leaf18
  fill(215, 95, 35);
  if (second() < 54) {
    ellipse(330, 275, 35, 22);
  } else {
    ellipse(410, 550, 35, 22);
  }
  //leaf19
  fill(245, 175, 50);
  if (second() < 57) {
    ellipse(365, 295, 35, 22);
  } else {
    ellipse(455, 550, 35, 22);
  }
}

//description: my clock is an autumn tree. every 3 sec, one leaf falls to the ground. after 60 sec, the leaves come bacl and the clock starts again. 
//process:my 3 ideas was mealting ice, sunset, and falling leaves. i chose the falling leaves because it shows the passage of time more directly. 
//reflection: i learned how to use second with if and else. this project also helped me understand that time does not always need to be shown with numbers. 
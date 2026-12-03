function setup() {
  createCanvas(400, 600);
  noLoop();
}

function draw() {
  background(255);

  drawLowerBody(200, 500, 1);
  drawUpperBody(200, 200, 1);
  drawHead(200, 0, 1);
}


// HEAD - （dq）
function drawHead(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  // face
  fill(175, 0, 0);
  ellipse(0, 125, 134, 134);

  // hat
  fill(0);
  rect(-50, 18, 100, 55);
  rect(-101, 73, 202, 17);

  // eyes
  ellipse(-39, 119, 8, 43);
  ellipse(39, 119, 8, 43);

  // beak
  triangle(-12, 125, 24, 160, -92, 198);

  pop();
}


// UPPER BODY - (shuzheng)
function drawUpperBody(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  fill(70, 120, 75);
  rect(-45, 0, 90, 190);

  // left leaf arm
  fill(90, 150, 90);
  ellipse(-85, 75, 90, 40);

  // right leaf arm
  ellipse(85, 75, 90, 40);

  // body middle line
  fill(40, 80, 45);
  rect(-3, 0, 6, 190);

  // buttons
  fill(180, 150, 210);
  ellipse(0, 55, 12, 12);
  ellipse(0, 95, 12, 12);
  ellipse(0, 135, 12, 12);

  pop();
}


// LOWER BODY - (janet)
function drawLowerBody(x, y, s) {
  push();

  translate(x, y);
  scale(s);

  // Left leg
  fill(245, 145, 190);
  noStroke();

  rect(-55, -75, 45, 125, 20);

  // Right leg
  rect(10, -75, 45, 125, 20);

  // Left shoe
  fill(250, 180, 210);
  noStroke();

  ellipse(-32, 60, 75, 45);

  // Left shoe sole
  fill(210, 80, 145);

  arc(
    -32,
    65,
    75,
    25,
    0,
    PI
  );

  // Right shoe
  fill(250, 180, 210);

  ellipse(32, 60, 75, 45);

  // Right shoe sole
  fill(210, 80, 145);

  arc(
    32,
    65,
    75,
    25,
    0,
    PI
  );

  // Small shoe details
  stroke(220, 105, 160);
  strokeWeight(3);

  noStroke();

  pop();
}
//Shuzheng Fu, Partner with Janet Dong & DQ Lin
//Shuzheng Fu background story: this cactus plant comes from a small planet called Nopal-7. it accidentally feel to Earth during a space storm and landed in the middle of a desert. it can walk around using its roots as legs and stores energy from sunlight. every night, it walks around the desert collecting strange objects, hoping one of them can help it return to its planet.  
//Janet Dong background story: my sea urchin avatar is very shy and kind. however, it is difficult for her to make friends because of her sharp spikes. other sea creatures are sometimes afraid to getclose to her because they think her spikes might hurt them. even though she looks scary from the outside, she is actually very gentle and just wants to make friends. 
//DQ Lin background story: she was once a girl, but she did something wrong and was punished by and angle. she was turned into a crow, the bird the angel hated the most. although she became entirely a crow, she refused to accept that she was no longer human. every morning, she put on a black coat and a top hat, dressing as the person she used to be. she spent the rest of her life trapped between a body she could not change and an identity she could not let go. 
//new background story: she used to be a girl, but after being cursed by an angel, her body began to change. her head became acrow, shile a strange plant from the planet Nopal-7 started growing through her body. the curse also gave her soft pink legs covered with the same strange energy as a sea urchin. even though she looks scary and unusual, she is actually shy and gentle. she now wanders alone, trying to find someone who is not afraid of what she has become. 
//Design process: we each designed our own character and separated it into a head, upper body and lower body. then we exchanged different body parts with each other. for my final character, i used dq's crow head, my plant body and janet's pink legs. i combined the three parts in p5js using separate functions for each body part. it was interesting to see how three completely different characters could become one new character. 
//Reflection: this assignment helped me understand functions, parameters and arguments better because each body part was made with its own function. combining our different styles looked strange together but still became one character. 


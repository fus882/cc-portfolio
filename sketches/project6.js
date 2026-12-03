
let mood = [
  1, 2, 2, 1, 3, 2, 1, 2, 3, 1,
  2, 1, 3, 2, 2, 1, 3, 1, 2, 2,
  1, 3, 2, 1, 2, 3, 2, 1, 1, 2,
  3, 2, 1, 3, 2, 2, 1, 3, 2, 1,
  2, 2, 3, 1, 2, 1, 3, 2, 1, 2,
  1, 3, 2, 2, 1, 3, 2, 1, 2, 3,
  2, 1, 2, 3, 1, 2, 3, 2, 1, 2
];

let energy = [
  2, 4, 5, 3, 2, 5, 3, 4, 2, 3,
  4, 3, 2, 5, 4, 2, 3, 3, 5, 4,
  3, 2, 4, 3, 5, 2, 4, 3, 2, 5,
  2, 4, 3, 2, 5, 4, 3, 2, 4, 3,
  5, 4, 2, 3, 4, 3, 2, 5, 3, 4,
  3, 2, 5, 4, 3, 2, 4, 5, 3, 2,
  4, 3, 5, 2, 4, 3, 2, 5, 4, 3
];

let x = 50;
let y = 150;
let moving = 0;
let speed = 1;

function setup() {
  createCanvas(700, 600);
}

function draw() {
  background(20, 17, 35);

  fill(255);
  noStroke();

  textSize(25);
  text("My Week in Music", 40, 50);

  textSize(14);
  text("7 days, 70 songs", 40, 80);

  moving = moving + speed;

  if (moving > 12) {
    speed = -1;
  } else {
    if (moving < 0) {
      speed = 1;
    }
  }

  x = 50;
  y = 150;

  for (let i = 0; i < 70; i = i + 1) {

    if (mood[i] == 1) {
      fill(170, 130, 255);
    } else {
      if (mood[i] == 2) {
        fill(255, 130, 190);
      } else {
        fill(100, 180, 255);
      }
    }

    let size = energy[i] * 6;
    circle(x, y, size + moving);

    x = x + 60;

    if (x > 650) {
      x = 50;
      y = y + 60;
    }
  }

  fill(255);
  textSize(13);
  text("Purple - Calm", 40, 575);
  text("Pink - Happy", 210, 575);
  text("Blue - Sad", 380, 575);
}
//description: i tracked how music connects to my moon over seven days. i used 70 songs and recorded my moon and energy level for each one. 
//how to read: each circle represents a song and each row represents a day. purple means calm, pink means happy. and blue means sad. bigger circles mean higher energy. 
//design process: i used two arrays for moon and energy, and a for loop to draw the circles. i added movement to make the portrait feel more like music. 
//reflection: i noticed how music and my emotion are connected. i also learned that colors and shapes can show patterns but they cannot fully express how i feel. 

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(130);
  noStroke();

  for (let y = 0; y < 10; y++) {

    let c = 0;

    for (let x = 0; x < 10; x++) {

      if (c == 0) {
        fill(255);
        c = 1;
      } else {
        fill(0);
        c = 0;
      }

      let a = x * 60;
      let b = y * 60;

      if (mouseX > 300) {
        a = a + mouseX / 10;
      } else {
        a = a - mouseX / 10;
      }

      rect(a, b, 60, 55);
    }
  }
}
//i wanted to create a simple optical illusion using black and white squares. i tried different patterns and decided to use repeated squares because they create a strong visual effect. 
//i used nested for loops to draw the squares and if/else statements to change their colors and positions. the pattern moves when the mouse moves. 
//i think this design could be used on clothing or posters to create an interesting visual effect. 
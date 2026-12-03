
let mask;
let letters = "FOO";
let spacing = 7;

function setup() {
  let canvas = createCanvas(700, 400);

  if (document.getElementById("foo-animation")) {
    canvas.parent("foo-animation");
  }

  pixelDensity(1);
  frameRate(30);

  mask = createGraphics(width, height);
  mask.pixelDensity(1);
  mask.background(0);
  mask.fill(255);
  mask.noStroke();
  mask.textFont("Arial");
  mask.textStyle(BOLD);
  mask.textAlign(CENTER, CENTER);

  let size = 280;
  mask.textSize(size);

  while (mask.textWidth("FOO") > width - 50) {
    size--;
    mask.textSize(size);
  }

  mask.text("FOO", width / 2, height / 2);
  mask.loadPixels();

  textFont("monospace");
  textAlign(CENTER, CENTER);
  noStroke();
}

function draw() {
  clear();

  fill(255, 255, 0);

  randomSeed(floor(frameCount / 4));

  for (let y = 0; y < height; y += spacing) {
    for (let x = 0; x < width; x += spacing) {

      let index = 4 * (x + y * width);

      if (mask.pixels[index] > 128) {

        let letter = random(letters.split(""));

        let offsetX = random(-4, 4);
        let offsetY = random(-4, 4);

        let size = random(5, 14);
        let angle = random(-0.5, 0.5);

        push();
        translate(x + offsetX, y + offsetY);
        rotate(angle);
        textSize(size);
        text(letter, 0, 0);
        pop();
      }
    }
  }
}

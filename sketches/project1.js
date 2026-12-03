function setup() {
	createCanvas(400,400);
}
//background
function draw() {
	background(10,15,25);
	noStroke();

//cloud 1
fill(30, 35, 55, 180);
ellipse(80, 80, 80, 25);
ellipse(55, 85, 55, 22);
ellipse(105, 85, 60, 20);

//cloud 2
fill(35, 40, 65, 170);
ellipse(220, 65, 95, 28);
ellipse(190, 70, 60, 22);
ellipse(250, 72, 65, 23);

//cloud 3
fill(25, 30, 50, 160);
ellipse(305, 145, 85, 25);
ellipse(280, 150, 55, 20);
ellipse(330, 150, 60, 20);

//small cloud
fill(40, 45, 70, 150);
ellipse(145, 135, 65, 20);
ellipse(125, 138, 40, 16);
ellipse(165, 138, 42, 17);
	
//snowground
fill(235,240,245);
	rect(0,270,400,130);
	
//frozen lake
	fill(100,190,210);
	ellipse(200,310,270,85);
	
//ice reflection
	blendMode(SCREEN);
	fill(100,160,200,80);
	ellipse(185,300,170,25);
	blendMode(BLEND);

//snowflakes
	fill(255);
	circle(50,60,6);
	circle(100,100,5);
	circle(160,50,7);
	circle(220,120,4);
	circle(280,70,6);
	circle(340,140,5);
	circle(80,180,4);
	circle(190,190,6);
	circle(310,200,5);

//tree 1 - back left
push();
translate(95,235);

stroke(90,60,40);
strokeWeight(4);
line(0,0,0,45);

noStroke();
fill(22,65,50);
triangle(-18,20,0,-20,18,20);
triangle(-22,35,0,-5,22,35);
triangle(-25,50,0,10,25,50);

fill(240,245,250);
triangle(-10,5,0,-20,10,5);

pop();
	
//moon
	fill(255)
	circle(340,50,70);
	push();
	translate(340,50);
	fill(128,128,128,80);
	circle (-20,5,8);
	circle(21,-15,6);
	circle(10,4,20);
	circle(3,11,15);
	circle(-11,20,9);
	circle(11,-20,9);
	circle(-7,-19,7)
	pop();
//stars
	fill(255,255,200);
	circle(30,35,3);
	circle(75,80,2);
	circle(130,30,3);
	circle(185,85,2);
	circle(245,35,3);
	circle(300,110,2);
	circle(370,90,3);

//moon reflection on the lake
	noStroke();
	fill(255,255,220,70);
	ellipse(260,305,70,12);
	fill(255,255,220,35);
	ellipse(260,315,100,8);

//ice cracks
	stroke(220,245,255,150);
	strokeWeight(2);
	line(130,310,155,300);
	line(155,300,170,310);
	line(155,300,160,285);
	line(240,320,260,305);
	line(260,305,280,315);
	line(260,305,270,290);

//tree 2 - the left
	push();
	translate(45,220);

//tree trunk
	stroke(90,60,40);
	strokeWeight(7);
	line(0,0,0,70);

//tree leaves
	noStroke();
	fill(25,70,55);
	triangle(-30,45,0,-25,30,45);
	triangle(-35,65,0,0,35,65);
	triangle(-40,85,0,20,40,85);

//snow on tree
	fill(240,245,250);
	triangle(-18,20,0,-25,18,20);
	triangle(-22,45,0,0,22,45);

	pop();
//tree 3 - middle right
push();
translate(320,225);

stroke(90,60,40);
strokeWeight(6);
line(0,0,0,60);

noStroke();
fill(20,70,50);
triangle(-25,30,0,-30,25,30);
triangle(-30,50,0,-5,30,50);
triangle(-35,70,0,15,35,70);

fill(240,245,250);
triangle(-15,5,0,-30,15,5);
triangle(-20,25,0,-5,20,25);

pop();
//tree 4 - far right
push();
translate(390,240);

stroke(90,60,40);
strokeWeight(4);
line(0,0,0,40);

noStroke();
fill(18,60,45);
triangle(-17,18,0,-18,17,18);
triangle(-21,32,0,-3,21,32);
triangle(-24,45,0,8,24,45);

fill(240,245,250);
triangle(-10,3,0,-18,10,3);

pop();
//curved bridge
	push();
	translate(200,275);
	rotate(-0.03);
	noFill();
	stroke(110,75,45);
	strokeWeight(18);
	arc(0,20,300,90,PI,TWO_PI);
	pop();
//bridge railing
	push();
	translate(200,275);
	rotate(-0.03);

	noFill();
	stroke(150,100,60);
	strokeWeight(3);

	arc(0,5,290,80,PI,TWO_PI);

//bridge posts
	line(-120,-10,-120,20);
	line(-80,-25,-80,10);
	line(-40,-35,-40,5);
	line(0,-38,0,3);
	line(40,-35,40,5);
	line(80,-25,80,10);
	line(120,-10,120,20);

	pop();
}

//partner description and reflection

//Name: Shuzheng Fu Partner: Yilia Tian

//Partner's Description: on a pitch-black night, heavy snow was falling. snowflakes drifted down from the sky and covered the ground in a blanket of white. there was a frozen lake with a curved bridge over it.

//1. the language my partner used to describe the image: my partner described a dark night with heavy snow falling from the sky. the snow covered the ground and made everything look white, and there was a frozen lake with a curved bridge over it. the description was simple and clear, but it did not include many specific details about colors, shapes or the exact appearance of the bridge and lake. 

//2. my interpretation of the image: when i read the description, i imagined a quiet and cold winter night. i pictured a dark blue-black sky, white snowy ground, a blue frozen lake, and a brown curved bridge across the lake. i also added trees around the lake to make scene feel more like a winter forest. I added a moon, stars, and dark clouds in the sky because i wanted the background to feel less empty and make the nighttime atmosphere stronger. i also added cracks and reflections on the frozen lake to make the ice look more detailed. these elements were not included in my partner's original description, so they came from my own interpretation. 

//3. the depiction of the image using code: i used basic 2D shapes to create the scene. I used circles for the snowflakes, stars and moon. I used ellipses for the frozen lake, the clouds and the reflections on the ice. i used rectangles for the snowy ground, triangles for the trees and an arc for the curved bridge. i also used lines to create the bridge railings and cracks in the ice. i used fill() to create different colors and transparency, and blendMode() to create a reflection effect on the frozen lake. I used push(), pop(), translate(), and rotate() to position the bridge, trees and moon details without changing the position of the other objects. 

//4. differences in interpretation: there were several difference between my partner's original description. my partner only described the main elements of the scene, such as the snow, frozen lake and curved bridge. she did not describe the exact colors, shapes or background details, so I had to make many cisual decisions myself. for example, I added trees, dark clouds, stars, a moon, ice cracks, reflection and railings on the bridge. I also chose the colos and sizes of each object. when i translated the idea into code, the objects became more simple and geometric because i created them using basic shapes. the final image is not an exact copy of my partner's memory, but my own visual interpretation of her description through code. 

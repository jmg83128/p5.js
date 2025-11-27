let bgColor = 255;
let circleX = 150;
let circleY = 100;
let speed = 10;
let scaleFactor = 0.5;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(bgColor);
  fill(0);
  curve(2500, 50, 390, 200, 500, 2000, 50, 300);
  curve(-1000, 500, 210, 220, 280, 1000, 500, 3000);
  
  //목
  fill(255,224,189);
  square(285,290,40);  
  
  //옷
  fill(173,216,230);
  ellipse(305,400,300,150);
  
  fill(0);
  curve(-1000, 500, 210, 200, 200, 1000, 500, 3000);
  
  //얼굴/귀
  fill(255,224,189);
  arc(210,200,30,40,radians(90),radians(300));
  arc(390,200,30,40,radians(220),radians(200));
  ellipse(300,200,180,200);
  

  
  //눈썹
  fill(85,60,50);
  rect(320,180,40,10);
  rect(240,180,40,10);
  triangle(360,180,360,190,370,190);
  triangle(240,180,240,190,230,190);
  stroke('rgb(85,60,50)')
  
  //눈
  fill(255);
  arc(260,210,40,15,radians(180),radians(0));
  arc(260,210,40,20,radians(0),radians(180));
  arc(340,210,40,15,radians(180),radians(0));
  arc(340,210,40,20,radians(0),radians(180));
  
  //눈동자
  fill(0);
  ellipse(260,210,15,15);
  ellipse(340,210,15,15);
  fill(255);
  ellipse(262,207,5,5);
  ellipse(342,207,5,5);
  
  //코
  line(300,215,300,230);
  line(300,230,295,235);
  line(295,235,300,240);
  
  //입술
  fill(255,182,193);
  arc(300,265,50,25,radians(0),radians(180));
  arc(286,265,25,10,radians(180),radians(0));
  arc(311,265,25,10,radians(180),radians(0));
  line(277,267,322,267);
  
  //점
  fill(0);
  ellipse(260,240,2,2);
  ellipse(320,290,2,2);
  
  //앞머리
  fill(0);
  //curve(10, 10, 190, 200, 300, 100, 1050, 100);
  curve(250, 200, 290, 200, 300, 100, 250, 200);
  curve(250, 200, 300, 200, 300, 100, 250, 200);
  //curve(250, 200, 310, 200, 300, 100, 250, 200);
  curve(250, 200, 320, 200, 300, 100, 250, 200);
  //curve(50, 50, 200, 200, 300, 100, 50, 100);
  curve(50, 50, 390, 200, 300, 100, 50, 300);
  curve(50, 50, 210, 200, 300, 100, 50, 300);
  curve(300, 700, 210, 200, 300, 100, 50, 300);
  //curve(500, 500, 210, 220, 300, 1000, 500, 3000);
  
  
}


function keyPressed() {
  if (key === 'y') {
    bgColor = color(255, 255, 224);
  }
  if (key==='g') {
    bgColor = color(189, 236, 182);
  }
  if (key === 'p') {
    bgColor = color(255,192,203);
  }  
  if (key === ' ') {
    bgColor = color(255);
  }  
  background(bgColor);
}
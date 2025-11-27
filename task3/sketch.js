let bgColor = 255;
let circleX = -1000;  // 처음엔 화면 밖으로 숨김
let circleY = -1000;
let speed = 10;
let scaleFactor = 0.5;
let showCharacter = false; // 캐릭터 표시 여부


function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(bgColor);

  fill(0);
  curve(2500, 50, 390, 200, 500, 2000, 50, 300);
  curve(-1000, 500, 210, 220, 280, 1000, 500, 3000);

  // 목
  fill(255,224,189);
  square(285,290,40);  
  
  // 옷
  fill(173,216,230);
  ellipse(305,400,300,150);

  fill(0);
  curve(-1000, 500, 210, 200, 200, 1000, 500, 3000);

  // 얼굴/귀
  fill(255,224,189);
  arc(210,200,30,40,radians(90),radians(300));
  arc(390,200,30,40,radians(220),radians(200));
  ellipse(300,200,180,200);

  // 눈썹
  fill(85,60,50);
  rect(320,180,40,10);
  rect(240,180,40,10);
  triangle(360,180,360,190,370,190);
  triangle(240,180,240,190,230,190);
  stroke('rgb(85,60,50)');
  
  // 눈
  fill(255);
  arc(260,210,40,15,radians(180),radians(0));
  arc(260,210,40,20,radians(0),radians(180));
  arc(340,210,40,15,radians(180),radians(0));
  arc(340,210,40,20,radians(0),radians(180));

  // 눈동자
  //fill(0);
 // ellipse(260,210,15,15);
  //ellipse(340,210,15,15);
  //fill(255);
 // ellipse(262,207,5,5);
  //ellipse(342,207,5,5);
  
  let maxEyeMove = 7;
  let leftEyeX = 260;
  let leftEyeY = 210;
  let rightEyeX = 340;
  let rightEyeY = 210;
  // 눈동자가 이동 가능한 최대 거리 (x, y축 따로)
  let moveX = 10;
  let moveY = 5;

let dxMax = 6;
let dyMax = 1;

// 마우스 - 눈 중심 거리(각축별로 제한)
let leftDX = constrain(mouseX - leftEyeX, -dxMax, dxMax);
let leftDY = constrain(mouseY - leftEyeY, -dyMax, dyMax);
let rightDX = constrain(mouseX - rightEyeX, -dxMax, dxMax);
let rightDY = constrain(mouseY - rightEyeY, -dyMax, dyMax);

fill(0);
ellipse(leftEyeX + leftDX, leftEyeY + leftDY, 15, 15);
ellipse(rightEyeX + rightDX, rightEyeY + rightDY, 15, 15);

fill(255);
ellipse(leftEyeX + leftDX + 3, leftEyeY + leftDY - 3, 5, 5);
ellipse(rightEyeX + rightDX + 3, rightEyeY + rightDY - 3, 5, 5);

  // 코
  line(300,215,300,230);
  line(300,230,295,235);
  line(295,235,300,240);

  // 입술
  fill(255,182,193);
  arc(300,265,50,25,radians(0),radians(180));
  arc(286,265,25,10,radians(180),radians(0));
  arc(311,265,25,10,radians(180),radians(0));
  line(277,267,322,267);

  // 점
  fill(0);
  ellipse(260,240,2,2);
  ellipse(320,290,2,2);

  // 앞머리
  fill(0);
  curve(250, 200, 290, 200, 300, 100, 250, 200);
  curve(250, 200, 300, 200, 300, 100, 250, 200);
  curve(250, 200, 320, 200, 300, 100, 250, 200);
  curve(50, 50, 390, 200, 300, 100, 50, 300);
  curve(50, 50, 210, 200, 300, 100, 50, 300);
  curve(300, 700, 210, 200, 300, 100, 50, 300);

  if (showCharacter) {
        if (keyIsDown(LEFT_ARROW)) circleX -= speed;
    if (keyIsDown(RIGHT_ARROW)) circleX += speed;
    if (keyIsDown(UP_ARROW)) circleY -= speed;
    if (keyIsDown(DOWN_ARROW)) circleY += speed;
    
    drawCharacter(circleX, circleY, scaleFactor);
  }
  
  
}

function drawCharacter(x, y, s) {
  fill(147,113,96);
  noStroke();
  ellipse(x + 40*s, y - 60*s, 40*s, 23*s);
  ellipse(x - 40*s, y - 60*s, 40*s, 23*s);

  stroke(0);
  fill(227,193,154);
  ellipse(x, y, 130*s, 120*s);

  fill(255);
  line(x - 50*s, y - 10*s, x - 10*s, y - 10*s);
  line(x + 10*s, y - 10*s, x + 50*s, y - 10*s);
  arc(x - 30*s, y - 10*s, 40*s, 50*s, 0, PI);
  arc(x + 30*s, y - 10*s, 40*s, 50*s, 0, PI);

  fill(0);
  line(x - 40*s, y - 10*s, x - 20*s, y - 10*s);
  line(x + 20*s, y - 10*s, x + 40*s, y - 10*s);
  arc(x - 30*s, y - 10*s, 25*s, 35*s, 0, PI);
  arc(x + 30*s, y - 10*s, 25*s, 35*s, 0, PI);

  fill(255);
  ellipse(x - 37*s, y, 7*s, 8*s);
  ellipse(x + 23*s, y, 7*s, 8*s);

  fill(227,193,154);
  ellipse(x + 42*s, y + 18*s, 1*s, 1*s);

  noStroke();
  fill(255);
  ellipse(x, y + 15*s, 25*s, 21*s);
  ellipse(x, y + 40*s, 80*s, 35*s);

  stroke(0);
  fill(0);
  ellipse(x, y + 15*s, 12*s, 10*s);

  strokeWeight(3);
  line(x - 10*s, y + 40*s, x + 12*s, y + 40*s);
  strokeWeight(2);
  stroke(0);

  fill(147,113,96);
  ellipse(x - 30*s, y - 20*s, 17*s, 4*s);
  ellipse(x + 30*s, y - 20*s, 17*s, 4*s);

  fill(147,113,96);
  noStroke();
  ellipse(x + 55*s, y - 47*s, 25*s, 35*s);
  ellipse(x - 55*s, y - 47*s, 25*s, 35*s);

  stroke(0);
}

function keyPressed() {
  if (key === 'q') {
    bgColor = color(255, 255, 224);
  }
  if (key === 'w') {
    bgColor = color(189, 236, 182);
  }
  if (key === 'e') {
    bgColor = color(255, 192, 203);
  }  
  if (key === ' ') {
    bgColor = color(255);
    
  }
  if (key === 'o'){
  circleX = 100;
  circleY = 100;
  showCharacter = true;}
  
  if (key === 'd'){
    showCharacter = false;
  }
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}


function setup() {
  createCanvas(600, 400);
  background(250);
  colorMode(RGB,255,255,255);
}

function draw() {
  background(250);
  
  let scale = (sin(frameCount*0.05)+1)*0.5;
  let size = map(scale,0,1,0,20);
  let size2 = map(scale,0,1,0,40);
  
  let eye = sin(frameCount*0.2)*0.9;
  
  let p1 = map(sin(frameCount *0.03),-1,1,200,255);
  let p2 = map(sin(frameCount*0.03 + PI/3),-1,1,140,200);
  let p3 = map(sin(frameCount*0.03 +2*PI/3),-1,1,180,255);
  
  let pp1 = map(sin(frameCount *0.03),-1,1,190,230);
  let pp2 = map(sin(frameCount*0.03 + PI/3),-1,1,178,200);
  let pp3 = map(sin(frameCount*0.03 +2*PI/3),-1,1,180,230);
  
   
  let pu1 = map(sin(frameCount *0.03),-1,1,50,150);
  let pu2 = map(sin(frameCount*0.03 + PI/3),-1,1,100,200);
  let pu3 = map(sin(frameCount*0.03 +2*PI/3),-1,1,150,220);
  
  fill(pu1,pu2,pu3);
  rect(0,0,100,600);
  
  fill(200, 230, 255);
  rect(50,60,100,500);
  rect(150,0,105,50);
  fill(70, 130, 150);
  rect(30,100,80,150);
  rect(150,0,105,50);
  rect(300,250,340,350);
  
  fill(pu1,pu2,p1);
  rect(200,150,370,45);
  
  fill(p1,pp2,p3);
  rect(200,300,240,380);
  
  fill(176, 224, 230);
  rect(0,300,260,40);
  fill(135, 206, 235);
  rect(300,50,350,90);
  fill(255, 160, 122);
  rect(170,20,190,150);
  
  fill(p1,pp2,pu3);
  rect(270,280,300,40);
  fill(255, 99, 71);
  rect(380,380,100,100);
  
  let cir1 = 100;
  let current = cir1 + size;
  fill(p1,p2,p3);
  ellipse(150,200,current, current);
  
  
  let cir2 =100;
  let current2 = cir2 + size2;
  fill(pp1,pp2,pp3);
  ellipse(450,40,current2,current);
  
  
  //얼굴
  let baseW = 150; 
  let baseH = 120; 
  let currentW = baseW + size * 0.5;
  let currentH = baseH + size * 0.3;
  let baseX = 300;
  let baseY = 50;
  let currentX = baseX - (currentW - baseW) / 2;
  let currentY = baseY - (currentH - baseH) / 2;
  
  fill(170, 174, 178); 
  rect(currentX, currentY, currentW, currentH);
  
  let lineOffsetX = currentX - baseX; 
  let lineOffsetY = currentY - baseY; 
  let lineExpandW = currentW - baseW; 
  let lineExpandH = currentH - baseH; 
  
line(330 + lineOffsetX, 30 + lineOffsetY, 
       480 + lineOffsetX + lineExpandW, 30 + lineOffsetY); 
  line(330 + lineOffsetX, 30 + lineOffsetY, 
       330 + lineOffsetX, 150 + lineOffsetY + lineExpandH);
  line(330 + lineOffsetX, 150 + lineOffsetY + lineExpandH, 
       480 + lineOffsetX + lineExpandW, 150 + lineOffsetY + lineExpandH);
  line(480 + lineOffsetX + lineExpandW, 30 + lineOffsetY, 
       480 + lineOffsetX + lineExpandW, 150 + lineOffsetY + lineExpandH);

  fill(255, 165, 0);
  rect(320,90,30,20);
  rect(390,90,30,20);


  fill(255, 165, 0);
  rect(320,90,30,20);
  rect(390,90,30,20);
  
  //눈
  fill(0);
  ellipse(330 + eye,100,10,10);
  ellipse(400 + eye,100,10,10);
  
  
  triangle(370,125,330,170,390,129);
  
  noStroke();
  fill(255);
  ellipse(380,130,20,20);
  ellipse(365,130,20,20);
  stroke(0);
  
  
  //몸
  fill(170, 174, 178);
  rect(320, 170, 200, 180);
  
  noFill();
  rect(350,150,200,180);
  
  
  noStroke();
  fill(0,100,0);
  rect(370,200,10,20);
  fill(2, 48, 32);
  rect(380,210,10,20);
  fill(52, 83, 66);
  rect(390,190,10,30);
  fill(34,139,32);
  rect(400,220,10,15);
  fill(53,94,59);
  rect(400,200,10,10);
  fill(0,100,0);
  rect(410,230,10,20);
  rect(430,200,10,20);
  
  fill(128,0,128);
  rect(375,215,10,20);
  
  fill(148, 0, 211);
  rect(410,210,10,10);
  
  //몸 검정
  fill(0);
  //rect(440,300,30,30);
  rect(460,250,30,20);
  rect(350,320,50,20);
  stroke(0);
  
  //발
  fill(255,80,0);
  noStroke();
  rect(180,280,60,10);
  quad(150,270,210,280,170,280);
  quad(150,280,220,280,190,290);
  quad(150,295,230,280,210,290);
  stroke(0);
  
  
  
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 10);
  }

}
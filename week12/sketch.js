let classifier;
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/EzidhNhxw/';
let video;
let squareView; // square copy of the video, like Teachable Machine uses
let label = "";
let confidence = 0; 

let poses = ["jazz hands", "fist bump", "peace"]; 
let target = ""; // pose in current round
let simonSays = true;   
let didIt = false; // player w right pose
let messedUp = false;  
let wrongStart = 0;  
let state = "announce";  
let score = 0;
let phaseStart = 0; // when current phase started
let announceTime = 2000; 
let playTime = 4000;  
let vidW = 800; // how big the video is drawn
let vidH = 600; 

function preload() {
  classifier = ml5.imageClassifier(imageModelURL + 'model.json');
}

function setup() {
  createCanvas(windowWidth, windowHeight); 
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  squareView = createGraphics(480, 480); // sq pic sent to model

  classifyVideo();
  newRound();  
}

function draw() {
  background(0);

  if (state == "announce") {
    drawAnnounce();
    if (millis() - phaseStart > announceTime) {
      state = "play";
      phaseStart = millis();
    }
  } else if (state == "play") {
    drawPlay();
    checkPlay();
  } else if (state == "gameover") {
    drawGameOver();
  }
}

function drawAnnounce() {
  background(30, 140, 100); 
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(width / 9);
  if (simonSays) {
    text("SIMON SAYS\n" + target, 50, 50, width - 100, height - 100);
  } else {
    text(target, 50, 50, width - 100, height - 100);
  }
}

// cam screen w countdown
function drawPlay() {
  push();
  translate((width + vidW) / 2, (height - vidH) / 2);
  scale(-1, 1);
  image(video, 0, 0, vidW, vidH);
  pop();

  // countdown
  let secondsLeft = max(0, floor((playTime - (millis() - phaseStart)) / 1000));
  fill(255);
  stroke(0);
  textAlign(CENTER, CENTER);
  textSize(100);
  text(secondsLeft, width / 2, height / 2);
  noStroke();

  // score at the top
  textSize(24);
  text("score: " + score, width / 2, 40);
}

function checkPlay() {
  let timeUp = millis() - phaseStart > playTime;
  let holding = false;
  if (label == target && confidence > 0.6) {
    holding = true;
  }

  if (simonSays) {
    if (holding) {
      didIt = true; 
    }

    if (timeUp) {
      if (didIt) {
        score = score + 1;
        newRound();
      } else {
        state = "gameover";
      }
    }
  } else {
    // trick round 
     if (holding) {
      if (wrongStart == 0) {
        wrongStart = millis();  
      }
      if (millis() - wrongStart > 600) {
        messedUp = true; 
      }
    } else {
      wrongStart = 0;  
    }

    if (timeUp) {
      if (messedUp) {
        state = "gameover";
      } else {
        score = score + 1; 
        newRound();
      }
    }
  }
}

function drawGameOver() {
  background(0);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(width / 12);
  text("GAME OVER", width / 2, height / 2 - 40);
  textSize(40);
  text("score: " + score, width / 2, height / 2 + 40);
  textSize(24);
  text("click to play again", width / 2, height / 2 + 100);
}

// starts new game  
function mousePressed() {
  if (state == "gameover") {
    score = 0;
    newRound();
  }
}

function newRound() {
  let oldTarget = target;
  while (target == oldTarget) {
    target = random(poses);
  }

  simonSays = random(1) < 0.6;
  didIt = false;
  messedUp = false;  
  wrongStart = 0; // reset mistake timer
  state = "announce";
  phaseStart = millis();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function classifyVideo() {
  squareView.push();
  squareView.translate(480, 0);
  squareView.scale(-1, 1);      
  squareView.image(video, -80, 0, 640, 480);   
  squareView.pop();
  classifier.classify(squareView, gotResult);  
}

function gotResult(error, results) {
  if (error) {
    console.error(error);
    return;
  }
  label = results[0].label;
  confidence = results[0].confidence;  
  classifyVideo();
}
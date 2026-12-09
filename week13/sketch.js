let video;
let handPose;
let hands = [];
let faceMesh;
let faces = [];
let options = { maxFaces: 1, refineLandmarks: false, flipped: false };
let liquors = ["tequila", "vodka", "wine"];
let drinks = [
  ["margarita", "paloma", "tequila sunrise"],   // tequila drinks
  ["moscow mule", "cosmopolitan", "espresso martini"], // vodka drinks
  ["red wine", "white wine", "sparkling wine"]   // wine
];
let drinkColors = [
  [[200, 230, 80], [255, 130, 120], [255, 150, 40]],  // margarita, paloma, tequila sunrise
  [[230, 210, 120], [220, 40, 90], [60, 35, 25]],     // moscow mule, cosmopolitan, espresso martini
  [[130, 20, 40], [240, 230, 150], [250, 235, 170]]   // red wine, white wine, sparkling wine
];

// recipes line up with the drinks list above
// each one is [name, "bottle" or "cup", perfect amount in oz, color]
// the FIRST ingredient is always the alcohol that decides how strong it is
let recipes = [
  [ // tequila drinks
    [["tequila", "bottle", 2, [235, 215, 150]], ["triple sec", "cup", 1, [255, 190, 90]], ["lime juice", "cup", 1, [170, 220, 60]]],
    [["tequila", "bottle", 2, [235, 215, 150]], ["lime juice", "cup", 0.5, [170, 220, 60]], ["grapefruit soda", "bottle", 4, [255, 130, 120]]],
    [["tequila", "bottle", 2, [235, 215, 150]], ["orange juice", "cup", 4, [255, 160, 30]], ["grenadine", "bottle", 0.5, [200, 20, 40]]]
  ],
  [ // vodka drinks
    [["vodka", "bottle", 2, [210, 235, 255]], ["lime juice", "cup", 0.5, [170, 220, 60]], ["ginger beer", "bottle", 4, [220, 190, 110]]],
    [["vodka", "bottle", 1.5, [210, 235, 255]], ["triple sec", "cup", 1, [255, 190, 90]], ["cranberry juice", "cup", 1, [190, 20, 60]], ["lime juice", "cup", 0.5, [170, 220, 60]]],
    [["vodka", "bottle", 2, [210, 235, 255]], ["coffee liqueur", "bottle", 1, [90, 50, 30]], ["espresso", "cup", 1, [50, 28, 18]]]
  ],
  [ // wine (just pour it)
    [["red wine", "bottle", 5, [130, 20, 40]]],
    [["white wine", "bottle", 5, [240, 230, 150]]],
    [["sparkling wine", "bottle", 5, [250, 235, 170]]]
  ]
];

// where the ingredients sit on screen
let spots = [[80, 220], [560, 220], [190, 220], [450, 220]];

let stage = 0;          // 0 = pick a liquor, 1 = pick a drink, 2 = make it, 3 = drink it, 4 = blackout
let chosenLiquor = 0;
let chosenDrink = 0;
let lastChoice = -1;    // which menu box you were pointing at last frame
let dwellTimer = 0;     // counts frames you hold still on one box
let level = 100;        // how full the glass is (100 = full, 0 = empty)
let waveAmount = 0;     // how wavy  screen is
let cnv;

// making the drink
let step = 0;           // which ingredient you're on
let poured = [];        // how much of each ingredient is in the cup
let grabbing = false;   // are you holding the ingredient
let openFrames = 0;     // counts frames your hand is not a fist
let pouring = false;
let mixAmount = 0;      // 0 = not mixed, 100 = mixed
let lastStirX = 0;
let strength = "right"; // "weak", "right", or "strong"
let blackoutStart = 0;
let lastStirY = 0;
let lastFistX = 0;      // where your fist was last (to check where you dropped the garnish)
let lastFistY = 0;
let drinksHad = 0;      // tally of drinks you've had

// which drinks get shaken instead of stirred (same layout as the drinks list)
let shaken = [
  [true, false, false],   // margarita is shaken
  [false, true, true],    // cosmopolitan + espresso martini are shaken
  [false, false, false]
];

// garnishes are [name, shape, color], null = no garnish (same layout as the drinks list)
let garnishes = [
  [["lime wedge", "wedge", [170, 220, 60]], ["lime wedge", "wedge", [170, 220, 60]], ["cherry", "cherry", [200, 20, 40]]],
  [["lime wedge", "wedge", [170, 220, 60]], ["orange peel", "wedge", [255, 150, 30]], ["coffee beans", "beans", [70, 40, 25]]],
  [null, null, null]
];
let garnishSpot = [320, 120];

// sounds: put your own files next to sketch.js (change the names here if yours are different)
let pourFile = "pour.mp3";
let shakeFile = "shake.mp3";
let dingFile = "ding.wav";
let pourSnd;
let shakeSnd;
let dingSnd;
let mixingTimer = 0;    // keeps the shake sound going between shakes

async function setup() {
  cnv = createCanvas(640, 480);
  centerCanvas();
  loadSounds();
  textFont("Press Start 2P");

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose = await ml5.handPose();
  handPose.detectStart(video, gotHands);

  faceMesh = await ml5.faceMesh(options);
  faceMesh.detectStart(video, gotFaces);
}

function draw() {
  background(220);

  let gesture = "none";
  let pointX = 0;      // where your index finger is (flipped to match the mirror)
  let pointY = 0;
  let handX = 0;       // the middle of your hand
  let handY = 0;

  if (hands.length > 0) {
    let h = hands[0];

    // check which fingers are up (true or false for each)
    let indexUp = fingerIsUp(h.index_finger_tip, h.index_finger_pip, h.wrist);
    let middleUp = fingerIsUp(h.middle_finger_tip, h.middle_finger_pip, h.wrist);

    if (!indexUp && !middleUp) {
      gesture = "fist";
    } else if (indexUp && !middleUp) {
      gesture = "point";
    }

    pointX = width - h.index_finger_tip.x;
    pointY = h.index_finger_tip.y;
    handX = h.middle_finger_mcp.x;
    handY = h.middle_finger_mcp.y;
  }
  // start screen
  /* will b added here
  game like effect*/

  // fist = holding drink
  let holding = (stage == 3 && gesture == "fist");

  // point at top menu and hold to pick
  if (stage < 2 && gesture == "point" && pointY < 150) {
    let choice = floor(pointX / (width / 3));
    choice = constrain(choice, 0, 2);

    if (choice == lastChoice) {
      dwellTimer = dwellTimer + 1;  // still on the same box
    } else {
      dwellTimer = 0;               // moved to a new box, start over
      lastChoice = choice;
    }

// locks decision
    if (dwellTimer > 40) {
      if (stage == 0) {
        chosenLiquor = choice;
        stage = 1;
      } else {
        chosenDrink = choice;
        startMaking();
      }
      dwellTimer = 0;
      lastChoice = -1;
    }
  } else {
    dwellTimer = 0;
    lastChoice = -1;
  } //addint boops ??? to selection

  // pouring + mixing (flip handX so it matches the mirror)
  if (stage == 2) {
    makeDrink(gesture, width - handX, handY);
  }

  // pour + shake sounds play while you do them
  mixingTimer = max(mixingTimer - 1, 0);
  loopSound(pourSnd, stage == 2 && pouring);
  loopSound(shakeSnd, stage == 2 && mixingTimer > 0 && shaken[chosenLiquor][chosenDrink]);

  // drink clsoe to mouth
  let drinking = false;
  if (holding && faces.length > 0) {
    let mouth = faces[0].keypoints[13]; // point 13 is the middle of the lips
    if (dist(handX, handY, mouth.x, mouth.y) < 120) {
      drinking = true;
    }
  }

  // glass empties waves pop in
  if (drinking) {
    level = level - 0.5;

    if (strength == "weak") {
      // same waves but only for the first few sips
      if (level > 80) {
        waveAmount = min(waveAmount + 2.5, 40);
      }
    } else {
      waveAmount = min(waveAmount + 0.3, 40);
    }

    // too strong = black out halfway through
    if (strength == "strong" && level <= 50) {
      stage = 4;
      blackoutStart = millis();
      drinksHad = drinksHad + 1;
    }

    // empty glass = go back to menu
    if (level <= 0) {
      stage = 0;
      level = 100;
      drinksHad = drinksHad + 1;
    }
  }

  // waves calm down (weak drinks calm down way faster)
  if (strength == "weak") {
    waveAmount = waveAmount * 0.92;
  } else {
    waveAmount = waveAmount * 0.99;
  }

  // start mirroring (move to the right edge, then flip left-right)
  push();
  translate(width, 0);
  scale(-1, 1);

  // sin() = smooth back and forth # so strips make waves
  for (let y = 0; y < height; y = y + 4) {
    let offset = sin(y * 0.05 + frameCount * 0.1) * waveAmount;
    image(video, offset, y, 640, 4, 0, y, 640, 4);
  }
  if (holding && stage == 3) {
    drawGlass(handX, handY);
  }
  // stop mirroring
  pop();

  if (stage == 0) {
    drawMenu(liquors);
    showInstructions("point at a liquor", "");
  } else if (stage == 1) {
    drawMenu(drinks[chosenLiquor]);
    showInstructions("pick a drink", "");
  } else if (stage == 2) {
    drawMaking(gesture, width - handX, handY);
  } else if (stage == 3) {
    if (!holding) {
      showInstructions("make a fist to hold your", drinks[chosenLiquor][chosenDrink]);
    } else {
      showInstructions("bring it to your mouth ...", "");
    }
  } else {
    drawBlackout();
  }
  if (stage != 4) {
    drawTally();
  }
}

// reset everything for a new drink
function startMaking() {
  stage = 2;
  step = 0;
  poured = [0, 0, 0, 0];
  grabbing = false;
  openFrames = 0;
  pouring = false;
  mixAmount = 0;
  lastStirX = 0;
  lastStirY = 0;
  level = 100;
  waveAmount = 0;
  strength = "right";
}

function makeDrink(gesture, x, y) {
  let recipe = recipes[chosenLiquor][chosenDrink];
  pouring = false;

  // remember where your fist is
  if (gesture == "fist") {
    lastFistX = x;
    lastFistY = y;
  }

  // all poured, now stir or shake
  if (step >= recipe.length) {
    if (mixAmount < 100) {
      let before = mixAmount;

      if (shaken[chosenLiquor][chosenDrink]) {
        // shake = move your fist up and down
        if (gesture == "fist" && dist(x, y, 320, 260) < 170) {
          let moved = abs(y - lastStirY);
          if (moved > 6) {   // ignore tiny shaky movements
            mixAmount = mixAmount + min(moved, 40) / 20;
          }
        }
      } else {
        // stir = move your fist side to side
        if (gesture == "fist" && dist(x, y, 320, 330) < 120) {
          let moved = abs(x - lastStirX);
          if (moved > 4) {   // ignore tiny shaky movements
            mixAmount = mixAmount + min(moved, 30) / 15;
          }
        }
      }
      lastStirX = x;
      lastStirY = y;

      // you moved, so keep the shake sound on for a few more frames
      if (mixAmount > before) {
        mixingTimer = 8;
      }

      if (mixAmount >= 100) {
        mixAmount = 100;
        if (garnishes[chosenLiquor][chosenDrink] == null) {
          finishDrink();
        }
      }
      return;
    }

    // last step: garnish. pick it up, then let go over the cup
    if (!grabbing && gesture == "fist" && dist(x, y, garnishSpot[0], garnishSpot[1]) < 60) {
      grabbing = true;
      openFrames = 0;
    }
    if (grabbing) {
      if (gesture == "fist") {
        openFrames = 0;
      } else {
        openFrames = openFrames + 1;
        if (openFrames > 12) {
          grabbing = false;
          // only counts if you let go over the cup
          if (dist(lastFistX, lastFistY, 320, 340) < 90) {
            finishDrink();
          }
        }
      }
    }
    return;
  }

  let spot = spots[step];
  let perfect = recipe[step][2];

  // fist on the glowing ingredient = pick it up
  if (!grabbing && gesture == "fist" && dist(x, y, spot[0], spot[1]) < 60) {
    grabbing = true;
    openFrames = 0;
  }

  if (grabbing) {
    if (gesture == "fist") {
      openFrames = 0;
      // hold it above the cup to pour
      if (abs(x - 320) < 50 && y > 100 && y < 300) {
        pouring = true;
        // takes about 2.5 seconds to pour the perfect amount
        let amount = perfect * min(deltaTime, 100) / 2500;
        poured[step] = min(poured[step] + amount, perfect * 2);
      }
    } else {
      // wait a few frames so a camera glitch doesn't drop it
      openFrames = openFrames + 1;
      if (openFrames > 12) {
        grabbing = false;
        // only move on if you actually poured something
        if (poured[step] > perfect * 0.1) {
          step = step + 1;
          // wine doesn't need mixing
          if (step >= recipe.length && recipe.length == 1) {
            finishDrink();
          }
        }
      }
    }
  }
}

// check how much alcohol you put in
function finishDrink() {
  let perfect = recipes[chosenLiquor][chosenDrink][0][2];
  if (poured[0] < perfect * 0.75) {
    strength = "weak";
  } else if (poured[0] > perfect * 1.25) {
    strength = "strong";
  } else {
    strength = "right";
  }
  stage = 3;
  playSound(dingSnd);   // ding! ready to drink
}

function drawMaking(gesture, x, y) {
  let recipe = recipes[chosenLiquor][chosenDrink];
  let garnish = garnishes[chosenLiquor][chosenDrink];
  let isShaken = shaken[chosenLiquor][chosenDrink];
  let totalSteps = recipe.length;
  if (recipe.length > 1) {
    totalSteps = recipe.length + 1; // +1 for mixing
  }
  if (garnish != null) {
    totalSteps = totalSteps + 1;    // +1 for garnish
  }

  // title
  noStroke();
  fill(255);
  textAlign(CENTER);
  textSize(10);
  text("making: " + drinks[chosenLiquor][chosenDrink], width / 2, 32);

  // ingredients waiting on the sides
  for (let i = 0; i < recipe.length; i++) {
    let spot = spots[i];

    // yellow ring around the one you need
    if (i == step) {
      noFill();
      stroke(255, 230, 0);
      strokeWeight(4);
      ellipse(spot[0], spot[1], 105, 125);
    }

    if (!(i == step && grabbing)) {
      drawIngredient(recipe[i], spot[0], spot[1], 0);
    }

    // label (one word per line so it fits)
    noStroke();
    fill(255);
    textSize(8);
    textAlign(CENTER);
    let words = recipe[i][0].split(" ");
    for (let w = 0; w < words.length; w++) {
      text(words[w], spot[0], 298 + w * 12);
    }
  }

  drawMixingCup(recipe);

  if (step < recipe.length) {
    let name = recipe[step][0];
    let perfect = recipe[step][2];
    drawMeter(poured[step], perfect);

    if (grabbing) {
      let held = recipe[step];
      if (pouring) {
        // stream comes out of the bottle and lands on the liquid in the cup
        let landX = constrain(x, 290, 350);
        let surface = liquidTop(recipe);
        stroke(held[3][0], held[3][1], held[3][2]);
        strokeWeight(5);
        line(x, y + 15, landX, surface);
        noStroke();
        fill(held[3][0], held[3][1], held[3][2]);
        ellipse(landX, surface, 14, 5);   // little splash
        drawIngredient(held, x + 45, y, -1.9); // tipped over
        showInstructions("pouring... stop in the green zone", "open your hand when done");
      } else {
        drawIngredient(held, x, y, 0);
        showInstructions("hold the " + name + " above the cup", "open your hand to put it down");
      }
    } else {
      showInstructions("step " + (step + 1) + " of " + totalSteps + ": " + perfect + " oz " + name,
        "make a fist on it to pick it up");
    }
  } else if (mixAmount < 100) {
    // mixing bar
    noStroke();
    fill(0, 0, 0, 180);
    rect(220, 260, 200, 14);
    fill(255, 230, 0);
    rect(220, 260, 2 * min(mixAmount, 100), 14);

    if (isShaken) {
      if (hands.length > 0) {
        drawShaker(x, y);
      } else {
        drawShaker(320, 260);
      }
      showInstructions("step " + (recipe.length + 1) + " of " + totalSteps + ": shake it!",
        "make a fist and shake up and down");
    } else {
      showInstructions("step " + (recipe.length + 1) + " of " + totalSteps + ": mix it!",
        "fist over the cup, stir side to side");
    }
  } else {
    // garnish
    if (grabbing) {
      drawGarnish(garnish, x, y);
      showInstructions("drop it in the cup", "open your hand over the cup");
    } else {
      noFill();
      stroke(255, 230, 0);
      strokeWeight(4);
      ellipse(garnishSpot[0], garnishSpot[1], 90, 90);
      drawGarnish(garnish, garnishSpot[0], garnishSpot[1]);

      noStroke();
      fill(255);
      textSize(8);
      textAlign(CENTER);
      text(garnish[0], garnishSpot[0], garnishSpot[1] + 55);

      showInstructions("step " + totalSteps + " of " + totalSteps + ": add a " + garnish[0],
        "make a fist on it to pick it up");
    }
  }

  // dot so you can see where your hand is
  if (hands.length > 0) {
    stroke(0);
    strokeWeight(2);
    if (gesture == "fist") {
      fill(255, 230, 0);
    } else {
      fill(255);
    }
    ellipse(x, y, 16, 16);
  }
}

// shaker that follows your hand while you shake
function drawShaker(x, y) {
  push();
  translate(x + random(-3, 3), y);
  stroke(255);
  strokeWeight(3);
  fill(190, 195, 205);
  quad(-20, -20, 20, -20, 14, 35, -14, 35);  // body
  fill(150, 155, 165);
  rect(-14, -36, 28, 16, 4);                 // cap
  pop();
}

// lime wedge, cherry, or coffee beans
function drawGarnish(g, x, y) {
  let shape = g[1];
  let c = g[2];

  push();
  translate(x, y);
  stroke(255);
  strokeWeight(2);
  fill(c[0], c[1], c[2]);

  if (shape == "wedge") {
    triangle(-20, -12, 20, -12, 0, 22);
  } else if (shape == "cherry") {
    ellipse(0, 5, 26, 26);
    noFill();
    stroke(80, 160, 60);
    strokeWeight(3);
    line(0, -8, 8, -24);
  } else {
    ellipse(-8, 0, 16, 22);
    ellipse(8, 4, 16, 22);
  }
  pop();
}

// how many drinks you've had
function drawTally() {
  noStroke();
  fill(255);
  textSize(8);
  textAlign(LEFT);
  text("drinks: " + drinksHad, 10, 410);
}

// ---- sound ----
// uses the browser's own audio, no extra library needed.
// if a file is missing the game just stays quiet.
// note: browsers only allow sound after you've clicked or pressed a key on the page once.

function loadSounds() {
  pourSnd = new Audio(pourFile);
  pourSnd.loop = true;
  shakeSnd = new Audio(shakeFile);
  shakeSnd.loop = true;
  dingSnd = new Audio(dingFile);
}

// play once from the start
function playSound(snd) {
  if (!snd) {
    return;
  }
  snd.currentTime = 0;
  let tryPlay = snd.play();
  if (tryPlay !== undefined) {
    tryPlay.catch(function () {});
  }
}

// keep a sound looping while "on" is true, stop it when it's false
function loopSound(snd, on) {
  if (!snd) {
    return;
  }
  if (on && snd.paused) {
    let tryPlay = snd.play();
    if (tryPlay !== undefined) {
      tryPlay.catch(function () {});
    }
  } else if (!on && !snd.paused) {
    snd.pause();
  }
}

// where the top of the liquid is in the cup
function liquidTop(recipe) {
  let total = 0;
  let filled = 0;
  for (let i = 0; i < recipe.length; i++) {
    total = total + recipe[i][2];
    filled = filled + poured[i];
  }
  return 400 - min((filled / total) * 70, 90);
}

// draws a bottle or a little cup, tilt is used when pouring
function drawIngredient(thing, x, y, tilt) {
  let type = thing[1];
  let c = thing[3];

  push();
  translate(x, y);
  rotate(tilt);
  stroke(255);
  strokeWeight(3);
  fill(c[0], c[1], c[2]);

  if (type == "bottle") {
    rect(-22, -20, 44, 70, 8);  // body
    rect(-8, -48, 16, 28);      // neck
    fill(255);
    noStroke();
    rect(-16, 2, 32, 22);       // label
  } else {
    quad(-28, -25, 28, -25, 20, 30, -20, 30);
  }
  pop();
}

// the cup you're mixing into
function drawMixingCup(recipe) {
  let total = 0;
  for (let i = 0; i < recipe.length; i++) {
    total = total + recipe[i][2];
  }

  // while shaking, the drink is in the shaker so the cup looks empty
  let shaking = shaken[chosenLiquor][chosenDrink] && step >= recipe.length && mixAmount < 100;

  // stack each ingredient as a layer
  noStroke();
  let bottom = 400;
  for (let i = 0; i < recipe.length; i++) {
    let tall = (poured[i] / total) * 70;
    tall = min(tall, bottom - 310); // can't go past the rim
    let c = recipe[i][3];
    fill(c[0], c[1], c[2]);
    if (!shaking) {
      rect(280, bottom - tall, 80, tall);
    }
    bottom = bottom - tall;
  }

  // stirring blends the layers into the final color
  if (mixAmount > 0 && !shaking) {
    let c = drinkColors[chosenLiquor][chosenDrink];
    fill(c[0], c[1], c[2], mixAmount * 2.55);
    rect(280, bottom, 80, 400 - bottom);
  }

  noFill();
  stroke(255);
  strokeWeight(3);
  rect(280, 310, 80, 90);
}

// shows how much you've poured, green = just right
function drawMeter(amount, perfect) {
  let full = perfect * 2;

  noStroke();
  fill(0, 0, 0, 180);
  rect(380, 322, 18, 80);
  fill(60, 200, 90);
  rect(380, 402 - 80 * (1.25 / 2), 18, 80 * (0.5 / 2));
  fill(255);
  rect(376, 402 - 80 * (amount / full) - 2, 26, 4); // your amount

  textSize(8);
  textAlign(LEFT);
  fill(255);
  text(nf(amount, 1, 1) + " oz", 412, 367);
}

function drawBlackout() {
  let time = millis() - blackoutStart;

  // screen fades to black
  noStroke();
  fill(0, min(time / 4, 255));
  rect(0, 0, width, height);

  if (time > 1500) {
    fill(255);
    textAlign(CENTER);
    textSize(16);
    text("you blacked out", width / 2, 220);
    textSize(10);
    text("too much " + recipes[chosenLiquor][chosenDrink][0][0] + "...", width / 2, 255);
    text("drinks tonight: " + drinksHad, width / 2, 285);
  }

  // wake up and start over
  if (time > 6000) {
    drinksHad = 0;   // blacking out restarts your drinks
    stage = 0;
    level = 100;
    waveAmount = 0;
  }
}

// instruction text at the bottom
function showInstructions(line1, line2) {
  noStroke();
  fill(255);
  textSize(10);
  textAlign(CENTER);
  text(line1, width / 2, 445);
  text(line2, width / 2, 465);
  textAlign(LEFT);
}

function drawMenu(names) {
  for (let i = 0; i < 3; i++) {
    let boxX = i * (width / 3);

    // box
    fill(30, 30, 30, 200);
    stroke(255);
    strokeWeight(2);
    rect(boxX + 5, 10, width / 3 - 10, 120, 10);

    // name
    fill(255);
    noStroke();
    textSize(10);
    textAlign(CENTER);
    text(names[i], boxX + width / 6, 78);
    textAlign(LEFT);
  }
}

function drawGlass(x, y) {
  let c = drinkColors[chosenLiquor][chosenDrink];

  // gets shorter as level goes down)
  let liquidHeight = 60 * (level / 100);
  noStroke();
  fill(c[0], c[1], c[2]);
  rect(x - 20, y + 30 - liquidHeight, 40, liquidHeight);

  // glass outline
  noFill();
  stroke(255);
  strokeWeight(3);
  rect(x - 20, y - 30, 40, 60);
}

// returns true if finger is stretched out
// finger that's up has its tip farther from the wrist than its middle joint.
function fingerIsUp(tip, joint, wrist) {
  return dist(tip.x, tip.y, wrist.x, wrist.y) > dist(joint.x, joint.y, wrist.x, wrist.y);
}
function centerCanvas() {
  cnv.position((windowWidth - width) / 2, (windowHeight - height) / 2);
}
function windowResized() {
  centerCanvas();
}
function gotHands(results) {
  hands = results;
}
function gotFaces(results) {
  faces = results;
}
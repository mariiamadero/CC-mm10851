let files = [
  "letter/sign1.jpeg",
  "letter/sign2.jpeg",
  "letter/sign3.jpeg",
  "letter/sign7.jpeg",
  "letter/sign5.jpeg",
  "letter/sign6.jpeg"
];

let names = ["Salon Green", "Pharmacy Paper", "Chalkboard", "Stained White", "Banquet Red", "Butcher Yellow"];
let codes = ["19-0101 TCX", "19-0202 TCX", "19-0303 TCX", "19-0404 TCX", "19-0505 TCX", "19-0606 TCX"];
let chinese = ["发廊", "好消息", "五味鸭", "垃圾", "开放", "特別"];
let colors = [
  [92, 222, 52],
  [226, 219, 198],
  [32, 34, 42],
  [232, 228, 216],
  [176, 30, 38],
  [238, 212, 60]
];

let hasEnglish = [true, false, false, true, false, true];
let translations = [
  "City Hair Salon\nHair styling design\nPerm, dye, hair care\nBalayage (Paris painting dye)\nKeratin straightening\n",
  "Good news\nDr. Huang Huan, a Chinese\nmedicine doctor, will be at this\npharmacy every Sunday to see\npatients.\n\nSigned Kang Da Pharmacy\nOct 18, 2020\n",
  "Menu\nLotus-leaf steamed water duck*\nTaro five-flavor duck\nLotus root with oxtail\n\nThe bottom line is cut off.\n*",
  "Do not throw your\ngarbage here!\nThe paper is stained and\nwritten in marker.",
  "The upstairs hall is now open.\nWelcome.\n\nBook banquets and dinner\nfor the whole year.\n\nTwo phone numbers\nlisted for reservations",
  "Specials\nFresh Beijing duck\nPremium snowflake beef steak\nPremium wagyu beef\nBeef ribs\n\nSeveral prices are crossed\nout and rewritten by hand"
];

let cardTilt = [-0.04, 0.05, -0.02, 0.06, -0.05, 0.03];
let tapeTilt = [0.05, -0.07, 0.03, -0.04, 0.08, -0.05];
let imgs = [];
let cardX = [];
let cardY = [];
let cardS = [];
let cardW = [];
let depths = [];
let hoverAmt = [0, 0, 0, 0, 0, 0]; // how lifted each card is
let order = [0, 1, 2, 3, 4, 5];
let angle = 0;
let velocity = 0;
let idleSpeed = 0.003;
let lean = 0; // how much cards tilt
let startRot = 0; // how tilted open card
let selected = -1; // which card is open in middle
let opening = false;
let grow = 0;
let cover; // layer of color you scratch off
let brushSize = 44; // how wide scratch is
let scratchedArea = 0;
let revealed = 0;
let coverFade = 1;
let crumbs = []; // flakes that fall while you scratch
let grain; // film grain
let grainSize = 400;
let hintFade = 255;
let pressX = 0;
let pressY = 0;
let bigW = 400; // card width
let bigH = 560; // card height
let pad = 16; // white margin around color area
let photoW = bigW - pad * 2; // color area width
let photoH = 390; // color area height
let bigScale = 1; // gets set in draw so open card fits window

function preload() {
  for (let i = 0; i < files.length; i++) {
    imgs[i] = loadImage(files[i]);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  document.body.style.margin = "0";
  document.body.style.overflow = "hidden";
  textFont("Helvetica Neue");

  grain = createGraphics(grainSize, grainSize);
  for (let n = 0; n < 7000; n++) {
    grain.stroke(255, random(8, 26));
    grain.point(random(grainSize), random(grainSize));
  }

  let wanted = photoW / photoH;
  for (let i = 0; i < imgs.length; i++) {
    let w = imgs[i].width;
    let h = imgs[i].height;
    if (w / h > wanted) {
      let newW = h * wanted;
      imgs[i] = imgs[i].get((w - newW) / 2, 0, newW, h);
    } else {
      let newH = w / wanted;
      imgs[i] = imgs[i].get(0, (h - newH) / 2, w, newH);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function textAlphaFor(i) {
  return constrain((cardW[i] - 0.55) / 0.3, 0, 1);
}

function ringRot(i) {
  return cardTilt[i] + lean + sin(frameCount * 0.02 + i) * 0.02;
}

function dimFor(i) {
  return 255 * (1 - depths[i]) * 0.85; // back cards are covered by more black
}

function draw() {
  background(0);

  if (selected == -1) {
    angle += velocity;
    // slowly ease speed back to idle drift
    velocity += (idleSpeed - velocity) * 0.03;
  }
  lean = constrain(velocity * 6, -0.2, 0.2); // faster it spins, more cards lean

  let radiusX = min(width * 0.36, 520); // how wide oval is
  let radiusY = height * 0.10; // how tall oval is
  let centerY = height / 2 - radiusY * 0.6;
  bigScale = min(1, (height - 80) / bigH); // shrink open card if window is short

  // film grain tiled across whole screen
  for (let x = 0; x < width; x += grainSize) {
    for (let y = 0; y < height; y += grainSize) {
      image(grain, x, y);
    }
  }

  // a soft white glow under ring
  softGlow(width / 2, centerY, radiusX * 1.7, radiusY * 3.4, 0.10, 255, 255, 255);

  // thin line showing path cards travel on
  noFill();
  stroke(255, 22);
  strokeWeight(1);
  ellipse(width / 2, centerY, radiusX * 2, radiusY * 2);
  let hoverI = selected == -1 ? hitCard(mouseX, mouseY) : -1;

  // figure out where each card is on ring
  for (let i = 0; i < 6; i++) {
    let a = angle + (i * TWO_PI) / 6;  
    let facing = sin(a);
    depths[i] = (facing + 1) / 2;

    cardX[i] = width / 2 + cos(a) * radiusX;
    cardY[i] = centerY + facing * radiusY;
    cardS[i] = 0.3 + 0.34 * depths[i];
    cardW[i] = 0.5 + 0.5 * abs(facing);
    if (i != selected) {
      hoverAmt[i] += ((i == hoverI ? 1 : 0) - hoverAmt[i]) * 0.15; // move 15% of the way each frame
    }
  }

  order.sort((p, q) => depths[p] - depths[q]);
  for (let k = 0; k < 6; k++) {
    let i = order[k];
    if (i == selected) continue; 

    let lift = 1 + hoverAmt[i] * 0.08; // hovered card grows a little
    let sheenT = (sin(angle * 3 + i) + 1) / 2; 

    push();
    translate(cardX[i], cardY[i] - hoverAmt[i] * 14); // hovered card rises
    rotate(ringRot(i)); 
    scale(cardS[i] * cardW[i] * lift, cardS[i] * lift);
    drawCard(i, false, dimFor(i), sheenT, 0, textAlphaFor(i));
    pop();
  }

  // open card
  if (selected != -1) {
     grow = opening ? min(grow + 0.035, 1) : max(grow - 0.035, 0);

    if (grow == 0 && !opening) {
      selected = -1;
    } else {
      let ease = grow < 0.5 ? 4 * grow * grow * grow : 1 - pow(-2 * grow + 2, 3) / 2;

      noStroke();
      fill(0, 150 * ease);
      rect(0, 0, width, height);

      let big = max(width, height);
      let c = colors[selected];
      softGlow(width / 2, height / 2, big * 0.85, big * 0.65, 0.6 * ease, c[0], c[1], c[2]);

      // where card started
      let lift = 1 + hoverAmt[selected] * 0.08;
      let startY = cardY[selected] - hoverAmt[selected] * 14;
      let startSx = cardS[selected] * cardW[selected] * lift;
      let startSy = cardS[selected] * lift;
      let startText = textAlphaFor(selected);

      // slide from start to middle of screen
      let x = lerp(cardX[selected], width / 2, ease);
      let y = lerp(startY, height / 2, ease);
      let sx = lerp(startSx, bigScale, ease);
      let sy = lerp(startSy, bigScale, ease);
      let dim = dimFor(selected) * (1 - ease); // dimming fades  
      let textA = lerp(startText, 1, ease); // text fades in 
      let rot = startRot * (1 - ease); // card straightens up as it opens
      let solid = opening ? 0 : 1 - ease;

      // light band follows mouse  
      let sheenT = constrain((mouseX - (width / 2 - bigW * bigScale / 2)) / (bigW * bigScale), 0, 1);

      push();
      translate(x, y);
      rotate(rot);
      scale(sx, sy);
      drawCard(selected, true, dim, sheenT, solid, textA);
      pop();

       if (revealed > 0.9) {
        coverFade = max(coverFade - 0.04, 0);
      }

      drawNote();
    }
  }

  drawCrumbs();
  drawText();
  drawCursor();
}

function softGlow(cx, cy, rx, ry, strength, r, g, b) {
  let ctx = drawingContext;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);

  let grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  let c = r + "," + g + "," + b;
  grad.addColorStop(0, "rgba(" + c + "," + strength + ")");
  grad.addColorStop(0.25, "rgba(" + c + "," + strength * 0.7 + ")");
  grad.addColorStop(0.5, "rgba(" + c + "," + strength * 0.35 + ")");
  grad.addColorStop(0.75, "rgba(" + c + "," + strength * 0.1 + ")");
  grad.addColorStop(1, "rgba(" + c + ",0)");

  ctx.fillStyle = grad;
  ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
  ctx.restore();
}

function drawCard(i, isBig, dim, sheenT, solid, textA) {
  let ctx = drawingContext;
  ctx.shadowColor = "rgba(255, 255, 255, 0.15)";
  ctx.shadowBlur = 40;
  noStroke();
  fill(255);
  rect(-bigW / 2, -bigH / 2, bigW, bigH, 4);
  ctx.shadowBlur = 0;

  let left = -bigW / 2 + pad;
  let top = -bigH / 2 + pad;
  let c = colors[i];

  if (isBig) {
    image(imgs[i], left, top, photoW, photoH);
    tint(255, 255 * coverFade); // fades color layer 
    image(cover, left, top);
    noTint();

    // while card is closing solid color fades back 
    if (solid > 0) {
      fill(c[0], c[1], c[2], 255 * solid);
      rect(left, top, photoW, photoH);
    }
  } else {
    fill(c[0], c[1], c[2]);
    rect(left, top, photoW, photoH);
  }

  // gradient clean
  let bandW = photoW * 0.5;
  let bandX = left + sheenT * photoW;
  let grad = ctx.createLinearGradient(bandX - bandW / 2, 0, bandX + bandW / 2, 0);
  grad.addColorStop(0, "rgba(255, 255, 255, 0)");
  grad.addColorStop(0.5, "rgba(255, 255, 255, " + 0.14 * coverFade + ")");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(left, top, photoW, photoH);

   if (textA > 0) {
    fill(20, 255 * textA);
    textAlign(LEFT, TOP);

    textSize(15);
    textStyle(BOLD);
    text("PANTONE®", left, top + photoH + 18);

    textStyle(NORMAL);
    textSize(13);
    text(codes[i], left, top + photoH + 42);
    text(names[i], left, top + photoH + 62);

    textAlign(RIGHT, TOP);
    textStyle(BOLD);
    textSize(38);
    text(chinese[i], left + photoW, top + photoH + 14);
    textStyle(NORMAL);
  }

  // cover card w black to make it look dimmer  
  if (dim > 0) {
    fill(0, dim);
    rect(-bigW / 2, -bigH / 2, bigW, bigH, 4);
  }

  // tape
  push();
  translate(0, -bigH / 2 + 4);
  rotate(tapeTilt[i]);
  fill(238, 222, 170, 215);
  rect(-55, -16, 110, 34);
  pop();
}

function drawNote() {
  let show = constrain((revealed - 0.35) / 0.3, 0, 1) * grow;
  let noteW = 300;
  let noteH = 350;
  let noteX = min(width / 2 + (bigW * bigScale) / 2 + 40 + noteW / 2, width - 20 - noteW / 2); // keep it on screen
  let left = noteX - noteW / 2;
  let top = height / 2 - noteH / 2;

  noStroke();
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(11);
  fill(255, 160 * grow);
  text("REVEALING...", left, top - 40);

  if (show <= 0) return;

  fill(255, 140 * show);
  textSize(10);
  text(hasEnglish[selected] ? "CHINESE + ENGLISH" : "CHINESE ONLY", left, top);

  fill(255, 255 * show);
  textStyle(NORMAL);
  textSize(16);
  textLeading(24);
  text(translations[selected], left, top + 28);
}

function drawCrumbs() {
  noStroke();
  for (let k = crumbs.length - 1; k >= 0; k--) {
    let c = crumbs[k];
    c.vy += 0.25; // gravity pulls it down
    c.x += c.vx;
    c.y += c.vy;
    c.life -= 0.012; // slowly fades out

    fill(c.r, c.g, c.b, 255 * c.life);
    rect(c.x, c.y, c.size, c.size);
    if (c.life <= 0 || c.y > height) crumbs.splice(k, 1);
  }
}

function drawText() {
  noStroke();
  textStyle(NORMAL);
  fill(255, hintFade * 0.6);
  textAlign(CENTER, TOP);
  textSize(11);
  let hint = selected == -1
    ? "DRAG TO TURN   ·   CLICK A CARD   ·   SCRATCH TO REVEAL"
    : "CLICK OUTSIDE OR PRESS ESC TO CLOSE";
  text(hint, width / 2, height - 40);
}

function insideBig() {
  return abs(mouseX - width / 2) < (bigW * bigScale) / 2 &&
         abs(mouseY - height / 2) < (bigH * bigScale) / 2;
}

function drawCursor() {
  if (selected != -1 && opening && grow >= 1 && insideBig()) {
    noCursor();
    noFill();
    stroke(255);
    strokeWeight(1);
    ellipse(mouseX, mouseY, brushSize * bigScale);
  } else if (selected == -1 && hitCard(mouseX, mouseY) != -1) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function makeCover(i) {
  // scratch off effect
  cover = createGraphics(photoW, photoH);
  cover.background(colors[i][0], colors[i][1], colors[i][2]);
  cover.noStroke();
  for (let n = 0; n < 3500; n++) {
    cover.fill(random() < 0.5 ? 255 : 0, 18); // tiny light or dark speck
    cover.rect(random(photoW), random(photoH), 2, 2);
  }
  scratchedArea = 0;
  revealed = 0;
  coverFade = 1;
  crumbs = [];
}

function hitCard(mx, my) {
  // goes thru cards from front to back and returns first one under the mouse
  for (let k = 5; k >= 0; k--) {
    let i = order[k];
    let halfW = (bigW * cardS[i] * cardW[i]) / 2;
    let halfH = (bigH * cardS[i]) / 2;
    if (abs(mx - cardX[i]) < halfW && abs(my - cardY[i]) < halfH) return i;
  }
  return -1;
}

function coverX(mx) {
  return (mx - width / 2) / bigScale + bigW / 2 - pad;
}

function coverY(my) {
  return (my - height / 2) / bigScale + bigH / 2 - pad;
}

function mousePressed() {
  pressX = mouseX;
  pressY = mouseY;
}

function mouseReleased() {
  if (dist(pressX, pressY, mouseX, mouseY) >= 6) return;

  hintFade = 0;

  if (selected == -1) {
    let i = hitCard(mouseX, mouseY);
    if (i != -1) {
      selected = i;
      opening = true;
      grow = 0;
      startRot = ringRot(i); // straighten out smoothly
      makeCover(i);
    }
  } else if (opening && !insideBig()) {
    opening = false;
  }
}

function keyPressed() {
  if (keyCode == ESCAPE && selected != -1) opening = false;
}

function mouseDragged() {
  hintFade = max(hintFade - 8, 0);

  if (selected == -1) {
    let move = mouseX - pmouseX;
    angle += move * 0.006;
    velocity = move * 0.004;
  } else if (opening && grow >= 1) {
    cover.erase(); // from here on drawing removes color
    cover.strokeWeight(brushSize);
    cover.strokeCap(ROUND); // rounded ends keep scratch smooth
    cover.line(coverX(pmouseX), coverY(pmouseY), coverX(mouseX), coverY(mouseY));
    cover.noErase();

    // keep rough count of how much is scratched
    scratchedArea += dist(pmouseX, pmouseY, mouseX, mouseY) / bigScale * brushSize;
    revealed = constrain((scratchedArea / (photoW * photoH)) * 0.75, 0, 1);

    let c = colors[selected];
    for (let k = 0; k < 2; k++) {
      crumbs.push({
        x: mouseX + random(-12, 12),
        y: mouseY + random(-12, 12),
        vx: random(-1.5, 1.5),
        vy: random(-3, -0.5),
        life: 1,
        size: random(3, 8),
        r: c[0],
        g: c[1],
        b: c[2]
      });
    }
    if (crumbs.length > 300) crumbs.splice(0, 50);
  }
}
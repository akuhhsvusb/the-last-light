// paint.js — every brushstroke: the three scenes painted in layered shapes
// (dusk sky, sea, cliff, cottage warmth, the lamp room's brass and glass) and
// the three characters, drawn to be read by silhouette — Wren's mustard
// scarf, Marta's shawl and bun, Miso's black shape with a white chest.

import { PAL, W, H } from './config.js';
import { S, has } from './state.js';

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
function ellipse(ctx, x, y, rx, ry, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
function poly(ctx, pts, col) {
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fill();
}
function rr(ctx, x, y, w, h, r, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

// ---------- shared sky & sea ----------

function sky(ctx, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 560, [[0, PAL.skyTop], [0.55, PAL.skyMid], [1, PAL.skyLow]]);
  ctx.fillRect(0, 0, W, 560);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % W, y = (i * 97) % 300;
    ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t / 1600 + i));
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  ellipse(ctx, 1085, 108, 44, 44, PAL.duskPale);           // moon
  ellipse(ctx, 1068, 94, 38, 38, '#272f52');               // its shadow side
}

function sea(ctx, t) {
  ctx.fillStyle = grad(ctx, 0, 470, 0, 800, [[0, PAL.sea], [1, PAL.seaDeep]]);
  ctx.fillRect(0, 470, W, 330);
  ctx.fillStyle = PAL.moonPath;
  for (let i = 0; i < 9; i++) {
    const w = 26 + i * 16, y = 486 + i * 30, sway = Math.sin(t / 700 + i * 1.7) * 8;
    ctx.fillRect(1085 - w / 2 + sway, y, w, 5);
  }
  ctx.strokeStyle = 'rgba(220,232,245,0.16)';
  for (let i = 0; i < 12; i++) {
    const y = 500 + i * 24, off = Math.sin(t / 900 + i * 2.3) * 22;
    ctx.beginPath(); ctx.moveTo(40 + off + (i % 3) * 160, y); ctx.lineTo(180 + off + (i % 3) * 160, y); ctx.stroke();
  }
  // the ship, feeling her way in from the left
  const sx = 130 + Math.min(260, t / 900), sy = 505 + Math.sin(t / 1100) * 3;
  ctx.fillStyle = '#101623';
  poly(ctx, [[sx, sy], [sx + 92, sy], [sx + 76, sy + 16], [sx + 14, sy + 16]], '#101623');
  ctx.fillRect(sx + 38, sy - 26, 7, 26); ctx.fillRect(sx + 58, sy - 18, 5, 18);
  ellipse(ctx, sx + 24, sy - 6, 3.4, 3.4, PAL.windowGlow);
  ellipse(ctx, sx + 66, sy - 4, 3, 3, '#e86d5a');
}

// ---------- cliff ----------

function cliffScene(ctx, t) {
  sky(ctx, t); sea(ctx, t);
  // headland the buildings stand on
  poly(ctx, [[0, 560], [760, 520], [1280, 470], [1280, 800], [0, 800]], PAL.cliff);
  poly(ctx, [[0, 640], [700, 590], [1280, 560], [1280, 800], [0, 800]], PAL.cliffDark);
  ctx.fillStyle = PAL.grass;
  poly(ctx, [[0, 560], [760, 520], [900, 528], [300, 596], [0, 606]]);
  // path
  ctx.strokeStyle = '#57503e'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(180, 700); ctx.quadraticCurveTo(520, 630, 880, 664); ctx.quadraticCurveTo(1080, 690, 1170, 640); ctx.stroke();
  ctx.lineWidth = 1;
  // cottage (left)
  rr(ctx, 84, 448, 210, 172, 3, PAL.cottageWall);
  poly(ctx, [[64, 452], [189, 372], [314, 452]], PAL.cottageRoof);
  rr(ctx, 108, 500, 52, 66, 3, PAL.windowGlow);                       // warm window
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(134, 500); ctx.lineTo(134, 566); ctx.moveTo(108, 533); ctx.lineTo(160, 533); ctx.stroke();
  rr(ctx, 196, 486, 56, 134, 3, PAL.woodDark);                        // door
  ellipse(ctx, 240, 556, 4, 4, PAL.brass);
  rr(ctx, 150, 352, 26, 44, 2, '#6b5546');                             // chimney
  ctx.fillStyle = 'rgba(230,230,235,0.35)';
  for (let i = 0; i < 4; i++) ellipse(ctx, 166 + Math.sin(t / 800 + i) * 7, 330 - i * 24, 7 + i * 3, 5 + i * 2, 'rgba(230,230,235,0.20)');
  // lighthouse (right, on the point)
  const lit = S.flags.lampLit;
  poly(ctx, [[1086, 620], [1110, 218], [1170, 218], [1196, 620]], '#d8d2c4');
  poly(ctx, [[1096, 500], [1190, 500], [1196, 620], [1086, 620]], '#a03d35');
  poly(ctx, [[1104, 356], [1182, 356], [1176, 436], [1110, 436]], '#a03d35');
  rr(ctx, 1104, 176, 78, 46, 3, lit ? PAL.lampGlow : '#20242f');      // lamp glass
  ctx.fillStyle = '#2c2f42'; ctx.fillRect(1096, 164, 94, 12); ctx.fillRect(1096, 222, 94, 9);
  rr(ctx, 1122, 540, 44, 80, 3, PAL.woodDark);                        // lighthouse door
  if (lit) {
    const g = ctx.createRadialGradient(1143, 199, 8, 1143, 199, 340);
    g.addColorStop(0, 'rgba(255,217,122,0.5)'); g.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = g; ctx.fillRect(760, -140, 760, 680);
  }
  // lantern post
  ctx.fillStyle = PAL.ironDark; ctx.fillRect(452, 470, 9, 196);
  ctx.beginPath(); ctx.moveTo(456, 470); ctx.quadraticCurveTo(492, 452, 496, 478); ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 6; ctx.stroke(); ctx.lineWidth = 1;
  // flowerbed
  rr(ctx, 824, 606, 150, 40, 8, '#241f2e');
  const cols = ['#e86d8a', '#f3b95c', '#c85a7a', '#e8e2d2', '#d97b4f'];
  for (let i = 0; i < 14; i++) ellipse(ctx, 838 + (i * 67) % 128, 602 + (i * 29) % 22, 5, 7, cols[i % cols.length]);
  // boathouse crate
  rr(ctx, 1006, 548, 156, 104, 4, '#54402c');
  ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 4;
  ctx.strokeRect(1014, 556, 140, 88); ctx.beginPath(); ctx.moveTo(1014, 600); ctx.lineTo(1154, 600); ctx.stroke(); ctx.lineWidth = 1;
  poly(ctx, [[996, 552], [1084, 500], [1172, 552]], '#41321f');
  // cat bowl
  ellipse(ctx, 285, 646, 34, 10, '#7a8899'); ellipse(ctx, 285, 642, 26, 7, '#4c5866');
}

// ---------- cottage interior ----------

function cottageScene(ctx, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, PAL.roomWall], [0.72, PAL.roomWallDark], [0.73, PAL.floorWood], [1, '#4a3524']]);
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(0, 596 + i * 30); ctx.lineTo(W, 588 + i * 30); ctx.stroke(); }
  rr(ctx, 380, 620, 340, 60, 26, '#7a3b35');                          // rug
  // window with the dusk in it
  rr(ctx, 420, 120, 150, 190, 4, '#232c48'); rr(ctx, 420, 120, 150, 190, 4, 'rgba(232,149,109,0.25)');
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 5; ctx.strokeRect(420, 120, 150, 190);
  ctx.beginPath(); ctx.moveTo(495, 120); ctx.lineTo(495, 310); ctx.moveTo(420, 215); ctx.lineTo(570, 215); ctx.stroke(); ctx.lineWidth = 1;
  // fireplace (left) with a living fire
  rr(ctx, 52, 330, 196, 300, 6, '#5d4a3c'); rr(ctx, 78, 420, 144, 210, 70, '#241a12');
  const fl = Math.sin(t / 130) * 6 + Math.sin(t / 47) * 3;
  poly(ctx, [[96, 628], [118, 520 + fl], [140, 590], [158, 500 - fl], [178, 580], [198, 628]], PAL.fire);
  poly(ctx, [[118, 628], [140, 552 + fl], [158, 540 - fl], [182, 628]], PAL.fireCore);
  ellipse(ctx, 150, 636, 66, 10, '#17100b');
  rr(ctx, 44, 312, 212, 20, 4, PAL.woodDark);                          // mantel
  rr(ctx, 120, 282, 26, 30, 3, '#8a8f9e'); rr(ctx, 154, 286, 18, 24, 3, PAL.ironDark); // flint & steel rest here
  ellipse(ctx, 206, 296, 15, 13, '#7a4a35');                          // kettle pot on mantel
  // shelf with logbooks
  rr(ctx, 556, 262, 228, 14, 3, PAL.woodDark);
  const bookCols = ['#7a3b35', '#33526b', '#51683f', '#8a6d3b', '#5d4468'];
  for (let i = 0; i < 6; i++) rr(ctx, 570 + i * 34, 218 + (i % 2) * 6, 24, 44 - (i % 2) * 6, 2, bookCols[i % bookCols.length]);
  rr(ctx, 700, 226, 30, 36, 3, '#9aa3ad');                             // jar
  // table + logbook
  rr(ctx, 580, 520, 190, 16, 3, PAL.woodDark); ctx.fillRect(596, 536, 12, 84); ctx.fillRect(742, 536, 12, 84);
  rr(ctx, 636, 492, 76, 30, 2, '#e8e2d2'); rr(ctx, 640, 496, 68, 4, 1, '#b9c2d8');
  // kitchen hook with the fish (until it is taken)
  ctx.fillStyle = PAL.ironDark; ctx.fillRect(1000, 268, 110, 8);
  ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1052, 276); ctx.lineTo(1052, 306); ctx.stroke(); ctx.lineWidth = 1;
  if (!has('fish') && !S.flags.misoFound) {
    poly(ctx, [[1030, 306], [1074, 306], [1062, 356], [1042, 356]], '#c8b28a');
    poly(ctx, [[1042, 356], [1062, 356], [1052, 380]], '#a8905e');
    ellipse(ctx, 1044, 318, 3, 3, '#241a12');
  }
  // cellar door (right of the table)
  if (S.flags.cellarOpen) {
    rr(ctx, 876, 470, 124, 180, 4, '#191008');
    ctx.strokeStyle = '#0d0906'; ctx.lineWidth = 6;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(884, 510 + i * 36); ctx.lineTo(992, 510 + i * 36); ctx.stroke(); }
    ctx.lineWidth = 1;
  } else {
    rr(ctx, 876, 470, 124, 180, 4, '#4c3826');
    ctx.strokeStyle = '#33261a'; ctx.lineWidth = 4; ctx.strokeRect(884, 478, 108, 164); ctx.lineWidth = 1;
    rr(ctx, 922, 540, 32, 40, 4, PAL.ironDark); ellipse(ctx, 938, 566, 5, 7, PAL.brass);   // lock
  }
  // stairs (far right): a solid flight climbing to the lamp room
  ctx.fillStyle = '#54402c';
  poly(ctx, [[1136, 650], [1268, 650], [1268, 330], [1236, 330], [1236, 386], [1204, 386], [1204, 442], [1172, 442], [1172, 498], [1140, 498], [1140, 554], [1136, 554]]);
  ctx.fillStyle = '#6b5546';
  for (let i = 0; i < 6; i++) ctx.fillRect(1136 + i * 4, 650 - i * 56, 132 - i * 4, 9);
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(1128, 656); ctx.lineTo(1224, 330); ctx.stroke(); ctx.lineWidth = 1;
  // door back outside (centre-left)
  rr(ctx, 452, 420, 84, 230, 3, PAL.woodDark); ellipse(ctx, 522, 540, 4, 4, PAL.brass);
  drawMarta(ctx, 352, 640, t);
}

// ---------- lamp room ----------

function lampScene(ctx, t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#2c2620'], [0.7, '#241d16'], [0.71, '#4a3524'], [1, '#3a2a1c']]);
  ctx.fillRect(0, 0, W, H);
  // great arched window (left): the sea and the storm beyond
  ctx.save();
  ctx.beginPath(); ctx.roundRect(96, 92, 330, 400, 150); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, 90, 0, 500, [[0, PAL.skyTop], [0.6, PAL.skyMid], [1, PAL.sea]]);
  ctx.fillRect(96, 92, 330, 400);
  ellipse(ctx, 350, 150, 30, 30, PAL.duskPale);
  ctx.fillStyle = PAL.moonPath; ctx.fillRect(300, 330, 110, 6); ctx.fillRect(316, 356, 80, 5);
  const sx = 150 + Math.min(120, t / 1600), sy = 392 + Math.sin(t / 1000) * 3;
  poly(ctx, [[sx, sy], [sx + 74, sy], [sx + 62, sy + 13], [sx + 12, sy + 13]], '#101623');
  ctx.fillRect(sx + 30, sy - 20, 6, 20); ellipse(ctx, sx + 18, sy - 4, 3, 3, PAL.windowGlow);
  if (S.flags.lampLit) { ctx.fillStyle = 'rgba(255,217,122,0.10)'; ctx.fillRect(96, 92, 330, 400); }
  ctx.restore();
  ctx.strokeStyle = '#171310'; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(96, 92, 330, 400, 150); ctx.stroke(); ctx.lineWidth = 1;
  // the great lamp (centre)
  const lit = S.flags.lampLit;
  if (lit) {
    const beam = (t / 2600) % (Math.PI * 2);
    for (const dir of [beam, beam + Math.PI]) {
      const g = ctx.createLinearGradient(640, 330, 640 + Math.cos(dir) * 720, 330 + Math.sin(dir) * 720);
      g.addColorStop(0, 'rgba(255,217,122,0.34)'); g.addColorStop(1, 'rgba(255,217,122,0)');
      ctx.fillStyle = g;
      poly(ctx, [[640, 330], [640 + Math.cos(dir - 0.16) * 720, 330 + Math.sin(dir - 0.16) * 720], [640 + Math.cos(dir + 0.16) * 720, 330 + Math.sin(dir + 0.16) * 720]]);
    }
    const g2 = ctx.createRadialGradient(640, 330, 10, 640, 330, 300);
    g2.addColorStop(0, 'rgba(255,224,150,0.55)'); g2.addColorStop(1, 'rgba(255,224,150,0)');
    ctx.fillStyle = g2; ctx.fillRect(330, 20, 620, 620);
  }
  rr(ctx, 588, 470, 104, 130, 6, '#6e5426');                            // brass base
  rr(ctx, 606, 430, 68, 44, 4, PAL.brass);
  ctx.fillStyle = S.flags.lampFilled ? '#8a6d1f' : '#3a3f55';          // oil gauge
  ctx.fillRect(628, 442, 24, 20);
  rr(ctx, 566, 216, 148, 218, 12, lit ? 'rgba(255,224,150,0.85)' : 'rgba(160,175,200,0.20)'); // glass
  ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 5; ctx.strokeRect(566, 216, 148, 218);
  ctx.beginPath(); ctx.moveTo(640, 216); ctx.lineTo(640, 434); ctx.stroke(); ctx.lineWidth = 1;
  ellipse(ctx, 640, 348, 20, 34, lit ? '#fff3c4' : '#565d75');         // burner flame
  rr(ctx, 552, 196, 176, 22, 6, PAL.ironDark);                         // cap
  // railing arc
  ctx.strokeStyle = '#171310'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(640, 668, 330, 66, 0, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.lineWidth = 1;
  // Miso's basket (right)
  rr(ctx, 896, 566, 140, 56, 16, '#6e5426'); rr(ctx, 908, 552, 116, 26, 12, '#8a6d3b');
  // stairs down (left)
  ctx.fillStyle = '#171310'; poly(ctx, [[36, 800], [36, 560], [150, 560], [150, 800]]);
  ctx.fillStyle = '#241d16';
  for (let i = 0; i < 4; i++) ctx.fillRect(44, 600 + i * 52, 98, 12);
}

// ---------- characters ----------

export function drawWren(ctx, x, y, dir, phase, carrying) {
  const bob = Math.abs(Math.sin(phase)) * 4;
  const legSwing = Math.sin(phase) * 9;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(dir, 1);
  ctx.strokeStyle = '#26303c'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(-6 + legSwing * 0.4, 0); ctx.moveTo(0, -38); ctx.lineTo(6 - legSwing * 0.4, 0); ctx.stroke();
  poly(ctx, [[-15, -38], [15, -38], [11, -78], [-11, -78]], PAL.wrenCoat);        // coat
  poly(ctx, [[-11, -78], [11, -78], [6, -66], [-6, -66]], PAL.wrenScarf);         // scarf band
  poly(ctx, [[-4, -66], [10, -66], [2, -50]], PAL.wrenScarf);                     // scarf tail
  rr(ctx, 8, -62, 12, 16, 3, '#7a5a34');                                          // satchel
  ellipse(ctx, 0, -92, 13, 15, PAL.wrenSkin);                                    // head
  poly(ctx, [[-13, -96], [13, -96], [10, -108], [-8, -108]], PAL.wrenHair);       // hair
  if (carrying === 'lantern') {
    ctx.strokeStyle = PAL.wrenSkin; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(12, -66); ctx.lineTo(24, -40); ctx.stroke();
    rr(ctx, 18, -42, 14, 18, 2, PAL.brass); ellipse(ctx, 25, -33, 4, 5, S.flags.lampLit ? '#fff3c4' : '#3a3f55');
  }
  ctx.restore(); ctx.lineWidth = 1;
}

export function drawMarta(ctx, x, y, t) {
  const sway = Math.sin(t / 900) * 1.6;
  ctx.save(); ctx.translate(x + sway, y);
  poly(ctx, [[-22, 0], [22, 0], [13, -84], [-13, -84]], PAL.martaDress);
  poly(ctx, [[-15, -84], [15, -84], [19, -58], [-19, -58]], PAL.martaShawl);
  ellipse(ctx, 0, -102, 13, 15, PAL.martaSkin);
  ellipse(ctx, 0, -116, 12, 8, PAL.martaHair); ellipse(ctx, 9, -112, 6, 6, PAL.martaHair); // bun
  ctx.restore();
}

export function drawMiso(ctx, x, y, t, sitting = true) {
  ctx.save(); ctx.translate(x, y);
  const tw = Math.sin(t / 500) * 0.18;
  ellipse(ctx, 0, -8, 20, 11, PAL.miso);                                // body
  ellipse(ctx, 15, -16, 10, 9, PAL.miso);                               // head
  poly(ctx, [[8, -22], [12, -32], [16, -23]], PAL.miso);                // ears
  poly(ctx, [[18, -22], [23, -31], [25, -21]], PAL.miso);
  ellipse(ctx, 8, -8, 6, 6, PAL.misoChest);                             // chest patch
  ctx.strokeStyle = PAL.miso; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-30, -20 - tw * 20, -26, -34 - tw * 14); ctx.stroke();
  ellipse(ctx, 13, -17, 1.8, 2.4, '#ffd97a'); ellipse(ctx, 19, -17, 1.8, 2.4, '#ffd97a'); // eyes
  ctx.restore(); ctx.lineWidth = 1;
}

// ---------- scene dispatch + hotspot marks ----------

export function drawScene(ctx, scene, t) {
  if (scene === 'cliff') cliffScene(ctx, t);
  else if (scene === 'cottage') cottageScene(ctx, t);
  else lampScene(ctx, t);
  if (scene === 'cliff' && !has('lantern')) {
    // the lantern still hanging on its post
    rr(ctx, 486, 470, 17, 24, 2, PAL.brass); ellipse(ctx, 494, 482, 5, 6, '#3a3f55');
    ctx.strokeStyle = PAL.ironDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(494, 470); ctx.lineTo(494, 460); ctx.stroke(); ctx.lineWidth = 1;
  }
}

/** The marks that make a hotspot look usable: a soft amber mote above each
 * one, always on; the hotspot under the cursor (or every one, when a
 * screenshot forces them) gets a small ring and — in screenshots — its name,
 * lettered beside the ring like a caption in a storybook. */
export function drawHotspotMarks(ctx, hotspots, hoverId, t, forceAll = false) {
  for (const h of hotspots) {
    const cx = h.x + h.w / 2, cy = h.y + h.h / 2;
    const active = forceAll || hoverId === h.id;
    const pulse = 1 + Math.sin(t / 380 + cx) * 0.25;
    if (active) {
      ctx.strokeStyle = 'rgba(243,185,92,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, 24 * pulse, 24 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1;
      if (forceAll) {
        ctx.font = '15px Georgia, serif';
        const wText = ctx.measureText(h.label).width + 16;
        const lx = Math.max(8, Math.min(1280 - wText - 8, cx - wText / 2));
        const ly = Math.max(24, h.y - 34);
        rr(ctx, lx, ly, wText, 24, 4, 'rgba(10,12,22,0.88)');
        ctx.strokeStyle = 'rgba(243,185,92,0.6)'; ctx.strokeRect(lx, ly, wText, 24);
        ctx.fillStyle = '#f3d9a4'; ctx.textAlign = 'center';
        ctx.fillText(h.label, lx + wText / 2, ly + 16);
        ctx.textAlign = 'left';
      }
    }
    ellipse(ctx, cx, h.y - 12, 4.5 * pulse, 4.5 * pulse, 'rgba(243,185,92,0.85)');
    ellipse(ctx, cx, h.y - 12, 2, 2, '#fff3c4');
  }
}

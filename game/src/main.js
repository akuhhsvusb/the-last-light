// main.js — the wiring: clicks become walks, walks become actions, actions
// become dialogue. Owns the render loop, the scene changes, and the api the
// story's hotspots talk to.

import { W, H } from './config.js';
import { S, has, give, resetState } from './state.js';
import { SCENES, martaDialogue } from './story.js';
import { drawScene, drawHotspotMarks, drawWren, drawMiso } from './paint.js';
import { wren, walkTo, placeWren, stepWren, miso, stepMiso } from './actor.js';
import * as ui from './ui.js';
import { startAmbience, chime } from './audio.js';
import { applyShot } from './shots.js';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const titleEl = document.getElementById('title');
const endEl = document.getElementById('end');

let hoverId = null;
let mouse = { x: 0, y: 0 };
let forceLabels = false;

const ENTRY = {
  cliff: { x: 190, y: 660, dir: 1 },
  cottage: { x: 480, y: 640, dir: 1 },
  lamp: { x: 230, y: 620, dir: 1 },
};

function go(scene) {
  S.scene = scene;
  const e = ENTRY[scene];
  placeWren(e.x, e.y, e.dir);
  if (scene === 'cliff') { miso.x = 1060; miso.y = 668; }
  else { miso.x = e.x - 54; miso.y = e.y; }
}

function endGame() {
  S.ended = true;
  S.minutes = Math.max(1, Math.round((performance.now() - S.startedAt) / 60000));
  document.getElementById('endstats').textContent =
    `The lamp is lit, the storm can do its worst — finished in ${S.minutes} minutes and ${S.clicks} clicks.`;
  endEl.style.display = 'flex';
  chime();
}

const api = {
  say: (lines, done) => ui.say(lines, done),
  go,
  endGame,
  talkMarta: () => martaDialogue(api),
};

function refreshInventory() {
  ui.renderInventory((item) => {
    S.selected = S.selected === item ? null : item;
    refreshInventory();
  });
}

function hotspotAt(x, y) {
  const list = SCENES[S.scene].hotspots;
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function actOn(h) {
  const item = S.selected;
  if (item) {
    S.selected = null;
    refreshInventory();
    const handled = h.useItem ? h.useItem(item, api) : false;
    if (!handled) {
      ui.say([{ who: 'Wren', text: item === 'lantern' && h.id === 'lamp'
        ? 'The lantern is for carrying light, not making it. The great lamp wants oil.'
        : 'That does not go there. Even Miso looks disappointed.' }]);
    }
    return;
  }
  h.use(api);
  refreshInventory();
}

function canvasPos(e) {
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

cv.addEventListener('mousemove', (e) => {
  mouse = canvasPos(e);
  const h = S.started && !ui.talking() ? hotspotAt(mouse.x, mouse.y) : null;
  hoverId = h ? h.id : null;
  cv.style.cursor = h ? 'pointer' : 'default';
  if (h) ui.showTip(mouse.x, mouse.y, S.selected ? `Use ${S.selected} on ${h.label}` : h.label);
  else ui.hideTip();
});

cv.addEventListener('click', (e) => {
  startAmbience();
  if (!S.started) return;
  if (ui.talking()) { ui.advance(); refreshInventory(); return; }
  if (S.ended) return;
  S.clicks++;
  const p = canvasPos(e);
  const h = hotspotAt(p.x, p.y);
  if (h) {
    walkTo(h.walk.x, h.walk.y, () => actOn(h));
  } else {
    const sc = SCENES[S.scene];
    const y = Math.max(sc.floorY - 30, Math.min(sc.floorY + 16, p.y));
    const x = Math.max(sc.walkMin, Math.min(sc.walkMax, p.x));
    walkTo(x, y, null);
  }
});

document.getElementById('dlg').addEventListener('click', () => {
  if (ui.talking()) { ui.advance(); refreshInventory(); }
});

titleEl.addEventListener('click', () => {
  startAmbience();
  titleEl.style.display = 'none';
  S.started = true;
  S.startedAt = performance.now();
  ui.say([
    { who: '', text: 'Dusk on the island. The lighthouse lamp is dark, the wind is rising, and a ship passes the rocks at nightfall.' },
    { who: 'Wren', text: 'Marta will be waiting in the cottage. She always knows what the island needs.' },
  ]);
});

document.getElementById('again').addEventListener('click', () => {
  resetState();
  endEl.style.display = 'none';
  titleEl.style.display = 'none';
  S.started = true;
  S.startedAt = performance.now();
  go('cliff');
  refreshInventory();
});

// ---------- the loop ----------

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  stepWren(dt);
  stepMiso(dt, S.flags.misoFound && S.scene !== 'lamp');
  drawScene(ctx, S.scene, now);
  const sc = SCENES[S.scene];
  drawHotspotMarks(ctx, sc.hotspots, hoverId, now, forceLabels);
  if (S.scene === 'lamp' && S.flags.misoFound) drawMiso(ctx, 966, 594, now);
  if (S.scene !== 'cottage' || true) {
    // Wren everywhere; Marta is painted with her cottage.
    if (S.flags.misoFound && S.scene !== 'lamp' && miso.visible) drawMiso(ctx, miso.x, miso.y, now);
    drawWren(ctx, wren.x, wren.y, wren.dir, wren.phase, has('lantern') ? 'lantern' : null);
  }
  requestAnimationFrame(frame);
}

// Staged states for the entry's screenshots (?shot=...), then first frame.
const staged = applyShot(api, { go, refreshInventory });
if (staged) {
  forceLabels = staged.forceLabels;
  titleEl.style.display = 'none';
  S.started = true;
}
refreshInventory();
requestAnimationFrame(frame);

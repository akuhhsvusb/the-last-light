// ui.js — the talking and the carrying: the dialogue bar (a queue of lines,
// click to advance), the inventory strip (item icons painted on small
// canvases, click to hold an item in hand), and the label chip that follows
// the cursor over a hotspot so the cursor always says what answers back.

import { ITEMS } from './config.js';
import { S } from './state.js';

const whoEl = document.getElementById('who');
const lineEl = document.getElementById('line');
const invEl = document.getElementById('inv');
const tipEl = document.getElementById('tip');

let queue = [];
let onDone = null;

export function say(lines, done) {
  queue = [...lines];
  onDone = done ?? null;
  showCurrent();
}
export function talking() { return queue.length > 0; }
export function advance() {
  queue.shift();
  if (queue.length) showCurrent();
  else { whoEl.textContent = ''; lineEl.textContent = ''; const d = onDone; onDone = null; if (d) d(); }
}
function showCurrent() {
  const cur = queue[0];
  if (!cur) return;
  whoEl.textContent = cur.who;
  lineEl.textContent = cur.text;
}
export function currentLine() { return queue[0] ?? null; }

// ---------- inventory ----------

function drawIcon(cv, item) {
  const c = cv.getContext('2d');
  c.clearRect(0, 0, 52, 52);
  c.lineWidth = 2.4; c.strokeStyle = '#d8c491'; c.fillStyle = '#c9973f';
  if (item === 'lantern') {
    c.strokeRect(17, 14, 18, 24); c.beginPath(); c.moveTo(20, 14); c.lineTo(26, 6); c.lineTo(32, 14); c.stroke();
    c.fillStyle = '#ffd97a'; c.beginPath(); c.ellipse(26, 27, 4.5, 6, 0, 0, Math.PI * 2); c.fill();
  } else if (item === 'fish') {
    c.fillStyle = '#c8b28a';
    c.beginPath(); c.ellipse(24, 27, 14, 7, -0.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(35, 20); c.lineTo(45, 14); c.lineTo(44, 27); c.lineTo(45, 40); c.lineTo(35, 34); c.closePath(); c.fill();
    c.fillStyle = '#241a12'; c.beginPath(); c.ellipse(16, 24, 2, 2, 0, 0, Math.PI * 2); c.fill();
  } else if (item === 'key') {
    c.beginPath(); c.ellipse(17, 19, 7, 7, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(22, 24); c.lineTo(40, 42); c.moveTo(33, 35); c.lineTo(39, 32); c.moveTo(37, 39); c.lineTo(43, 36); c.stroke();
  } else if (item === 'oilcan') {
    c.fillStyle = '#7a8899'; c.fillRect(16, 20, 20, 22);
    c.fillStyle = '#5d6a78'; c.beginPath(); c.moveTo(32, 20); c.lineTo(44, 10); c.lineTo(47, 13); c.lineTo(36, 24); c.closePath(); c.fill();
    c.fillStyle = '#3a3f55'; c.fillRect(21, 27, 10, 8);
  } else if (item === 'flint') {
    c.fillStyle = '#8a8f9e'; c.beginPath(); c.moveTo(12, 36); c.lineTo(22, 14); c.lineTo(34, 20); c.lineTo(30, 38); c.closePath(); c.fill();
    c.strokeStyle = '#e8e2d2'; c.beginPath(); c.moveTo(30, 30); c.quadraticCurveTo(40, 36, 44, 28); c.stroke();
    c.fillStyle = '#ffd97a'; c.beginPath(); c.ellipse(38, 20, 2.4, 2.4, 0, 0, Math.PI * 2); c.fill();
  }
}

export function renderInventory(onPick) {
  invEl.innerHTML = '';
  for (const item of S.inventory) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (S.selected === item ? ' sel' : '');
    slot.title = ITEMS[item].name;
    const cv = document.createElement('canvas');
    cv.width = 52; cv.height = 52;
    drawIcon(cv, item);
    slot.appendChild(cv);
    slot.addEventListener('click', (e) => { e.stopPropagation(); onPick(item); });
    invEl.appendChild(slot);
  }
}

// ---------- cursor chip ----------

export function showTip(x, y, text) {
  tipEl.style.display = 'block';
  tipEl.style.left = `${x + 16}px`;
  tipEl.style.top = `${y + 14}px`;
  tipEl.textContent = text;
}
export function hideTip() { tipEl.style.display = 'none'; }

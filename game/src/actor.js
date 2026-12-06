// actor.js — Wren's feet: click a place and she walks there, then acts. The
// walk is a straight stroll at a set pace with a leg-swing phase; Miso, once
// found, trots a few steps behind her and sits when she stops.

export const wren = {
  x: 240, y: 668, dir: 1, phase: 0,
  target: null,      // {x, y, then} while walking
  speed: 265,        // px per second — brisk, never a wait
};

export function walkTo(x, y, then) {
  wren.target = { x, y, then };
  if (x !== wren.x) wren.dir = x > wren.x ? 1 : -1;
}

export function placeWren(x, y, dir = 1) {
  wren.x = x; wren.y = y; wren.dir = dir; wren.target = null;
}

/** Advance the walk; returns true while Wren is still moving. */
export function stepWren(dt) {
  if (!wren.target) return false;
  const dx = wren.target.x - wren.x, dy = wren.target.y - wren.y;
  const dist = Math.hypot(dx, dy);
  const step = wren.speed * dt;
  if (dist <= step || dist < 3) {
    wren.x = wren.target.x; wren.y = wren.target.y;
    const then = wren.target.then;
    wren.target = null;
    if (then) then();
    return false;
  }
  wren.x += (dx / dist) * step;
  wren.y += (dy / dist) * step;
  wren.dir = dx > 0 ? 1 : -1;
  wren.phase += dt * 11;
  return true;
}

export const miso = { x: 1060, y: 668, visible: false };

/** Miso's follow behaviour: trail Wren, sit a little behind her. */
export function stepMiso(dt, found) {
  if (!found) { miso.visible = false; return; }
  miso.visible = true;
  const tx = wren.x - wren.dir * 54, ty = wren.y;
  const dx = tx - miso.x, dy = ty - miso.y;
  const dist = Math.hypot(dx, dy);
  if (dist > 8) {
    const step = Math.min(dist, 300 * dt);
    miso.x += (dx / dist) * step;
    miso.y += (dy / dist) * step;
  }
}

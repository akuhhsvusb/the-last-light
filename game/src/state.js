// state.js — everything the game remembers: where Wren stands, what she
// carries, and what has already happened on the island. Marta's memory lives
// here too: the flags are what her dialogue reads, so she answers differently
// after Miso is found and again after the lamp is lit.

export function freshState() {
  return {
    scene: 'cliff',
    started: false,
    ended: false,
    inventory: [],       // item ids, in pickup order
    selected: null,      // item id held in hand, or null
    flags: {
      metMarta: false,     // spoken to Marta at least once
      martaKnows: false,   // Marta has told Wren the whole trouble
      misoFound: false,    // the fish worked; Miso follows Wren now
      keyTaken: false,
      cellarOpen: false,
      lampFilled: false,
      lampLit: false,
      shipSafe: false,
    },
    clicks: 0,
    startedAt: 0,
    minutes: 0,
  };
}

export let S = freshState();

export function resetState() {
  S = freshState();
}

export function has(item) {
  return S.inventory.includes(item);
}

export function give(item) {
  if (!has(item)) S.inventory.push(item);
}

export function take(item) {
  S.inventory = S.inventory.filter((i) => i !== item);
  if (S.selected === item) S.selected = null;
}

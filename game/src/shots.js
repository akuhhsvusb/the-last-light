// shots.js — staged states for the entry's screenshots, driven by the query
// string (?shot=cover|cliff|lamp). Each one sets a real mid-story state — the
// same flags, inventory and dialogue the game itself produces — and poses
// Wren (and Miso) where the story would have put them.

import { S, give } from './state.js';
import { placeWren, miso } from './actor.js';
import * as ui from './ui.js';

export function applyShot(api, helpers) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return null;

  if (shot === 'cover') {
    // The cottage, early: Marta mid-advice, the fish still to fetch, the
    // lantern already in hand — two objects in the strip, three hotspots lit.
    S.flags.metMarta = true; S.flags.martaKnows = true;
    give('lantern'); give('fish');
    helpers.go('cottage');
    placeWren(560, 640, -1);
    ui.say([{ who: 'Marta', text: 'Miso knows every hidey-hole on this island. Try the boathouse — and take a dried fish from my kitchen hook. That cat would cross the sea for one.' }]);
    helpers.refreshInventory();
    return { forceLabels: true };
  }

  if (shot === 'cliff') {
    // The flowerbed, moments after the fish worked: Miso at Wren's heels,
    // the cellar key in her pocket.
    S.flags.metMarta = true; S.flags.martaKnows = true; S.flags.misoFound = true; S.flags.keyTaken = true;
    give('lantern'); give('key');
    helpers.go('cliff');
    placeWren(880, 668, 1);
    miso.x = 800; miso.y = 668;
    ui.say([{ who: 'Wren', text: 'Miso! There you are — and look what you dug up in the flowerbed. The cellar key, you clever, terrible cat.' }]);
    helpers.refreshInventory();
    return { forceLabels: true };
  }

  if (shot === 'lamp') {
    // The ending: lamp lit and turning, Miso in his basket, Marta's line.
    S.flags.metMarta = true; S.flags.misoFound = true; S.flags.keyTaken = true;
    S.flags.cellarOpen = true; S.flags.lampFilled = true; S.flags.lampLit = true; S.flags.shipSafe = true;
    give('lantern'); give('flint');
    helpers.go('lamp');
    placeWren(520, 620, 1);
    ui.say([{ who: 'Marta', text: 'There she goes — past the rocks, safe and sound. You did that, Wren. You and that cat.' }]);
    helpers.refreshInventory();
    return { forceLabels: true };
  }

  return null;
}

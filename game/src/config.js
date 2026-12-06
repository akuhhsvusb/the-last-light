// config.js — the palette of the island at dusk, the items Wren can carry, and
// the sizes everything is painted at. One place for the game's look, so the
// scenes in paint.js all speak the same colour language.

export const W = 1280;
export const H = 800;
export const FLOOR = 682; // the y of the ground line in the dialogue-free area

export const PAL = {
  skyTop: '#1b2340', skyMid: '#3a3f66', skyLow: '#8a5a68',
  dusk: '#e8956d', duskPale: '#f3d9a4',
  sea: '#22384f', seaDeep: '#16283c', moonPath: 'rgba(243,217,164,0.20)',
  cliff: '#2c2f42', cliffDark: '#1d2033', grass: '#3d4a3a',
  cottageWall: '#4a3b32', cottageRoof: '#59392e', woodDark: '#33261e',
  windowGlow: '#ffb84d', lampGlow: '#ffd97a',
  roomWall: '#4f3d33', roomWallDark: '#3a2d26', floorWood: '#5d4633',
  fire: '#ff9a3c', fireCore: '#ffd97a',
  wrenCoat: '#2e6f79', wrenScarf: '#e8a13c', wrenSkin: '#e8b58e', wrenHair: '#4a2f22',
  martaDress: '#6e3b4d', martaShawl: '#c8b28a', martaSkin: '#dcab84', martaHair: '#cfc8bd',
  miso: '#14151c', misoChest: '#e8e4da',
  brass: '#c9973f', ironDark: '#23242e',
};

export const ITEMS = {
  lantern: { name: 'Brass lantern', hint: 'Marta’s lantern, cold and empty.' },
  fish: { name: 'Dried fish', hint: 'Miso’s favourite. Smells dreadful.' },
  key: { name: 'Cellar key', hint: 'Brass, muddy, and very lost until now.' },
  oilcan: { name: 'Oil can', hint: 'Full of lamp oil. Heavy.' },
  flint: { name: 'Flint & steel', hint: 'From the fireplace mantel.' },
};

// story.js — the island's three scenes, everything in them that answers a
// click, and every line anyone says. The puzzle is a chain the story itself
// explains: Marta tells you the oil is in the cellar, the key is lost, and
// the cat is missing — so the fish finds the cat, the cat finds the key, the
// key opens the cellar, the oil fills the lamp, and the flint lights it.
// Marta reads the flags in state.js, so she remembers what you have done.

import { S, has, give, take } from './state.js';

const WREN = 'Wren';
const MARTA = 'Marta';
const NARR = '';

function line(who, text) { return { who, text }; }

// Each hotspot: where it is, where Wren walks to use it, and what happens.
// use(api) runs on a plain click; useItem(item, api) runs when an inventory
// item is used on it and returns true when the item made sense there.
export const SCENES = {
  cliff: {
    floorY: 668,
    walkMin: 60, walkMax: 1220,
    hotspots: [
      {
        id: 'post', label: 'Lantern post', x: 430, y: 470, w: 60, h: 190, walk: { x: 470, y: 668 },
        use(a) {
          if (!has('lantern')) {
            give('lantern');
            a.say([line(WREN, 'The lantern, off its post. Cold, empty — and heavier than it looks.')]);
          } else a.say([line(WREN, 'Just the post now. The lantern is with me.')]);
        },
      },
      {
        id: 'cottage-door', label: 'Cottage door', x: 120, y: 430, w: 90, h: 210, walk: { x: 190, y: 660 },
        use(a) { a.go('cottage'); },
      },
      {
        id: 'crate', label: 'Boathouse crate', x: 1010, y: 540, w: 150, h: 110, walk: { x: 1060, y: 668 },
        use(a) {
          if (!S.flags.misoFound) a.say([
            line(NARR, 'Something rustles inside the crate. Something small, and offended.'),
            line(WREN, 'Miso? Is that you in there, you ridiculous cat?'),
          ]);
          else a.say([line(WREN, 'Empty now. He was in there the whole time, sulking at the storm.')]);
        },
        useItem(item, a) {
          if (item === 'fish' && !S.flags.misoFound) {
            take('fish');
            S.flags.misoFound = true;
            a.say([
              line(NARR, 'A black shape unfolds itself from the crate, all dignity, and takes the fish.'),
              line(WREN, 'Miso! There you are. Marta has been out of her mind — what are you digging at, boy?'),
              line(NARR, 'The cat, fish in mouth, is digging at the flowerbed with great purpose.'),
            ]);
            return true;
          }
          return false;
        },
      },
      {
        id: 'flowerbed', label: 'Flowerbed', x: 830, y: 600, w: 140, h: 60, walk: { x: 880, y: 668 },
        use(a) {
          if (S.flags.misoFound && !S.flags.keyTaken) {
            S.flags.keyTaken = true;
            give('key');
            a.say([
              line(NARR, 'Under the marigolds, where a cat has been digging: something brass.'),
              line(WREN, 'The cellar key! Buried in the flowerbed. Miso, you buried treasure and told no one.'),
            ]);
          } else if (!S.flags.misoFound) a.say([line(WREN, 'Marigolds, mostly. Marta plants them against the wind.')]);
          else a.say([line(WREN, 'Just the hole Miso dug. The key is safe with me now.')]);
        },
      },
      {
        id: 'bowl', label: 'Cat’s bowl', x: 250, y: 620, w: 70, h: 36, walk: { x: 300, y: 668 },
        use(a) {
          a.say([line(WREN, S.flags.misoFound
            ? 'Empty bowl, full cat. All is right with the world.'
            : 'Miso’s bowl, untouched since noon. He never misses a meal. Where is he?')]);
        },
      },
      {
        id: 'lighthouse-door', label: 'Lighthouse door', x: 1150, y: 470, w: 70, h: 180, walk: { x: 1130, y: 660 },
        use(a) {
          if (!S.flags.metMarta) a.say([line(WREN, 'The lamp room is up there. Marta first — she will want to know I am here.')]);
          else a.go('lamp');
        },
      },
    ],
  },

  cottage: {
    floorY: 640,
    walkMin: 70, walkMax: 1210,
    hotspots: [
      {
        id: 'marta', label: 'Marta', x: 300, y: 330, w: 110, h: 300, walk: { x: 400, y: 640 },
        use(a) { a.talkMarta(); },
      },
      {
        id: 'fireplace', label: 'Fireplace', x: 60, y: 330, w: 180, h: 300, walk: { x: 220, y: 640 },
        use(a) {
          if (!has('flint')) {
            give('flint');
            a.say([line(WREN, 'Flint and steel, off the mantel. Marta keeps them where the sparks cannot reach.')]);
          } else a.say([line(WREN, 'The fire is doing its best against the draught. So is the kettle.')]);
        },
      },
      {
        id: 'hook', label: 'Kitchen hook', x: 1010, y: 300, w: 90, h: 130, walk: { x: 1030, y: 640 },
        use(a) {
          if (!has('fish') && !S.flags.misoFound) {
            give('fish');
            a.say([line(WREN, 'A dried fish, off the hook. If anything on this island can negotiate with Miso, it is this.')]);
          } else a.say([line(WREN, 'Hooks, a ladle, and a string of onions. The fish is spoken for.')]);
        },
      },
      {
        id: 'shelf', label: 'Shelf', x: 560, y: 260, w: 220, h: 90, walk: { x: 640, y: 640 },
        use(a) {
          a.say([line(WREN, 'Logbooks, forty years of them. “Storm coming,” Marta wrote today. “Lamp dark. Cat gone. Send help.” The help is me.')]);
        },
      },
      {
        id: 'cellar', label: 'Cellar door', x: 880, y: 470, w: 120, h: 190, walk: { x: 900, y: 640 },
        use(a) {
          if (!S.flags.cellarOpen) a.say([line(WREN, 'Locked, and the lock is newer than the door. The key, Marta said. The lost key.')]);
          else if (!has('oilcan')) {
            give('oilcan');
            a.say([line(WREN, 'Down in the cool dark: the oil can, full and heavy. This is what the lamp has been waiting for.')]);
          } else a.say([line(WREN, 'The cellar smells of rope and apples. I have what I came for.')]);
        },
        useItem(item, a) {
          if (item === 'key' && !S.flags.cellarOpen) {
            S.flags.cellarOpen = true;
            a.say([
              line(NARR, 'The key turns like it was oiled yesterday. Perhaps the cat oiled it.'),
              line(WREN, 'Open. Now — where does Marta keep the oil?'),
            ]);
            return true;
          }
          return false;
        },
      },
      {
        id: 'stairs', label: 'Stairs to the lamp', x: 1140, y: 330, w: 110, h: 320, walk: { x: 1120, y: 640 },
        use(a) { a.go('lamp'); },
      },
      {
        id: 'door-out', label: 'Door to the cliff', x: 460, y: 420, w: 80, h: 230, walk: { x: 480, y: 640 },
        use(a) { a.go('cliff'); },
      },
    ],
  },

  lamp: {
    floorY: 620,
    walkMin: 200, walkMax: 1080,
    hotspots: [
      {
        id: 'lamp', label: 'The great lamp', x: 540, y: 190, w: 200, h: 300, walk: { x: 640, y: 620 },
        use(a) {
          if (S.flags.lampLit) a.say([line(WREN, 'Lit, turning, alive. Listen — that is the ship’s horn, answering.')]);
          else if (!S.flags.lampFilled) a.say([line(WREN, 'The great lamp, dark as a well. Its tank is dry — it wants oil before anything else.')]);
          else a.say([line(WREN, 'Full of oil and waiting. One spark is all it asks.')]);
        },
        useItem(item, a) {
          if (item === 'oilcan' && !S.flags.lampFilled) {
            S.flags.lampFilled = true;
            take('oilcan');
            a.say([
              line(NARR, 'Oil glugs into the tank, slow as honey, until the gauge stands at FULL.'),
              line(WREN, 'There. Now it only needs a light. Flint — the fireplace flint.'),
            ]);
            return true;
          }
          if (item === 'flint' && S.flags.lampFilled && !S.flags.lampLit) {
            S.flags.lampLit = true;
            S.flags.shipSafe = true;
            a.say([
              line(NARR, 'Steel kisses flint. The wick catches — and the room blooms gold.'),
              line(WREN, 'Oh, look at you. Look at you shine.'),
              line(MARTA, 'There she goes — past the rocks, safe and sound. You did that, Wren. You and that cat.'),
            ], () => a.endGame());
            return true;
          }
          if (item === 'flint' && !S.flags.lampFilled) {
            a.say([line(WREN, 'A spark in a dry lamp is just a spark. Oil first, then glory.')]);
            return true;
          }
          return false;
        },
      },
      {
        id: 'window', label: 'The window', x: 120, y: 130, w: 300, h: 300, walk: { x: 330, y: 620 },
        use(a) {
          a.say([line(WREN, S.flags.lampLit
            ? 'The beam sweeps the water, and the ship rides it home like a road.'
            : 'Out there: black water, white rocks, and a ship feeling her way in. Not long now.')]);
        },
      },
      {
        id: 'basket', label: 'Miso’s basket', x: 900, y: 540, w: 130, h: 80, walk: { x: 940, y: 620 },
        use(a) {
          a.say([line(WREN, S.flags.misoFound
            ? 'Miso’s basket, brought up here so he can supervise the lamp. He takes the job seriously.'
            : 'Miso’s basket, empty. He likes to sleep where he can watch the light turn.')]);
        },
      },
      {
        id: 'stairs-down', label: 'Stairs down', x: 60, y: 480, w: 90, h: 180, walk: { x: 210, y: 620 },
        use(a) { a.go('cottage'); },
      },
    ],
  },
};

/** Marta's conversation — three states of memory, read off the flags. */
export function martaDialogue(a) {
  const f = S.flags;
  if (f.lampLit) {
    a.say([
      line(MARTA, 'Lit and turning. Forty years I have kept that light, and tonight a girl and a cat kept it for me.'),
      line(MARTA, 'Sit by the fire, Wren. There is soup, and Miso has earned a whole fish to himself.'),
    ]);
    return;
  }
  if (!f.metMarta) {
    f.metMarta = true;
    f.martaKnows = true;
    a.say([
      line(MARTA, 'Wren? Oh, thank the tide. You felt it too — the lamp is dark and the wind is getting up.'),
      line(WREN, 'I saw it from the boat. What happened, Marta?'),
      line(MARTA, 'The oil ran dry at noon and the spare is locked in the cellar — and the cellar key is lost, girl, lost since Tuesday.'),
      line(MARTA, 'And Miso is gone. My cat, gone since noon, and he never misses a meal in his life.'),
      line(WREN, 'Then I will find them both. The lantern first — then the cat, then the key, then the oil.'),
      line(MARTA, 'The lantern hangs on its post outside. Take it, and mind the cliff path in this light.'),
    ]);
    return;
  }
  if (!f.misoFound) {
    a.say([
      line(MARTA, 'The ship passes at nightfall, Wren. No light, and she is on the rocks by the black stones.'),
      line(MARTA, 'Miso knows every hidey-hole on this island. Try the boathouse — and take a dried fish from my kitchen hook. That cat would cross the sea for one.'),
    ]);
    return;
  }
  a.say([
    line(MARTA, 'You found him! Oh, you beautiful, terrible cat. Where was he — no, do not tell me, let me guess: the boathouse crate.'),
    line(MARTA, 'And he dug up my cellar key besides. Clever boy. The oil is in the cellar, Wren — then the lamp, and quickly. The wind is rising.'),
  ]);
}

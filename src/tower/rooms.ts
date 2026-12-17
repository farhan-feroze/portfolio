import type { Stage } from './stage'

/** One room for each project, the lobby, and the brick front that hides a room from outside. */
export function createRooms(stage: Stage) {
  const r = stage.rect

  const shellRoom = (top: number, wall: string, stripe: string, floor: string) => {
    r(-84, top, 168, 90, wall);
    for (let x = -80; x < 84; x += 12) r(x, top, 2, 90, stripe);
    r(-84, top + 90, 168, 6, floor); r(-84, top + 90, 168, 1, '#f2f2f022');
  };

  // The dark backing behind a wall screen; the screenshot sits on top.
  const screen = (top: number) => { r(8, top + 12, 70, 46, '#0b0e17'); r(9, top + 13, 68, 44, '#2a2f45'); };

  /** M.I Enterprises: a chemical store with a periodic table on the wall. */
  const store = () => {
    const top = -88
    shellRoom(top, '#b9cfc6', '#aec7bd', '#4a5a56'); screen(top)
    // Hazard sign.
    r(64, -86, 10, 9, '#e9bc76'); r(68, -84, 2, 4, '#2a2f45'); r(68, -79, 2, 1, '#2a2f45');

    // The wall chart: one tile lights at a time, as on the site.
    r(-42, -80, 46, 34, '#e9efec'); r(-41, -79, 44, 32, '#14332f');
    const lit = stage.calm ? 7 : Math.floor(stage.clock * 1.6) % 20;
    const kinds = ['#a9cdb8', '#3e8e7e', '#e4eef0', '#6fb5a3'];
    for (let i = 0; i < 20; i++) {
      const x = -39 + (i % 5) * 8, y = -77 + Math.floor(i / 5) * 7;
      r(x, y, 7, 6, i === lit ? '#ffffff' : kinds[(i * 7 + (i >> 2)) % 4]);
      r(x + 1, y + 1, 3, 1, i === lit ? '#e9bc76' : '#123b36'); r(x + 1, y + 3, 5, 1, i === lit ? '#e9bc76' : '#2f6f63');
    }
    r(-40, -78, 42, 1, '#2f6f63');
    r(-42, -80, 46, 1, '#ffffff'); r(-42, -46, 46, 1, '#c3d0cb');

    // Shelves of drums and cans.
    r(-82, -50, 3, 52, '#4a5a56'); r(-45, -50, 3, 52, '#4a5a56');
    const drum = (x: number, y: number, c: string) => { r(x, y - 12, 10, 12, c); r(x, y - 12, 10, 2, '#e9efec44'); r(x, y - 8, 10, 1, '#0b1f1d55'); r(x, y - 3, 10, 1, '#0b1f1d55'); r(x + 2, y - 7, 6, 3, '#f2f2f0'); r(x + 4, y - 6, 2, 1, '#d9452b'); };
    const can = (x: number, y: number) => { r(x, y - 10, 10, 10, '#e9bc76'); r(x + 1, y - 13, 4, 3, '#c99a52'); r(x + 6, y - 12, 3, 2, '#2a2f45'); r(x + 2, y - 7, 6, 3, '#f2f2f0'); r(x + 3, y - 6, 4, 1, '#14332f'); };
    ([[-34, 2], [-16, 0], [2, 1]] as const).forEach(([y, k]) => {
      r(-81, y, 37, 2, '#6e7f7a');
      [0, 1, 2].forEach((i) => {
        const x = -79 + i * 11;
        if ((i + k) % 3 === 0) can(x, y); else drum(x, y, ['#2f7f72', '#3f6ea8', '#6fb5a3', '#2f7f72'][(i + k + 1) % 4]);
      });
    });

    // Lab bench with flasks and a beaker.
    r(-14, -14, 44, 3, '#e4eef0'); r(-12, -11, 40, 13, '#5a6b66'); r(-12, -11, 40, 1, '#47564f');
    r(-4, -6, 14, 8, '#47564f'); r(-3, -5, 12, 1, '#6f7f79');
    const bubble = (x: number, y: number, n: number, c: string) => {
      const k = stage.calm ? 2 : Math.floor((stage.clock * 5 + n * 2) % 6);
      r(x, y - k, 1, 1, c);
    };
    // Flask one: green.
    r(-6, -27, 4, 4, '#cfe3dc'); r(-9, -23, 10, 3, '#cfe3dc'); r(-11, -20, 14, 6, '#cfe3dc');
    r(-10, -18, 12, 4, '#74dcc0'); r(-8, -22, 8, 1, '#74dcc0');
    bubble(-8, -19, 0, '#d9fff5'); bubble(-4, -19, 1, '#d9fff5'); bubble(-1, -19, 2, '#d9fff5');
    // Flask two: blue.
    r(10, -27, 4, 4, '#cfe3dc'); r(7, -23, 10, 3, '#cfe3dc'); r(5, -20, 14, 6, '#cfe3dc');
    r(6, -17, 12, 3, '#a3b4ff');
    // Beaker.
    r(21, -22, 9, 8, 'rgba(207,227,220,.55)'); r(22, -18, 7, 4, '#e9bc76'); r(21, -22, 9, 1, '#e9efec');

    // Quote counter: a form, a pen and a phone.
    r(32, -16, 36, 18, '#4a3524'); r(30, -18, 40, 3, '#d9b58a');
    r(38, -30, 14, 12, '#f2f2f0'); r(40, -27, 10, 1, '#5a5f73'); r(40, -24, 8, 1, '#5a5f73'); r(40, -21, 10, 1, '#5a5f73'); r(46, -30, 2, 2, '#d9452b');
    r(56, -28, 8, 10, '#2a2f45'); r(57, -27, 6, 7, '#74dcc0'); r(59, -24, 2, 2, '#14332f');
  };

  const office = () => {
    shellRoom(8, '#1d4a39', '#19402f', '#7a5a3c'); screen(8);
    // Porch light.
    r(-22, 20, 8, 3, '#2a2f45'); r(-21, 23, 6, 8, '#ffd48a'); r(-28, 31, 20, 10, 'rgba(255,212,138,.14)');
    // Filing cabinet.
    r(-78, 46, 22, 52, '#8fa3c8');
    [50, 66, 82].forEach((y) => { r(-76, y, 18, 13, '#7186ad'); r(-70, y + 5, 6, 2, '#f2f2f0'); });
    // Front desk with a clerk's papers.
    r(-32, 76, 38, 4, '#b98a5a'); r(-30, 80, 34, 18, '#8a5f3d'); r(-26, 70, 10, 6, '#f2f2f0'); r(-13, 72, 11, 4, '#a3b4ff'); r(-4, 66, 2, 10, '#2a2f45'); r(-8, 62, 10, 5, '#e9bc76');
    // Till on a counter.
    r(32, 80, 34, 18, '#4a3524'); r(36, 70, 26, 10, '#e9bc76'); r(40, 65, 12, 5, '#2a2f45'); r(41, 66, 10, 2, '#74dcc0'); r(40, 74, 3, 2, '#5a4a2a'); r(46, 74, 3, 2, '#5a4a2a'); r(52, 74, 3, 2, '#5a4a2a');
  };

  const studio = () => {
    shellRoom(104, '#a89b8a', '#a09382', '#5d554c'); screen(104);
    [[-48, 110, 24, 8], [-70, 168, 14, 20], [-2, 180, 18, 8]].forEach(([x, y, w, h]) => r(x, y, w, h, '#b9ad9d'));
    // Swatches.
    ['#e6dccb', '#b4745a', '#8c9a8b', '#c7b299', '#6f6a66', '#a8927b'].forEach((c, i) => {
      const x = -76 + (i % 3) * 14, y = 122 + Math.floor(i / 3) * 18;
      r(x - 1, y - 1, 12, 16, '#f2f2f0'); r(x, y, 10, 14, c);
    });
    // Ladder.
    r(-12, 130, 3, 64, '#d9b58a'); r(2, 130, 3, 64, '#d9b58a');
    [138, 150, 162, 174, 186].forEach((y) => r(-12, y, 17, 2, '#c79f72'));
    // Sample table.
    r(-36, 174, 50, 4, '#d9c9ae'); r(-32, 178, 3, 16, '#3a332c'); r(8, 178, 3, 16, '#3a332c');
    r(-28, 169, 14, 5, '#e6dccb'); r(-10, 167, 12, 7, '#b4745a');
    // Buckets.
    ([[40, '#e6dccb'], [56, '#b4745a']] as const).forEach(([x, c]) => { r(x, 182, 13, 12, '#77706a'); r(x - 1, 180, 15, 3, c); r(x + 2, 185, 3, 6, c); });
  };

  const bakery = () => {
    shellRoom(200, '#7a2a22', '#70251e', '#b98a5a'); screen(200);
    for (let i = 0; i < 14; i++) { r(-84 + i * 12, 200, 12, 7, i % 2 ? '#f6ead7' : '#d9452b'); r(-82 + i * 12, 207, 8, 3, i % 2 ? '#f6ead7' : '#d9452b'); }
    // Shelves of bread.
    [228, 242].forEach((y) => {
      r(-50, y, 46, 2, '#4a2b1c');
      for (let i = 0; i < 3; i++) { r(-47 + i * 15, y - 6, 11, 6, '#c98a45'); r(-45 + i * 15, y - 7, 7, 1, '#e9bc76'); }
    });
    // Oven.
    r(-78, 248, 34, 42, '#8d8f96'); r(-74, 252, 26, 4, '#5a5d66'); r(-72, 262, 22, 18, '#2a1a14');
    const flame = stage.calm ? 0 : Math.floor(stage.clock * 6) % 3;
    r(-70, 270 - flame, 18, 8 + flame, '#ff9d3c'); r(-66, 274 - flame, 10, 4, '#ffd48a'); r(-44, 286, 14, 4, 'rgba(255,157,60,.3)');
    // Counter with cake.
    r(4, 268, 62, 4, '#f6ead7'); r(8, 272, 54, 18, '#5a3420');
    r(16, 265, 18, 3, '#d9d9df'); r(19, 257, 12, 8, '#f4a9b4'); r(19, 260, 12, 2, '#f6ead7'); r(24, 254, 2, 3, '#d9452b');
    r(40, 261, 16, 7, '#e9bc76'); r(43, 259, 10, 2, '#c98a45');
  };

  const lobby = () => {
    r(-84, 296, 168, 96, '#1b2236');
    for (let y = 300; y < 392; y += 8) for (let x = -84 + ((y / 8) % 2) * 8; x < 76; x += 16) r(x, y, 14, 1, '#252e48');
    // The lit door.
    r(-24, 326, 48, 66, '#e9bc76'); r(-20, 330, 40, 62, '#ffd48a'); r(-1, 330, 2, 62, '#a8803f'); r(-7, 360, 3, 5, '#6e4a30'); r(4, 360, 3, 5, '#6e4a30');
    r(-30, 316, 60, 8, '#d9452b'); for (let x = -30; x < 30; x += 12) r(x, 316, 6, 8, '#f6ead7');
    // Windows either side, lamp, mat.
    [-68, 46].forEach((x) => { r(x, 336, 22, 30, '#ffd48a'); r(x + 10, 336, 2, 30, '#1b2236'); r(x, 350, 22, 2, '#1b2236'); });
    r(-32, 392, 64, 3, '#6e4a30');
  };

  const brickFront = (top: number, lit: number[]) => {
    r(-84, top, 168, 96, '#2a2742');
    for (let y = top + 6; y < top + 96; y += 8) r(-84, y, 168, 1, '#232039');
    [-68, -18, 32].forEach((x, i) => {
      r(x - 2, top + 22, 40, 52, '#4b5478');
      r(x, top + 24, 36, 48, lit[i] ? '#ffd48a' : '#141a30');
      r(x + 17, top + 24, 2, 48, '#4b5478'); r(x, top + 46, 36, 2, '#4b5478');
    });
  };

  return { store, office, studio, bakery, lobby, brickFront }
}

import { noise, type Stage } from './stage'

/** The rooftop: tank, lift hut, table, umbrella, cat and, until he leaves, the developer. */
export function createRoof(stage: Stage) {
  const r = stage.rect

  const cat = () => {
    const flick = stage.calm ? 0 : Math.floor(stage.clock * 2) % 2;
    r(30, -7, 11, 7, '#d98c4a'); r(38, -12, 7, 6, '#d98c4a'); r(38, -14, 2, 2, '#d98c4a'); r(43, -14, 2, 2, '#d98c4a');
    if (stage.calm || stage.clock % 4 < 3.8) { r(40, -10, 1, 1, '#14210f'); r(43, -10, 1, 1, '#14210f'); }
    r(27, -6 - flick * 3, 3, 2 + flick * 3, '#b56f36'); r(32, -7, 1, 4, '#b56f36'); r(35, -7, 1, 4, '#b56f36');
  };

  const roofTop = () => {
    // Deck, parapet ends, puddles.
    r(-90, 0, 180, 8, '#343c5c'); r(-90, 0, 180, 2, '#4b5478');
    r(-90, -9, 7, 9, '#3f486b'); r(83, -9, 7, 9, '#3f486b'); r(-91, -11, 9, 2, '#59628a'); r(82, -11, 9, 2, '#59628a');
    r(-62, 0, 22, 1, '#8fa3e0'); r(56, 0, 18, 1, '#8fa3e0');
    // Water tank and antenna.
    r(-80, -34, 22, 24, '#4a3b36'); r(-82, -37, 26, 3, '#66524a'); r(-80, -26, 22, 2, '#2d2421'); r(-80, -16, 22, 2, '#2d2421');
    r(-77, -10, 3, 10, '#2d2421'); r(-64, -10, 3, 10, '#2d2421');
    r(64, -40, 20, 40, '#3f486b'); r(62, -43, 24, 3, '#59628a'); r(68, -32, 12, 32, '#232c4a'); r(73.5, -32, 1, 32, '#59628a');
    r(74, -66, 2, 23, '#6b7294'); r(69, -61, 12, 2, '#6b7294'); r(71, -53, 8, 2, '#6b7294');
    if (Math.floor(stage.clock * 1.5) % 2 === 0) r(73, -69, 4, 3, '#ff6b5a');

    // Chair.
    r(-42, -34, 4, 34, '#6e4a30'); r(-42, -15, 20, 3, '#8a5f3d'); r(-26, -12, 3, 12, '#6e4a30');
    if (!stage.away()) {
    // Legs and shoes.
    r(-34, -20, 24, 6, '#27304a'); r(-14, -18, 6, 18, '#27304a'); r(-13, -3, 10, 3, '#15131a');
    // Black T-shirt, lit along the back so it reads against the night.
    r(-36, -40, 16, 21, '#1b1a21'); r(-35, -41, 13, 2, '#3b3946'); r(-36, -39, 1, 17, '#3b3946'); r(-36, -22, 17, 3, '#121117');
    // Head and hair.
    r(-33, -55, 14, 14, '#c98f68'); r(-35, -58, 16, 6, '#1c1412'); r(-35, -54, 5, 9, '#1c1412'); r(-28, -60, 9, 2, '#1c1412');
    r(-23, -45, 3, 1, '#9a5f48'); r(-23, -51, 2, 2, '#1c1412'); r(-19, -50, 2, 3, '#c98f68');
    // Typing arm.
    const tap = stage.calm ? 0 : Math.floor(stage.clock * 7) % 2;
    r(-30, -35, 8, 8, '#2a2833'); r(-30, -27, 8, 4, '#c98f68'); r(-24, -28, 18, 5, '#c98f68'); r(-24, -23, 18, 1, '#a9744f'); r(-7, -29 + tap, 6, 4, '#d9a078');
    }

    // Table.
    r(-14, -22, 70, 4, '#b98a5a'); r(-14, -18, 70, 2, '#7d5a39'); r(-6, -16, 4, 16, '#6e4a30'); r(46, -16, 4, 16, '#6e4a30');
    // Umbrella pole, then the laptop in front of it.
    r(24, -70, 2, 48, '#8d8f96');
    r(-6, -24, 26, 2, '#aab0c8'); r(8, -41, 22, 18, '#565d7c'); r(10, -39, 18, 14, '#0f2a2c');
    const code = Math.floor(stage.clock * 2.5);
    for (let i = 0; i < 4; i++) {
      r(12 + (i % 2) * 2, -37 + i * 3, 4 + Math.floor(noise(code + i) * 10), 1, ['#74dcc0', '#a3b4ff', '#e9bc76', '#74dcc0'][i]);
    }
    r(0, -26, 20, 2, 'rgba(116,220,192,.25)');
    cat();
    // Framed photo stand (the picture itself is laid over it).
    r(30, -54, 26, 32, '#e9bc76'); r(32, -52, 22, 28, '#2a2f45');
    // Coffee.
    r(-12, -27, 5, 5, '#e6dccb'); r(-7, -26, 2, 2, '#e6dccb');
    if (!stage.calm) r(-11 + (Math.floor(stage.clock * 3) % 2), -31, 1, 3, 'rgba(255,255,255,.4)');
    // Umbrella canopy.
    const rib = ['#e9bc76', '#c99a52'];
    [[-8, -68, 66, 6], [-2, -73, 54, 5], [6, -77, 38, 4], [15, -80, 20, 3]].forEach(([x, y, w, h]) => r(x, y, w, h, '#e9bc76'));
    for (let x = -8; x < 58; x += 11) r(x, -62, 9, 3, rib[1]);
    r(8, -76, 2, 14, rib[1]); r(40, -76, 2, 14, rib[1]); r(24, -83, 2, 3, '#8d8f96');
    // Water running off the rim.
    if (!stage.calm) {
      [-8, 57].forEach((x, i) => r(x, -58 + ((stage.clock * 60 + i * 23) % 52), 1, 3, '#aec4ff'));
      // He is not under it.
      if (!stage.away()) [-32, -26].forEach((x, i) => r(x, -76 + ((stage.clock * 90 + i * 9) % 18), 1, 2, '#aec4ff'));
    }
    if (!stage.away()) { r(-31, -61, 2, 1, '#cfdcff'); r(-36, -41, 2, 1, '#cfdcff'); }
  };

  return { roofTop }
}

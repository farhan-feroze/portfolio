import { FOCUS } from './layout'
import { noise, type Stage } from './stage'

type Vec = [number, number, number]
type Box = [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: string, front: string, side: string]
type Building = { x: number; z: number; k: number; w: number; d: number; h: number }

/**
 * The opening: a bird's-eye view that swoops down onto the roof. A tiny 3D city,
 * projected by hand, whose tower lines up with the flat one so the two cross-fade.
 */
export function createIntro(stage: Stage) {
  let intro = stage.calm ? 4.4 : 0
  let T: Vec = [0, 0, 0]
  let D = 0, sinP = 0, cosP = 1, sinY = 0, cosY = 1, ox = 0, oy = 0, camX = 0, camH = 0, camZ = 0

  // ---- the opening: a bird's-eye view that swoops down onto the roof ----
  // A tiny 3D city drawn on the same low-resolution grid. Its tower lines up
  // with the flat one, so the two cross-fade without a jump.
  // Spliced into pixel-logic.js by make-pixel.mjs.
  const LONG = 4.4;

  const air = document.createElement('canvas');

  const a = air.getContext('2d')!;

  const F = 420; // at this distance one world unit is one canvas pixel

  const clamp = (v: number) => Math.max(0, Math.min(1, v));

  const mix = (from: number, to: number, k: number) => from + (to - from) * k;

  const progress = () => clamp((intro - 0.6) / (LONG - 0.6));

  const ui = () => clamp((progress() - 0.86) / 0.14);

  const flying = () => intro < LONG;

  const depth = (X: number, Y: number, Z: number) => D - (Y - T[1]) * sinP - ((X - T[0]) * sinY + (Z - T[2]) * cosY) * cosP;

  const proj = (p: Vec): [number, number] | null => {
    const dx = p[0] - T[0], dy = p[1] - T[1], dz = p[2] - T[2];
    const rx = dx * cosY - dz * sinY, rz = dx * sinY + dz * cosY;
    const zc = D - dy * sinP - rz * cosP;
    if (zc < 30) return null;
    return [ox + (F * rx) / zc, oy - (F * (dy * cosP - rz * sinP)) / zc];
  };

  const poly = (pts: Vec[], c: string) => {
    const q = pts.map(proj);
    if (q.some((p) => !p)) return;
    a.fillStyle = c; a.beginPath();
    q.forEach((p, i) => (i ? a.lineTo(p![0], p![1]) : a.moveTo(p![0], p![1])));
    a.closePath(); a.fill();
  };

  const flat = (x0: number, x1: number, z0: number, z1: number, y: number, c: string) => poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c);

  const wallZ = (x0: number, x1: number, y0: number, y1: number, z: number, c: string) => poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], c);

  const wallX = (z0: number, z1: number, y0: number, y1: number, x: number, c: string) => poly([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], c);

  // Only the faces the camera can see.
  const box = (...[x0, x1, y0, y1, z0, z1, top, front, side]: Box) => {
    if (camZ > z1) wallZ(x0, x1, y0, y1, z1, front);
    if (camZ < z0) wallZ(x0, x1, y0, y1, z0, front);
    if (camX > x1) wallX(z0, z1, y0, y1, x1, side);
    if (camX < x0) wallX(z0, z1, y0, y1, x0, side);
    if (camH > y1) flat(x0, x1, z0, z1, y1, top);
  };

  const GROUND = -392;

  const CITY: Building[] = []
  for (let gx = -6; gx <= 6; gx++) {
    for (let gz = -7; gz <= 4; gz++) {
      const x = gx * 230, z = gz * 210 - 60, k = (gx + 9) * 31 + gz + 11;
      // Keep the tower's plot and the view in front of it clear.
      if (!gx && !gz) continue;
      // Low rooftops nearby, so the view onto the roof stays clear.
      const near = Math.abs(x) < 470 && z > -300;
      CITY.push({ x, z, k, w: 110 + noise(k) * 60, d: 90 + noise(k + 1) * 60, h: near ? 36 + noise(k + 2) * 60 : 60 + noise(k + 2) * 230 });
    }
  }

  const ground = () => {
    flat(-1800, 1800, -1900, 1000, GROUND, '#0b0f1c');
    for (let i = -7; i <= 6; i++) flat(i * 230 + 95, i * 230 + 135, -1650, 900, GROUND, '#151b2e');
    for (let j = -7; j <= 4; j++) flat(-1550, 1550, j * 210 + 30, j * 210 + 60, GROUND, '#151b2e');
    // Street lamps and cars.
    for (let i = -5; i <= 4; i++) {
      for (let j = -5; j <= 3; j++) {
        const p = proj([i * 230 + 115, GROUND, j * 210 + 45]);
        if (p) { a.fillStyle = '#b79a5e'; a.fillRect(Math.round(p[0]), Math.round(p[1]), 2, 2); }
      }
    }
    for (let n = 0; n < 34; n++) {
      const lane = Math.floor(noise(n + 20) * 9) - 4;
      const run = ((noise(n + 60) * 2400 + stage.clock * (90 + noise(n) * 90)) % 2400) - 1200;
      const p = n % 2 ? proj([run, GROUND, lane * 210 + 45]) : proj([lane * 230 + 115, GROUND, run]);
      if (p) { a.fillStyle = n % 3 ? '#ffe2a8' : '#ff6b5a'; a.fillRect(Math.round(p[0]), Math.round(p[1]), 2, 2); }
    }
  };

  const building = (b: Building) => {
    // Skip what is off screen; this is most of the city once the camera is low.
    const roof = proj([b.x, GROUND + b.h, b.z])
    if (roof && (Math.abs(roof[0] - stage.W / 2) > stage.W || roof[1] < -stage.H / 2 || roof[1] > stage.H * 2)) return
    const x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, top = GROUND + b.h;
    const tint = noise(b.k + 3) > 0.5;
    box(x0, x1, GROUND, top, z0, z1, tint ? '#2b3454' : '#252d4a', tint ? '#161e36' : '#131a30', '#0f1527');
    box(x0 + 18, x0 + 48, top, top + 12, z0 + 18, z0 + 44, '#3a4266', '#222a46', '#1a2138');
    // Windows are under a pixel wide from high up, so they wait.
    for (let y = GROUND + 22; D < 1500 && y < top - 14; y += 34) {
      for (let i = 0; i < 3; i++) {
        if (noise(b.k * 7 + y + i) < 0.62) continue;
        const u = x0 + 16 + i * ((b.w - 44) / 2);
        if (camZ > z1) wallZ(u, u + 12, y, y + 14, z1, '#8a7a52');
        if (camX > x1) wallX(z0 + 14 + i * 30, z0 + 26 + i * 30, y, y + 14, x1, '#6d6248');
        if (camX < x0) wallX(z0 + 14 + i * 30, z0 + 26 + i * 30, y, y + 14, x0, '#6d6248');
      }
    }
  };

  const UP = 96;
  const RAW: Box[] = [
    // [x0, x1, y0, y1, z0, z1, top, front, side]
    [-90, -83, 0, 11, -120, 0, '#59628a', '#3f486b', '#343c5c'], [83, 90, 0, 11, -120, 0, '#59628a', '#3f486b', '#343c5c'],
    [-83, 83, 0, 9, -120, -113, '#59628a', '#3f486b', '#343c5c'],
    [-77, -74, 0, 10, -38, -35, '#2d2421', '#2d2421', '#2d2421'], [-64, -61, 0, 10, -38, -35, '#2d2421', '#2d2421', '#2d2421'],
    [-80, -58, 10, 34, -46, -26, '#66524a', '#4a3b36', '#3a2e2a'],
    [64, 84, 0, 40, -34, -2, '#59628a', '#3f486b', '#343c5c'], [74, 76, 40, 66, -18, -16, '#8d8f96', '#6b7294', '#6b7294'],
    [-42, -38, 0, 34, -8, 4, '#8a5f3d', '#6e4a30', '#5a3b26'], [-42, -22, 12, 15, -8, 6, '#8a5f3d', '#6e4a30', '#5a3b26'],
    [-34, -10, 15, 20, -8, 4, '#343f66', '#27304a', '#1f273d'], [-14, -8, 0, 18, -4, 4, '#343f66', '#27304a', '#1f273d'],
    [-36, -20, 20, 40, -8, 4, '#34323d', '#1b1a21', '#121117'], [-33, -19, 41, 54, -8, 2, '#c98f68', '#c98f68', '#a9744f'],
    [-35, -19, 54, 60, -9, 3, '#2b1d18', '#1c1412', '#1c1412'], [-24, -16, 22, 28, 2, 7, '#34323d', '#2a2833', '#121117'], [-16, -6, 22, 27, 2, 7, '#d9a078', '#c98f68', '#a9744f'],
    [-6, -3, 0, 18, -6, -2, '#6e4a30', '#6e4a30', '#5a3b26'], [46, 49, 0, 18, -6, -2, '#6e4a30', '#6e4a30', '#5a3b26'],
    [-14, 56, 18, 22, -16, 10, '#d0a06c', '#b98a5a', '#7d5a39'], [8, 30, 22, 41, -6, -3, '#8890b4', '#565d7c', '#454b66'],
    [-6, 8, 22, 24, -4, 8, '#aab0c8', '#8890b4', '#565d7c'], [30, 56, 22, 54, -4, -1, '#f2cf92', '#e9bc76', '#c99a52'],
    [-12, -7, 22, 27, 0, 5, '#f6ead7', '#e6dccb', '#c7b299'], [24, 26, 22, 70, -12, -10, '#8d8f96', '#8d8f96', '#8d8f96'],
    [30, 45, 0, 8, 2, 10, '#e6a066', '#d98c4a', '#b56f36']
  ];
  const ROOF: Box[] = RAW.map(([x0, x1, y0, y1, ...rest]) => [x0, x1, y0 + UP, y1 + UP, ...rest] as Box);

  const umbrella = () => {
    const rim: Vec[] = []
    for (let i = 0; i < 10; i++) {
      const t = (i / 10) * Math.PI * 2;
      rim.push([25 + Math.cos(t) * 33, 63 + UP, -4 + Math.sin(t) * 28]);
    }
    rim.map((p, i) => ({ q: rim[(i + 1) % 10], p, i }))
      .sort((m, n) => depth(n.p[0], 70 + UP, n.p[2]) - depth(m.p[0], 70 + UP, m.p[2]))
      .forEach(({ p, q, i }) => poly([[25, 82 + UP, -4], p, q], i % 2 ? '#c99a52' : '#e9bc76'));
  };

  const myTower = () => {
    box(-90, 90, GROUND, UP, -120, 0, '#343c5c', '#2a2742', '#232039');
    if (camZ > 0) {
      ([[-88, [0, 1, 1]], [8, [1, 0, 1]], [104, [0, 1, 0]], [200, [1, 1, 0]]] as [number, number[]][]).forEach(([top, lit]) => {
        [-68, -18, 32].forEach((x, i) => wallZ(x, x + 36, -(top + 72), -(top + 24), 0.5, lit[i] ? '#ffd48a' : '#141a30'));
      });
      [8, 104, 200, 296].forEach((y) => wallZ(-90, 90, -y, -(y - 6), 0.8, '#343c5c'));
      wallZ(-24, 24, GROUND, -326, 0.8, '#ffd48a');
      wallZ(-46, 46, 69, 84, 0.8, '#1b4a48');
    }
    [-90, 90].forEach((x) => {
      if ((x > 0 && camX <= x) || (x < 0 && camX >= x)) return;
      for (let y = -360; y < 76; y += 48) [-96, -52].forEach((z) => wallX(z, z + 20, y, y + 22, x * 1.005, noise(y + z + x) > 0.5 ? '#ffd48a' : '#141a30'));
    });
    flat(-62, -40, -10, 30, UP + 0.5, '#4f5d94'); flat(52, 74, -90, -60, UP + 0.5, '#4f5d94');
    ROOF.map((p) => ({ p, z: depth((p[0] + p[1]) / 2, (p[2] + p[3]) / 2, (p[4] + p[5]) / 2) }))
      .sort((m, n) => n.z - m.z)
      .forEach(({ p }) => box(...p));
    umbrella();
  };

  const rain3 = () => {
    a.strokeStyle = 'rgba(174,196,255,.45)'; a.lineWidth = 1;
    for (let i = 0; i < 260; i++) {
      const X = noise(i + 3) * 1500 - 750, Z = noise(i + 303) * 1300 - 850;
      const Y = 560 - ((noise(i + 603) * 900 + stage.clock * 520) % 900);
      if (depth(X, Y, Z) < 120) continue;
      const p = proj([X, Y, Z]), q = proj([X, Y + 26, Z]);
      if (p && q) { a.beginPath(); a.moveTo(p[0], p[1]); a.lineTo(q[0], q[1]); a.stroke(); }
    }
  };

  // Draws the city over whatever is on the canvas, fading out as it lands.
  const overhead = () => {
    if (!flying()) return;
    const p = progress();
    const e = p * p * p * (p * (p * 6 - 15) + 10);
    const pitch = (Math.PI / 2) * Math.pow(1 - e, 1.15);
    const yaw = 0.75 * Math.pow(1 - e, 2);
    D = F + 1750 * Math.pow(1 - e, 2);
    T = [0, mix(0, -FOCUS[0], e), mix(-60, 0, e)];
    sinP = Math.sin(pitch); cosP = Math.cos(pitch); sinY = Math.sin(yaw); cosY = Math.cos(yaw);
    ox = mix(stage.W / 2, stage.cx, e); oy = mix(stage.H / 2, FOCUS[0] - stage.camY, e);
    camX = T[0] + D * cosP * sinY; camH = T[1] + D * sinP; camZ = T[2] + D * cosP * cosY;

    if (air.width !== stage.W || air.height !== stage.H) { air.width = stage.W; air.height = stage.H; }
    a.fillStyle = '#070a14'; a.fillRect(0, 0, stage.W, stage.H);
    ground();
    CITY.map((b) => ({ b, z: depth(b.x, GROUND, b.z) }))
      .concat([{ b: null as unknown as Building, z: depth(0, GROUND, -60) }])
      .sort((m, n) => n.z - m.z)
      .forEach(({ b }) => (b ? building(b) : myTower()));
    rain3();
    stage.g.globalAlpha = 1 - ui();
    stage.g.drawImage(air, 0, 0);
    stage.g.globalAlpha = 1;
  };
  return {
    draw: overhead,
    ui,
    flying,
    tick: (dt: number) => { if (flying()) intro += dt },
    land: () => { intro = LONG },
    replay: () => { intro = 0 },
  }
}

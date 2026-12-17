import { ROOF_DY } from './layout'
import { noise, type Stage } from './stage'

/** Everything outdoors: sky, distant city, rain and splashes. */
export function createSky(stage: Stage) {
  const r = stage.rect

  const sky = () => {
    const bands = ['#070a14', '#0a0f1f', '#0e1529', '#121b33', '#17213d'];
    bands.forEach((c, i) => { stage.g.fillStyle = c; stage.g.fillRect(0, Math.floor((stage.H / 5) * i), stage.W, Math.ceil(stage.H / 5)); });
    // Moon behind cloud.
    const mx = Math.round(stage.W * (stage.tall ? 0.8 : 0.9)), my = stage.tall ? 26 : 30;
    stage.g.fillStyle = '#d9d3c0'; stage.g.fillRect(mx - 6, my - 9, 12, 18); stage.g.fillRect(mx - 9, my - 6, 18, 12);
    stage.g.fillStyle = '#2a3350';
    [[mx - 24, my + 1, 30, 6], [mx - 16, my - 3, 18, 4], [mx + 2, my + 6, 24, 5]].forEach(([x, y, w, h]) => stage.g.fillRect(x, y, w, h));
  };

  const skyline = () => {
    const shift = stage.camY * 0.35;
    for (let i = 0; i * 34 < stage.W + 34; i++) {
      const h = 50 + Math.floor(noise(i + 1) * 70);
      const top = Math.round(stage.H * 0.72 - h - shift);
      stage.g.fillStyle = i % 2 ? '#121a30' : '#0f1628';
      stage.g.fillRect(i * 34, top, 30, stage.H - top);
      for (let wy = top + 6; wy < stage.H; wy += 10) {
        for (let wx = 4; wx < 26; wx += 8) {
          if (noise(i * 97 + wy * 3 + wx) > 0.8) { stage.g.fillStyle = '#6d6248'; stage.g.fillRect(i * 34 + wx, wy, 3, 4); }
        }
      }
    }
  };

  const drops = Array.from({ length: 170 }, (_, i) => ({ x: noise(i + 2), y: noise(i + 500), s: 0.8 + noise(i + 900) * 0.6 }));

  // The umbrella keeps this box dry.
  const dry = (x: number, y: number) => x > -12 && x < 62 && y > -66 && y < 0;

  const rain = (front: boolean) => {
    drops.forEach((d, i) => {
      if ((i % 3 === 0) !== front) return;
      const fall = (d.y * (stage.H + 20) + stage.clock * 150 * d.s) % (stage.H + 20) - 10;
      const x = ((d.x * (stage.W + 60) - fall * 0.25) % (stage.W + 60) + stage.W + 60) % (stage.W + 60) - 10;
      const wx = x - stage.cx, wy = fall + stage.camY;
      const indoors = front && wx > -90 && wx < 90 && wy > ROOF_DY + 2;
      if (indoors || (front && dry(wx, wy - ROOF_DY))) return;
      stage.g.fillStyle = front ? 'rgba(174,196,255,.62)' : 'rgba(132,152,210,.30)';
      stage.g.fillRect(Math.round(x), Math.round(fall), 1, front ? 5 : 3);
      stage.g.fillRect(Math.round(x) - 1, Math.round(fall) + (front ? 5 : 3), 1, 2);
    });
  };

  const splashes = () => {
    for (let i = 0; i < 16; i++) {
      const t = (stage.clock * 2.2 + noise(i + 40)) % 1;
      const x = -84 + Math.floor(noise(i + 70 + Math.floor(stage.clock * 2.2 + noise(i + 40))) * 168);
      if (dry(x, -1) || t > 0.45) continue;
      const spread = 1 + Math.floor(t * 6);
      r(x - spread, -2, 1, 1, '#aec4ff'); r(x + spread, -2, 1, 1, '#aec4ff'); r(x, -3 - (t < 0.2 ? 1 : 0), 1, 1, '#aec4ff');
    }
  };

  return { sky, skyline, rain, splashes, dry }
}

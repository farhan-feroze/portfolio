/**
 * The film's timing and positions, as plain numbers: scroll progress goes in,
 * one frame comes out. Nothing here touches the page.
 */

/** Hero, Porchlight, exploded view, X-ray, Atelier Calce, Oven to Orders, contact. */
export const SCENES = 7
const LAST = SCENES - 1

/** The fixed canvas each layout is drawn on before being scaled to the screen. */
export const STAGE = {
  wide: { width: 1440, height: 900 },
  tall: { width: 390, height: 720 },
}

// x, y, scale, rotateX, rotateY, rotateZ, explode
type Pose = [number, number, number, number, number, number, number]

const WIDE: Pose[] = [
  [1020, 470, 0.95, 6, -22, 0, 0],
  [960, 460, 1.08, 0, 0, 0, 0],
  [975, 560, 0.72, 56, 0, -38, 1],
  [950, 460, 1.18, 0, 0, 0, 0],
  [490, 460, 1.05, 3, 18, 0, 0],
  [970, 460, 1.05, 3, -18, 0, 0],
  [1090, 420, 0.3, 0, 40, 0, 0],
]

const TALL: Pose[] = [
  [195, 225, 0.46, 6, -18, 0, 0],
  [195, 220, 0.5, 0, 0, 0, 0],
  [200, 285, 0.32, 56, 0, -38, 1],
  [195, 220, 0.52, 0, 0, 0, 0],
  [195, 220, 0.48, 3, 16, 0, 0],
  [195, 220, 0.48, 3, -16, 0, 0],
  [195, 170, 0.14, 0, 40, 0, 0],
]

/** Where each scene's text starts in the tall layout. */
export const TALL_TEXT_TOPS = [390, 380, 405, 390, 380, 390, 305]

const BACKGROUNDS = ['#0b0e17', '#0c1c19', '#0c1c19', '#0e1730', '#1d1613', '#220f1b', '#141a30']

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const smooth = (v: number) => v * v * (3 - 2 * v)

export function frame(progress: number, tall: boolean) {
  const t = clamp(progress) * LAST
  const i = Math.min(LAST - 1, Math.floor(t))
  // Hold still for the first and last fifth of each step, ease in between.
  const f = smooth(clamp((t - i - 0.2) / 0.6))

  const poses = tall ? TALL : WIDE
  const from = poses[i]
  const to = poses[i + 1]
  const [x, y, scale, rx, ry, rz, explode] = from.map((n, k) => n + (to[k] - n) * f)
  // A half turn while moving between the projects.
  const spin = i === 3 || i === 4 ? -40 * Math.sin(Math.PI * f) : 0
  const gap = (tall ? 165 : 195) * explode

  return {
    background: BACKGROUNDS[Math.round(t)],
    subject: `translate(${x}px, ${y}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry + spin}deg) rotateZ(${rz}deg)`,
    subjectOpacity: clamp((5.75 - t) * 3),
    exploded: explode > 0.02,
    /** Depth of each layer, bottom (payments) to top (interface). */
    layers: [0, 1, 2, 3].map((k) => `translateZ(${Math.round(k * gap)}px)`),
    /** How much of the screenshot, from the left, the X-ray leaves alone (%). */
    lens: 100 - 75 * clamp((t - 2.75) / 0.45),
    xray: clamp(1.6 - Math.abs(t - 3) * 3),
    atelier: clamp((t - 3.35) * 3),
    oven: clamp((t - 4.35) * 3),
    scenes: Array.from({ length: SCENES }, (_, n) => ({
      opacity: clamp(1.6 - Math.abs(t - n) * 3),
      shift: Math.round((n - t) * 70),
    })),
  }
}

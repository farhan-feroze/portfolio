/** The shared low-resolution canvas and the few values every part of the scene reads. */
export class Stage {
  g: CanvasRenderingContext2D
  /** Canvas size in art pixels, and how many CSS pixels each one covers. */
  W = 360
  H = 225
  S = 4
  tall = false
  /** Where world x = 0 and the top of the view fall on the canvas. */
  cx = 240
  camY = -40
  clock = 0
  /** Scroll position as a floor number, 0 (roof) to 5 (front door), eased. */
  current = 0
  level = -1
  readonly calm: boolean

  constructor(canvas: HTMLCanvasElement, calm: boolean) {
    this.g = canvas.getContext('2d')!
    this.calm = calm
  }

  /** A rectangle in world coordinates, snapped to whole pixels. */
  rect = (x: number, y: number, w: number, h: number, colour: string) => {
    this.g.fillStyle = colour
    this.g.fillRect(Math.round(this.cx + x), Math.round(y + this.dy - this.camY), Math.round(w), Math.round(h))
  }

  /** Added to every y while the roof is drawn, so it can sit above the top floor. */
  dy = 0

  /** How far a floor's brick front has faded away, 0 to 1. */
  openness(floor: number) {
    return Math.max(0, Math.min(1, (0.5 - Math.abs(this.current - floor)) / 0.35))
  }

  /** Whether the developer has left the table. */
  away() {
    return this.current > 0.12
  }
}

/** Repeatable pseudo-random number from 0 to 1. */
export const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

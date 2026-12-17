import { createApplication } from './application'
import { createIntro } from './intro'
import { FLOOR, FOCUS, LAST, ROOF_DY, SAY, SPOTS, TINT, roomTop } from './layout'
import { createPeople } from './people'
import { createRoof } from './roof'
import { createRooms } from './rooms'
import { createSky } from './sky'
import { Stage } from './stage'

const SCREEN_SPOTS = ['screen', 'interface', 'motion', 'hook']

/**
 * Runs the tower inside the markup rendered by `Tower`. Moving things are drawn
 * on one small canvas; screenshots, photo and words are sharp HTML over it.
 * The animation writes to the page directly, so React never re-renders per frame.
 */
export function startTower(root: HTMLElement) {
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const view = $('.view')
  const canvas = $<HTMLCanvasElement>('canvas')
  const panels = all('[data-p]')
  const stops = all('[data-go]')
  const shots = all('[data-shot]')
  const bubble = $('.say')
  const sign = $('.neon')
  const stamp = $('.stamp')
  const tag = $('.metag')
  const send = $<HTMLButtonElement>('[data-send]')
  const skip = $('.skip')
  const chrome = all('[data-chrome]')

  const stage = new Stage(canvas, matchMedia('(prefers-reduced-motion: reduce)').matches)
  const sky = createSky(stage)
  const roof = createRoof(stage)
  const rooms = createRooms(stage)
  const people = createPeople(stage)
  const intro = createIntro(stage)
  const application = createApplication(stage, {
    person: people.person,
    button: send,
    caption: $('[data-info="2"]'),
    clearChoice: () => choose(''),
  })

  let pick = ''
  let target = 0
  /** When a note was sent from the front desk, on the stage clock. */
  let noteAt: number | null = null

  const choose = (key: string) => {
    pick = key
    all('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === key)))
    all('[data-info]').forEach((el) => {
      el.textContent = key && SPOTS[key].floor === Number(el.dataset.info) ? SPOTS[key].note : ''
    })
  }

  // ---- canvas ----
  const tower = () => {
    rooms.store()
    rooms.office()
    rooms.studio()
    rooms.bakery()
    rooms.lobby()
    people.workers()
    application.draw()
    const fronts: [number, number[]][] = [[-88, [0, 1, 1]], [8, [1, 0, 1]], [104, [0, 1, 0]], [200, [1, 1, 0]]]
    // A sent note flies from the door to the dark window, which then lights.
    const flight = noteAt === null ? 0 : stage.calm ? 1 : Math.max(0, Math.min(1, (stage.clock - noteAt - 0.25) / 1.3))
    if (flight === 1) fronts[3][1][2] = 1
    fronts.forEach(([top, lit], i) => {
      const alpha = 1 - stage.openness(i + 1)
      if (alpha <= 0) return
      stage.g.globalAlpha = alpha
      rooms.brickFront(top, lit)
      stage.g.globalAlpha = 1
    })
    const r = stage.rect
    // Slabs and side walls.
    ;[8, 104, 200, 296].forEach((y) => {
      r(-90, y - 6, 180, 6, '#343c5c')
      r(-90, y - 6, 180, 1, '#4b5478')
    })
    r(-90, -88, 6, 480, '#3f486b')
    r(84, -88, 6, 480, '#3f486b')
    if (flight > 0 && flight < 1) {
      const x = Math.round(50 * flight)
      const y = Math.round(350 - 102 * flight - Math.sin(Math.PI * flight) * 22)
      r(x - 8, y - 5, 16, 11, '#05070d')
      r(x - 7, y - 4, 14, 9, '#f6ead7')
      r(x - 5, y - 3, 3, 1, '#c9b99b')
      r(x + 2, y - 3, 3, 1, '#c9b99b')
      r(x - 2, y - 1, 4, 3, '#d9452b')
    }
    // Street and lamp.
    r(-400, 392, 800, 60, '#0b1020')
    r(-400, 392, 800, 2, '#2c3550')
    r(-20, 398, 40, 1, 'rgba(255,212,138,.45)')
    r(-12, 402, 24, 1, 'rgba(255,212,138,.3)')
    r(108, 340, 3, 52, '#6b7294')
    r(103, 336, 13, 5, '#ffd48a')
    r(96, 341, 27, 14, 'rgba(255,212,138,.10)')
  }

  // Corner marks round the chosen object.
  const brackets = () => {
    if (!pick) return
    const { floor, box: [x, y, w, h] } = SPOTS[pick]
    if (stage.openness(floor) < 0.9) return
    const colour = Math.floor(stage.clock * 3) % 2 && !stage.calm ? '#f2f2f0' : '#e9bc76'
    const corners = [[x - 3, y - 3, 1, 1], [x + w + 2, y - 3, -1, 1], [x - 3, y + h + 2, 1, -1], [x + w + 2, y + h + 2, -1, -1]]
    corners.forEach(([px, py, dx, dy]) => {
      stage.rect(dx > 0 ? px : px - 6, py, 7, 2, colour)
      stage.rect(px, dy > 0 ? py : py - 6, 2, 7, colour)
    })
  }

  // ---- the sharp things laid over the pixels ----
  const place = (el: HTMLElement, x: number, y: number, w: number, h: number, alpha: number) => {
    const { S, cx, camY } = stage
    el.style.left = `${Math.round(cx + x) * S}px`
    el.style.top = `${Math.round(y - camY) * S}px`
    el.style.width = `${w * S}px`
    el.style.height = `${h * S}px`
    el.style.opacity = String(alpha)
    el.style.visibility = alpha > 0 ? 'visible' : 'hidden'
  }

  const overlays = (ui: number) => {
    shots.forEach((el) => {
      if (el.dataset.shot === 'photo') return place(el, 33, -51 + ROOF_DY, 20, 26, ui)
      const floor = Number(el.dataset.shot)
      place(el, 11, roomTop(floor) + 15, 64, 40, stage.openness(floor))
    })

    panels.forEach((el) => {
      const n = Number(el.dataset.p)
      const o = Math.max(0, Math.min(1, 1.4 - Math.abs(stage.current - n) * 3)) * ui
      el.style.opacity = String(o)
      el.style.visibility = o > 0 ? 'visible' : 'hidden'
      el.style.transform = `translateY(${Math.round((n - stage.current) * 50)}px)`
    })

    const now = Math.round(stage.current)
    if (now !== stage.level) {
      stage.level = now
      root.style.background = TINT[now]
      stops.forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.go) === now)))
      choose('')
    }

    // "Me!", pointing at the photo on the table.
    tag.style.left = `${Math.round(stage.cx + 56) * stage.S}px`
    tag.style.top = `${Math.round(-38 + ROOF_DY - stage.camY) * stage.S}px`
    tag.style.fontSize = `${6 * stage.S}px`
    tag.style.opacity = String(ui)
    tag.style.visibility = ui > 0 ? 'visible' : 'hidden'

    // Speech bubble, neon sign and stamp.
    const near = Math.max(0, Math.min(1, 1 - Math.abs(stage.current - now) * 5))
    if (bubble.textContent !== SAY[now]) bubble.textContent = SAY[now]
    bubble.classList.toggle('up', now > 0)
    bubble.style.opacity = String(near * ui)
    bubble.style.left = `${Math.round(stage.cx + (now ? 84 : -28)) * stage.S}px`
    bubble.style.top = `${Math.round((now ? FLOOR[now] + 7 : -90 + ROOF_DY) - stage.camY) * stage.S}px`
    const flicker = !stage.calm && stage.clock % 7 > 6.7 && Math.floor(stage.clock * 24) % 2 ? 0.35 : 1
    place(sign, -46, -84, 92, 15, (1 - stage.openness(1)) * flicker * ui)
    sign.style.fontSize = `${11 * stage.S}px`
    place(stamp, 18, 30, 50, 16, application.delivered() ? stage.openness(2) : 0)
    stamp.style.fontSize = `${6 * stage.S}px`

    chrome.forEach((el) => {
      el.style.opacity = String(ui)
      el.style.visibility = ui > 0 ? 'visible' : 'hidden'
    })
    skip.hidden = !intro.flying()
  }

  const draw = () => {
    // Rest on each floor, ride between them.
    const i = Math.min(LAST - 1, Math.floor(stage.current))
    let f = Math.max(0, Math.min(1, (stage.current - i - 0.15) / 0.7))
    f = f * f * (3 - 2 * f)
    const focus = FOCUS[i] + (FOCUS[i + 1] - FOCUS[i]) * f
    stage.camY = Math.round(focus - stage.H * (stage.tall ? 0.31 : 0.54))
    sky.sky()
    sky.skyline()
    sky.rain(false)
    tower()
    stage.dy = ROOF_DY
    roof.roofTop()
    stage.dy = 0
    people.lift()
    stage.dy = ROOF_DY
    sky.splashes()
    stage.dy = 0
    brackets()
    sky.rain(true)
    // A soft, rare flash of lightning.
    if (!stage.calm && stage.clock % 11 > 10.86) {
      stage.g.fillStyle = 'rgba(190,205,255,.10)'
      stage.g.fillRect(0, 0, stage.W, stage.H)
    }
    intro.draw()
    overlays(intro.ui())
  }

  // ---- scrolling and the loop ----
  const range = () => root.offsetHeight - view.offsetHeight
  const readScroll = () => {
    const max = range()
    target = max > 0 ? Math.max(0, Math.min(LAST, (-root.getBoundingClientRect().top / max) * LAST)) : 0
    if (target > 0.05) intro.land()
  }
  const goTo = (floor: number) => {
    const top = root.getBoundingClientRect().top + window.scrollY + (range() * floor) / LAST
    window.scrollTo({ top, behavior: stage.calm ? 'instant' : 'smooth' })
  }

  let raf = 0
  let last = 0
  let slow = 0
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    const elapsed = last ? (now - last) / 1000 : 0.016
    // At rest, 30 frames a second is plenty for rain and saves a slow laptop work.
    const moving = intro.flying() || Math.abs(target - stage.current) > 0.002
    if (last && !moving && elapsed < 0.03) return
    last = now
    const dt = Math.min(0.05, elapsed)
    // If this device cannot keep up with the opening, go straight to the roof.
    slow = intro.flying() && elapsed > 0.08 ? slow + 1 : 0
    if (slow > 6) intro.land()
    if (!stage.calm) stage.clock += dt
    // The opening follows real time, so a few slow frames do not stretch it.
    intro.tick(Math.min(0.1, elapsed))
    application.advance(dt)
    stage.current = stage.calm ? Math.round(target) : stage.current + (target - stage.current) * Math.min(1, dt * 9)
    draw()
  }

  // Words that are taller than the space they have are shrunk to fit it.
  const shrink = () => {
    const h = view.clientHeight
    panels.forEach((el) => {
      const room = stage.tall ? h - el.offsetTop - 54 : h - 112
      el.style.scale = String(Math.min(1, room / el.offsetHeight))
    })
  }

  const fit = () => {
    const w = view.clientWidth
    const h = view.clientHeight
    // Words sit beside the tower when both fit, and under it when they don't.
    const left = Math.round(Math.max(20, Math.min(80, w * 0.055)))
    const column = Math.round(Math.max(280, Math.min(480, w * 0.36)))
    const room = w - left - column - 70
    stage.tall = w < h || room < (h < 500 ? 200 : 340)
    const scale = stage.tall ? Math.min(w / 190, h / 400) : Math.min(room / 190, h / 200)
    stage.S = Math.max(1, Math.floor(scale * 2) / 2)
    stage.W = Math.ceil(w / stage.S)
    stage.H = Math.ceil(h / stage.S)
    canvas.width = stage.W
    canvas.height = stage.H
    canvas.style.width = `${stage.W * stage.S}px`
    canvas.style.height = `${stage.H * stage.S}px`
    // Beside the words, the tower is centred in the space that is left.
    stage.cx = Math.round(stage.tall ? stage.W / 2 : (left + column + (w - left - column - 40) / 2) / stage.S)
    view.style.setProperty('--left', `${left}px`)
    view.style.setProperty('--column', `${column}px`)
    view.classList.toggle('port', stage.tall)
    shrink()
    readScroll()
    draw()
  }

  // ---- input ----
  const listeners = new AbortController()
  const on = (el: EventTarget, type: string, run: (ev: Event) => void) =>
    el.addEventListener(type, run, { signal: listeners.signal, passive: true })

  on(canvas, 'click', (ev) => {
    const click = ev as MouseEvent
    const box = canvas.getBoundingClientRect()
    const x = (click.clientX - box.left) / (box.width / stage.W) - stage.cx
    const y = (click.clientY - box.top) / (box.height / stage.H) + stage.camY
    const hit = Object.keys(SPOTS).find((key) => {
      const { floor, box: [sx, sy, w, h] } = SPOTS[key]
      return floor === stage.level && x >= sx - 3 && x <= sx + w + 3 && y >= sy - 3 && y <= sy + h + 3
    })
    if (hit) choose(hit === pick ? '' : hit)
  })
  shots.forEach((el) => {
    if (el.dataset.shot !== 'photo') on(el, 'click', () => choose(SCREEN_SPOTS[Number(el.dataset.shot) - 1]))
  })
  all('[data-pick]').forEach((b) => on(b, 'click', () => choose(pick === b.dataset.pick ? '' : b.dataset.pick!)))
  stops.forEach((b) => on(b, 'click', () => goTo(Number(b.dataset.go))))
  on(send, 'click', () => {
    application.submit()
    draw()
  })
  on(skip, 'click', intro.land)
  on(root, 'tower:note', () => {
    noteAt = stage.clock
  })
  on($('.brand'), 'click', () => {
    if (stage.calm) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    target = stage.current = 0
    intro.replay()
  })
  ;['wheel', 'touchmove', 'keydown'].forEach((type) => on(window, type, intro.land))
  on(window, 'scroll', readScroll)
  on(window, 'resize', fit)

  fit()
  raf = requestAnimationFrame(tick)
  // Fonts arriving or a longer note change a panel's height.
  const resized = new ResizeObserver(shrink)
  panels.forEach((el) => resized.observe(el))

  return () => {
    cancelAnimationFrame(raf)
    resized.disconnect()
    listeners.abort()
  }
}

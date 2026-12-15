import { useCallback, useLayoutEffect, useRef } from 'react'
import { frame, SCENES, STAGE, TALL_TEXT_TOPS } from './timeline'

/** How quickly the picture catches up with the scrollbar (ms). Softens wheel steps. */
const EASE_MS = 90

/**
 * Plays the film from the page scroll. Styles are written straight to the
 * elements, at most once per animation frame, so React never re-renders while
 * scrolling.
 */
export function useFilm() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const film = root.current!
    const find = (name: string) => [...film.querySelectorAll<HTMLElement>(`[data-film="${name}"]`)]
    const [view] = find('view')
    const [stage] = find('stage')
    const [subject] = find('subject')
    const [xray] = find('xray')
    const [atelier] = find('atelier')
    const [oven] = find('oven')
    const [bar] = find('bar')
    const layers = find('layer')
    const scenes = find('scene')

    let tall = false
    let target = 0
    let current = 0
    let request = 0
    let last = 0

    const readScroll = () => {
      const distance = film.offsetHeight - innerHeight
      target = Math.max(0, Math.min(1, -film.getBoundingClientRect().top / Math.max(1, distance)))
    }

    const paint = () => {
      const f = frame(current, tall)
      film.style.backgroundColor = f.background
      subject.style.transform = f.subject
      subject.style.opacity = String(f.subjectOpacity)
      subject.style.visibility = f.subjectOpacity > 0 ? 'visible' : 'hidden'
      layers.forEach((layer, k) => {
        layer.style.transform = f.layers[k]
        // The top layer is the screenshot itself, so it always shows.
        if (k < layers.length - 1) layer.style.visibility = f.exploded ? '' : 'hidden'
      })
      xray.style.clipPath = `inset(0 0 0 ${f.lens}%)`
      xray.style.opacity = String(f.xray)
      atelier.style.opacity = String(f.atelier)
      oven.style.opacity = String(f.oven)
      // A scene can have more than one element (the contact text and the photo).
      for (const element of scenes) {
        const index = Number(element.dataset.scene)
        const { opacity, shift } = f.scenes[index]
        element.style.opacity = String(opacity)
        element.style.transform = `translateY(${shift}px)`
        element.style.visibility = opacity > 0 ? 'visible' : 'hidden'
        element.style.top = tall && !element.dataset.fixed ? `${TALL_TEXT_TOPS[index]}px` : ''
      }
      bar.style.transform = `scaleX(${current})`
    }

    const tick = (now: number) => {
      const elapsed = last ? Math.min(64, now - last) : 16
      last = now
      current += (target - current) * (1 - Math.exp(-elapsed / EASE_MS))
      if (Math.abs(target - current) < 0.0004) current = target
      paint()
      if (current === target) {
        request = 0
        last = 0
      } else {
        request = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      readScroll()
      request ||= requestAnimationFrame(tick)
    }

    const layout = () => {
      const width = view.clientWidth
      const height = view.clientHeight
      tall = width < height
      const size = tall ? STAGE.tall : STAGE.wide
      const scale = Math.min(width / size.width, height / size.height)
      film.classList.toggle('is-tall', tall)
      stage.style.width = `${size.width}px`
      stage.style.height = `${size.height}px`
      stage.style.transform = `translate(-50%, -50%) scale(${scale})`
      // Lines the header and progress bar up with the text on the stage.
      const edge = tall ? 20 : (width - size.width * scale) / 2 + 80 * scale
      film.style.setProperty('--edge', `${edge}px`)
      readScroll()
      current = target
      paint()
    }

    const observer = new ResizeObserver(layout)
    observer.observe(view)
    addEventListener('scroll', onScroll, { passive: true })
    layout()

    return () => {
      observer.disconnect()
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(request)
      request = 0
    }
  }, [])

  const jumpTo = useCallback((scene: number) => {
    const film = root.current!
    const distance = film.offsetHeight - innerHeight
    scrollTo({ top: film.offsetTop + (distance * scene) / (SCENES - 1), behavior: 'smooth' })
  }, [])

  return { root, jumpTo }
}

import { useEffect, useState } from 'react'

export type View = 'tower' | 'still'

const STORAGE_KEY = 'view'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
// A phone on its side is too short for the tower's text to stay readable.
const SHORT_LANDSCAPE = '(orientation: landscape) and (max-height: 500px)'

type DeviceHints = Navigator & {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

function isWeakDevice() {
  const device = navigator as DeviceHints
  return (
    (device.deviceMemory ?? 8) <= 2 ||
    (device.hardwareConcurrency || 8) <= 2 ||
    device.connection?.saveData === true
  )
}

function automaticView(): View {
  const still =
    matchMedia(REDUCED_MOTION).matches || matchMedia(SHORT_LANDSCAPE).matches || isWeakDevice()
  return still ? 'still' : 'tower'
}

/** The visitor's own choice: `?view=` in the address, or the last button they pressed. */
function chosenView(): View | null {
  const value = new URLSearchParams(location.search).get('view') ?? readStorage()
  return value === 'tower' || value === 'still' ? value : null
}

// Storage can be blocked (private modes, strict settings); the site must still load.
function readStorage() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function useView() {
  const [view, setView] = useState<View>(() => chosenView() ?? automaticView())

  useEffect(() => {
    const queries = [matchMedia(REDUCED_MOTION), matchMedia(SHORT_LANDSCAPE)]
    const update = () => setView(chosenView() ?? automaticView())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  const choose = (next: View) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice then lasts for this visit only.
    }
    const url = new URL(location.href)
    url.searchParams.delete('view')
    url.hash = ''
    history.replaceState(null, '', url)
    scrollTo({ top: 0, behavior: 'instant' })
    setView(next)
  }

  return [view, choose] as const
}

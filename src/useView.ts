import { useState } from 'react'

export type View = 'tower' | 'still'

const STORAGE_KEY = 'view'

/**
 * The tower is the site on every screen and device; it stays still for visitors
 * who asked for less motion. The simple view is only ever the visitor's choice,
 * made with `?view=still` or the button, and it lasts for that tab.
 */
function chosenView(): View {
  const value = new URLSearchParams(location.search).get('view') ?? readStorage()
  return value === 'still' ? 'still' : 'tower'
}

// Storage can be blocked (private modes, strict settings); the site must still load.
function readStorage() {
  try {
    return sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function useView() {
  const [view, setView] = useState<View>(chosenView)

  const choose = (next: View) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice then lasts until the page is reloaded.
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

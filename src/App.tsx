import { Film } from './film/Film'
import { Still } from './still/Still'
import { useView } from './useView'

export function App() {
  const [view, setView] = useView()
  return view === 'film' ? (
    <Film onSimpleView={() => setView('still')} />
  ) : (
    <Still onFullEffects={() => setView('film')} />
  )
}

import { Still } from './still/Still'
import { Tower } from './tower/Tower'
import { useView } from './useView'

export function App() {
  const [view, setView] = useView()
  return view === 'tower' ? (
    <Tower onSimpleView={() => setView('still')} />
  ) : (
    <Still onFullEffects={() => setView('tower')} />
  )
}

import { useEffect, useRef } from 'react'
import { ContactList } from '../ContactList'
import { photo, projects } from '../content'
import { SPOTS } from './layout'
import { startTower } from './startTower'
import './tower.css'

const FLOORS = [
  ['R', 'Roof'],
  ['3', projects.porchlight.name],
  ['2', projects.atelier.name],
  ['1', projects.oven.name],
  ['G', 'Contact'],
]

function Chips({ floor }: { floor: number }) {
  return (
    <>
      <div className="chips">
        {Object.entries(SPOTS)
          .filter(([, spot]) => spot.floor === floor)
          .map(([key, spot]) => (
            <button key={key} className="chip" data-pick={key} aria-pressed="false">
              {spot.label}
            </button>
          ))}
      </div>
      <p className="info" data-info={floor} aria-live="polite" />
    </>
  )
}

function Links({ liveUrl, codeUrl }: { liveUrl: string | null; codeUrl: string }) {
  return (
    <>
      {liveUrl ? <a className="go" href={liveUrl}>Live demo</a> : <span className="go alt">Link coming</span>}
      <a className="go alt" href={codeUrl}>Code</a>
    </>
  )
}

/** The home page: a tower in the rain, one floor for each project. */
export function Tower({ onSimpleView }: { onSimpleView: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => startTower(root.current!), [])

  return (
    <main className="tower" ref={root}>
      <div className="view">
        <canvas role="img" aria-label="A tower in the rain. On the roof, Farhan codes under an umbrella." />
        <img className="shot" data-shot="photo" src={photo} alt="Farhan's photo on the table" />
        <img className="shot" data-shot="1" src={projects.porchlight.image} alt={projects.porchlight.name} />
        <img className="shot" data-shot="2" src={projects.atelier.image} alt={projects.atelier.name} />
        <img className="shot" data-shot="3" src={projects.oven.image} alt={projects.oven.name} />
        <div className="neon" aria-hidden="true">Farhan.dev</div>
        <div className="stamp" aria-hidden="true">RECEIVED</div>
        <div className="say" />
        <div className="shade" />

        <section className="panel" data-p="0">
          <div className="kicker gold">Farhan · React developer</div>
          <h1>
            Rain outside.<br />
            <span className="gold">No leaks inside.</span>
          </h1>
          <p>I build websites and web apps that stay watertight, whatever the weather.</p>
          <p className="kicker hint">Scroll down ↓</p>
        </section>

        <section className="panel" data-p="1">
          <div className="kicker gold">01 / {projects.porchlight.name}</div>
          <h2>The leasing office.</h2>
          <p className="lede">A rental application, start to finish. Tap something in the room.</p>
          <Chips floor={1} />
          <div className="actions">
            <button className="go send" data-send>Send an application</button>
            <Links {...projects.porchlight} />
          </div>
        </section>

        <section className="panel" data-p="2">
          <div className="kicker clay">02 / {projects.atelier.name}</div>
          <h2>The plaster studio.</h2>
          <p className="lede">A studio site that moves.</p>
          <Chips floor={2} />
          <div className="actions">
            <Links {...projects.atelier} />
          </div>
        </section>

        <section className="panel" data-p="3">
          <div className="kicker coral">03 / {projects.oven.name}</div>
          <h2>The bakery.</h2>
          <p className="lede">A page built to sell.</p>
          <Chips floor={3} />
          <div className="actions">
            <Links {...projects.oven} />
          </div>
        </section>

        <section className="panel" data-p="4">
          <div className="kicker gold">Ground floor</div>
          <h2>Come in out of the rain.</h2>
          <div className="me">
            <img src={photo} alt="Farhan" />
            <p>Tell me what you need. A few lines is enough to start.</p>
          </div>
          <ContactList />
        </section>

        <button className="brand" title="Play the opening again" data-chrome>
          Farhan<span className="gold">.dev</span>
        </button>
        <button className="simple quiet" onClick={onSimpleView} data-chrome>
          Simple view
        </button>
        <nav className="lift" aria-label="Floors" data-chrome>
          {FLOORS.map(([label, title], i) => (
            <button key={label} data-go={i} title={title}>
              {label}
            </button>
          ))}
        </nav>
        <button className="skip" hidden>Skip ›</button>
      </div>
    </main>
  )
}

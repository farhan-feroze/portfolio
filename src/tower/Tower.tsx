import { useEffect, useRef, useState } from 'react'
import { builds, photo, projects } from '../content'
import { LeadForm } from '../LeadForm'
import { Socials } from '../Socials'
import { SPOTS } from './layout'
import { startTower } from './startTower'
import './tower.css'

const FLOORS = [
  ['R', 'Roof'],
  ['4', projects.mi.name],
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

function Links({ liveUrl }: { liveUrl: string | null }) {
  return liveUrl ? (
    <a className="go" href={liveUrl} target="_blank" rel="noreferrer">Live demo</a>
  ) : (
    <span className="go alt">Link coming</span>
  )
}

/** The home page: a tower in the rain, one floor for each project. */
export function Tower({ onSimpleView }: { onSimpleView: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const desk = useRef<HTMLDialogElement>(null)
  const sent = useRef(false)
  // A new round gives a blank form after a note has gone.
  const [round, setRound] = useState(0)
  const closed = () => {
    if (!sent.current) return
    sent.current = false
    setRound((n) => n + 1)
  }
  useEffect(() => startTower(root.current!), [])

  return (
    <main className="tower" ref={root}>
      <div className="view">
        <canvas role="img" aria-label="A tower in the rain. On the roof, Farhan codes under an umbrella." />
        <img className="shot" data-shot="photo" src={photo} alt="Farhan's photo on the table" />
        <img className="shot" data-shot="1" src={projects.mi.image} alt={projects.mi.name} />
        <img className="shot" data-shot="2" src={projects.porchlight.image} alt={projects.porchlight.name} />
        <img className="shot" data-shot="3" src={projects.atelier.image} alt={projects.atelier.name} />
        <img className="shot" data-shot="4" src={projects.oven.image} alt={projects.oven.name} />
        <div className="neon" aria-hidden="true">Farhan.dev</div>
        <div className="stamp" aria-hidden="true">RECEIVED</div>
        <div className="say" />
        <div className="metag" aria-hidden="true">
          <svg viewBox="0 0 10 7" shapeRendering="crispEdges">
            <path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h10v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z" />
          </svg>
          <span>Me!</span>
        </div>
        <div className="shade" />

        <section className="panel" data-p="0">
          <div className="kicker gold">Farhan · Software engineer</div>
          <h1>
            Rain outside.<br />
            <span className="gold">No leaks inside.</span>
          </h1>
          <p>I design and build software that stays watertight, from the first screen to the database.</p>
          <ul className="builds">
            {builds.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="kicker hint">Scroll down ↓</p>
        </section>

        <section className="panel" data-p="1">
          <div className="kicker sage">01 / {projects.mi.name}</div>
          <h2>The chemical store.</h2>
          <p className="lede">A supplier’s site built around the periodic table. Tap something in the room.</p>
          <Chips floor={1} />
          <div className="actions">
            <Links {...projects.mi} />
          </div>
        </section>

        <section className="panel" data-p="2">
          <div className="kicker gold">02 / {projects.porchlight.name}</div>
          <h2>The leasing office.</h2>
          <p className="lede">A rental application, start to finish. Tap something in the room.</p>
          <Chips floor={2} />
          <div className="actions">
            <button className="go send" data-send>Send an application</button>
            <Links {...projects.porchlight} />
          </div>
        </section>

        <section className="panel" data-p="3">
          <div className="kicker clay">03 / {projects.atelier.name}</div>
          <h2>The plaster studio.</h2>
          <p className="lede">A studio site that moves.</p>
          <Chips floor={3} />
          <div className="actions">
            <Links {...projects.atelier} />
          </div>
        </section>

        <section className="panel" data-p="4">
          <div className="kicker coral">04 / {projects.oven.name}</div>
          <h2>The bakery.</h2>
          <p className="lede">A page built to sell.</p>
          <Chips floor={4} />
          <div className="actions">
            <Links {...projects.oven} />
          </div>
        </section>

        <section className="panel" data-p="5">
          <div className="kicker gold">Ground floor</div>
          <h2>Come in out of the rain.</h2>
          <p>Bring me the problem. A few lines is enough to start.</p>
          <div className="hello">
            <button className="go hello-button" onClick={() => desk.current!.showModal()}>
              Contact me, I don't bite <span aria-hidden="true">😈</span>
            </button>
            <svg className="hello-arrow" viewBox="0 0 10 7" shapeRendering="crispEdges" aria-hidden="true">
              <path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h10v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z" />
            </svg>
          </div>
          <Socials />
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

        <dialog className="desk" ref={desk} aria-label="Leave a note" onClose={closed}>
          <button className="desk-close" aria-label="Close" onClick={() => desk.current!.close()}>×</button>
          <LeadForm
            key={round}
            header={
              <>
                <div className="kicker gold">Front desk</div>
                <h2>Leave a note.</h2>
                <p className="desk-intro">It comes straight to my inbox.</p>
              </>
            }
            sentTitle="Your note is upstairs."
            onSent={() => {
              sent.current = true
              // The tower lights a window and sends an envelope up to it.
              root.current!.dispatchEvent(new Event('tower:note'))
            }}
            done={<button className="lead-send" onClick={() => desk.current!.close()}>Back to the lobby</button>}
          />
          <Socials />
        </dialog>
      </div>
    </main>
  )
}

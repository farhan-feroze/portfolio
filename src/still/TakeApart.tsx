import { useState } from 'react'
import { projects } from '../content'
import { ProjectLinks } from '../ProjectLinks'

const LAYERS = [
  { key: 'interface', title: 'Interface', text: 'What your customer sees and taps. React and TypeScript.' },
  { key: 'api', title: 'API', text: 'The rules: who can do what, and what happens next.' },
  { key: 'data', title: 'Database', text: 'Records kept safely, with a history of changes.' },
  { key: 'payments', title: 'Payments', text: 'Nothing counts as paid until Stripe confirms it.' },
]

const TABLES = ['applicants', 'applications', 'documents', 'payments', 'flags', 'audit_events']

export function TakeApart() {
  const [amount, setAmount] = useState(85)
  const e = amount / 100
  const depth = (k: number) => ({ transform: `translateZ(${Math.round(k * 190 * e)}px)` })

  return (
    <section className="band band-work" id="work">
      <div className="wrap">
        <div className="work-head">
          <div>
            <div className="kicker">Floor 3 / {projects.porchlight.name}</div>
            <h2>Take it apart.</h2>
            <p>A rental application portal: apply, upload documents, pay the fee, get reviewed by a person.</p>
          </div>
          <ProjectLinks {...projects.porchlight} />
        </div>

        <div className="work-body">
          <div className="explode">
            <div className="explode-stage">
              <div
                className="explode-scene"
                style={{ transform: `translateY(${Math.round(230 * e)}px) rotateX(${56 * e}deg) rotateZ(${-38 * e}deg)` }}
              >
                <div className="slab slab-payments" style={depth(0)}>
                  <div className="slab-title">payments · Stripe test mode</div>
                  <div className="price">$45</div>
                  <div>checkout.session.completed</div>
                  <div className="dim">signed webhook, then submit</div>
                </div>
                <div className="slab slab-data" style={depth(1)}>
                  <div className="slab-title">PostgreSQL</div>
                  <ul className="tables">
                    {TABLES.map((table) => (
                      <li key={table}>{table}</li>
                    ))}
                  </ul>
                  <div className="slab-name">Database</div>
                </div>
                <div className="slab slab-api" style={depth(2)}>
                  <div className="slab-title">FastAPI, Python</div>
                  <ul className="steps">
                    <li>→ save the application</li>
                    <li>→ store documents privately</li>
                    <li>→ check them against the form</li>
                    <li>→ send to staff for review</li>
                  </ul>
                  <div className="slab-name">API</div>
                </div>
                <img className="slab slab-interface" style={depth(3)} src={projects.porchlight.image} alt="Interface layer" />
              </div>
            </div>
            <label className="slider">
              Drag to take it apart
              <input type="range" min="0" max="100" value={amount} onChange={(ev) => setAmount(Number(ev.target.value))} />
            </label>
          </div>

          <div className="legend">
            {LAYERS.map((layer) => (
              <div key={layer.key} className={`legend-${layer.key}`}>
                <h3>{layer.title}</h3>
                <p>{layer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

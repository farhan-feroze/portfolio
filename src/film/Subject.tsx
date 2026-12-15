import { projects } from '../content'

const TABLES = ['applicants', 'applications', 'documents', 'payments', 'flags', 'audit_events']

/** The one thing that stays on screen: Porchlight, its layers, then the other projects. */
export function Subject() {
  return (
    <div className="space" aria-hidden="true">
      <div className="subject" data-film="subject">
        <div className="layer layer-payments" data-film="layer">
          <div className="layer-title">payments · Stripe test mode</div>
          <div className="price">$45</div>
          <div>checkout.session.completed</div>
        </div>

        <div className="layer layer-data" data-film="layer">
          <div className="layer-title">PostgreSQL</div>
          <ul className="tables">
            {TABLES.map((table) => (
              <li key={table}>{table}</li>
            ))}
          </ul>
          <div className="layer-name">Database</div>
        </div>

        <div className="layer layer-api" data-film="layer">
          <div className="layer-title">API · FastAPI, Python</div>
          <ul className="steps">
            <li>→ save the application</li>
            <li>→ check the documents</li>
            <li>→ send to staff for review</li>
          </ul>
          <div className="layer-name">API</div>
        </div>

        <div className="layer layer-interface" data-film="layer">
          <img className="shot" src={projects.porchlight.image} alt="" />
          <div className="xray" data-film="xray">
            <div className="x x-header">header</div>
            <div className="x x-headline">headline</div>
            <div className="x x-start">start → apply form</div>
            <div className="x x-photo">photo</div>
            <div className="x x-status">
              status card
              <br />
              document check
            </div>
          </div>
          <img className="shot" data-film="atelier" src={projects.atelier.image} alt="" />
          <img className="shot" data-film="oven" src={projects.oven.image} alt="" />
        </div>
      </div>
    </div>
  )
}

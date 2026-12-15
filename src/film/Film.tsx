import { ContactList } from '../ContactList'
import { photo, projects } from '../content'
import { ProjectLinks } from '../ProjectLinks'
import { Subject } from './Subject'
import { useFilm } from './useFilm'
import './film.css'

export function Film({ onSimpleView }: { onSimpleView: () => void }) {
  const { root, jumpTo } = useFilm()

  return (
    <main className="film" ref={root}>
      <div className="view" data-film="view">
        <header className="film-header">
          <div className="brand">
            Farhan<span> / React developer</span>
          </div>
          <nav>
            <button className="work" onClick={() => jumpTo(1)}>Work</button>
            <button className="pill" onClick={() => jumpTo(6)}>Contact</button>
          </nav>
        </header>

        <div className="stage" data-film="stage">
          <Subject />

          <section className="scene s-hero" data-film="scene" data-scene="0">
            <h1>
              Good on the surface.
              <br />
              <em>Solid underneath.</em>
            </h1>
            <p>I build websites and web apps that look sharp and keep working.</p>
            <p className="hint">Scroll ↓</p>
          </section>

          <section className="scene s-porchlight" data-film="scene" data-scene="1">
            <div className="kicker">01 / {projects.porchlight.name}</div>
            <h2>A rental application, start to finish.</h2>
            <p>Apply, upload documents, pay the fee, get reviewed by a person.</p>
            <ProjectLinks {...projects.porchlight} />
          </section>

          <section className="scene s-apart" data-film="scene" data-scene="2">
            <h2>Take it apart.</h2>
            <dl>
              <div><dt className="c-interface">Interface</dt><dd>What your customer sees and taps</dd></div>
              <div><dt className="c-api">API</dt><dd>The rules: who can do what, and when</dd></div>
              <div><dt className="c-data">Database</dt><dd>Records kept safely, with a history</dd></div>
              <div><dt className="c-payments">Payments</dt><dd>Paid only when Stripe confirms it</dd></div>
            </dl>
          </section>

          <section className="scene s-xray" data-film="scene" data-scene="3">
            <h2>X-ray it.</h2>
            <p>Every part of the screen has a job. Keep scrolling to see underneath.</p>
          </section>

          <section className="scene s-atelier" data-film="scene" data-scene="4">
            <div className="kicker">02 / {projects.atelier.name}</div>
            <h2>A studio site that moves.</h2>
            <p>Scroll fades and an entrance in React, keyboard friendly, calm when motion is turned off.</p>
            <ProjectLinks {...projects.atelier} />
          </section>

          <section className="scene s-oven" data-film="scene" data-scene="5">
            <div className="kicker">03 / {projects.oven.name}</div>
            <h2>A page built to sell.</h2>
            <p>The problem first, then the offer, price, guarantee and questions.</p>
            <ProjectLinks {...projects.oven} />
          </section>

          <section className="scene s-contact" data-film="scene" data-scene="6">
            <h2>Let's build yours.</h2>
            <p>Tell me what you need. A few lines is enough to start.</p>
            <ContactList />
          </section>

          <div className="scene s-photo" data-film="scene" data-scene="6" data-fixed="true">
            <img src={photo} alt="Farhan" width="480" height="600" />
          </div>
        </div>

        <footer className="film-footer">
          <button className="quiet" onClick={onSimpleView}>Simple view</button>
          <div className="progress">
            <div data-film="bar" />
          </div>
        </footer>
      </div>
    </main>
  )
}

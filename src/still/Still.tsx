import { useState } from 'react'
import { photo, projects } from '../content'
import { LeadForm } from '../LeadForm'
import { ProjectLinks } from '../ProjectLinks'
import { Socials } from '../Socials'
import { TakeApart } from './TakeApart'
import { XRay } from './XRay'
import './still.css'

/** The whole story as an ordinary page: nothing moves unless the visitor moves it. */
export function Still({ onFullEffects }: { onFullEffects: () => void }) {
  return (
    <main className="still">
      <header className="wrap still-header">
        <div className="brand">
          Farhan<span> / Software engineer</span>
        </div>
        <nav>
          <a href="#work">Work</a>
          <a className="button button-outline" href="#contact">Contact</a>
        </nav>
      </header>

      <section className="wrap hero">
        <div>
          <h1>
            Good on the surface.
            <br />
            <em>Solid underneath.</em>
          </h1>
          <p>I design and build software that looks sharp and keeps working: websites, web apps, SaaS products, iOS and Android apps, and more.</p>
          <div className="links">
            <a className="button" href="#work">See how it's built</a>
            <a className="button button-outline" href="#contact">Start a project</a>
          </div>
        </div>
        <div className="hero-shot">
          <img src={projects.porchlight.image} alt="Porchlight Apply home page" width="1280" height="800" />
        </div>
      </section>

      <TakeApart />
      <XRay />

      <section className="band band-atelier">
        <div className="wrap split">
          <img className="split-shot" src={projects.atelier.image} alt="Atelier Calce home page" width="1280" height="800" loading="lazy" />
          <div>
            <div className="kicker">02 / {projects.atelier.name}</div>
            <h2>A studio site that moves.</h2>
            <ul className="facts">
              <li><b>Motion</b>: scroll fades and an entrance, calm if motion is turned off</li>
              <li><b>Structure</b>: React and TypeScript, keyboard friendly</li>
              <li><b>Images</b>: resized and compressed to load fast</li>
            </ul>
            <ProjectLinks {...projects.atelier} />
          </div>
        </div>
      </section>

      <section className="band band-oven">
        <div className="wrap split split-reverse">
          <img className="split-shot" src={projects.oven.image} alt="Oven to Orders sales page" width="1280" height="800" loading="lazy" />
          <div>
            <div className="kicker">03 / {projects.oven.name}</div>
            <h2>A page built to sell.</h2>
            <ul className="facts">
              <li><b>Hook</b>: names the problem in the first screen</li>
              <li><b>Argument</b>: offer, price, guarantee and questions, in order</li>
              <li><b>Build</b>: hand-written page with its own animation</li>
            </ul>
            <ProjectLinks {...projects.oven} />
          </div>
        </div>
      </section>

      <section className="band band-contact" id="contact">
        <div className="wrap contact">
          <div>
            <h2>Let's build yours.</h2>
            <p>Bring me the problem. A few lines is enough to start.</p>
            <LeadForm sentTitle="Got your note." />
            <Socials />
            <FullEffectsButton onClick={onFullEffects} />
          </div>
          <img src={photo} alt="Farhan" width="720" height="936" loading="lazy" />
        </div>
      </section>
    </main>
  )
}

/** Hidden from visitors who asked their system for less motion. */
function FullEffectsButton({ onClick }: { onClick: () => void }) {
  const [calm] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  return calm ? null : (
    <button className="quiet" onClick={onClick}>View with full effects</button>
  )
}

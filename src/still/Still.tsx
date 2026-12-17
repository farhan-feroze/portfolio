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
          Farhan<span>.dev</span>
        </div>
        <nav>
          <button className="button button-outline" onClick={onFullEffects}>Back to the tower</button>
          <a href="#work">Work</a>
          <a className="button button-outline" href="#contact">Contact</a>
        </nav>
      </header>

      <div className="rain">
      <section className="wrap hero">
        <div>
          <div className="kicker hero-kicker">Farhan · Software engineer</div>
          <h1>
            Rain outside.
            <br />
            <em>No leaks inside.</em>
          </h1>
          <p>I design and build software that looks sharp and keeps working: websites, web apps, SaaS products, iOS and Android apps, and more.</p>
          <div className="links">
            <a className="button" href="#work">See how it's built</a>
            <a className="button button-outline" href="#contact">Start a project</a>
          </div>
        </div>
        <div className="hero-shot">
          <div className="sign" aria-hidden="true">Farhan.dev</div>
          <img src={projects.porchlight.image} alt="Porchlight Apply home page" width="1280" height="800" />
        </div>
      </section>
      </div>

      <section className="band band-mi">
        <div className="wrap split">
          <img className="split-shot" src={projects.mi.image} alt="M.I Enterprises home page" width="1280" height="800" loading="lazy" />
          <div>
            <div className="kicker">Floor 4 / {projects.mi.name}</div>
            <h2>The chemical store.</h2>
            <ul className="facts">
              <li><b>Interface</b>: what a buyer sees first</li>
              <li><b>Periodic table</b>: tap a tile and the site shows that product’s name, formula and kind</li>
              <li><b>Quote form</b>: a request goes out by email, or by WhatsApp</li>
              <li><b>Products</b>: pharma, cosmetic and industrial chemicals, solvents and lubricants</li>
            </ul>
            <ProjectLinks {...projects.mi} />
          </div>
        </div>
      </section>

      <TakeApart />
      <XRay />

      <section className="band band-atelier">
        <div className="wrap split">
          <img className="split-shot" src={projects.atelier.image} alt="Atelier Calce home page" width="1280" height="800" loading="lazy" />
          <div>
            <div className="kicker">Floor 2 / {projects.atelier.name}</div>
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
            <div className="kicker">Floor 1 / {projects.oven.name}</div>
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
            <div className="kicker hero-kicker">Ground floor</div>
            <h2>Come in out of the rain.</h2>
            <p>Bring me the problem. A few lines is enough to start.</p>
            <LeadForm sentTitle="Got your note." />
            <Socials />
            <button className="quiet" onClick={onFullEffects}>Back to the tower</button>
          </div>
          <img src={photo} alt="Farhan" width="720" height="936" loading="lazy" />
        </div>
      </section>
    </main>
  )
}

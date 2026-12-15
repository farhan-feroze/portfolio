import { useState } from 'react'
import { projects } from '../content'

export function XRay() {
  const [lens, setLens] = useState(30)

  return (
    <section className="band band-xray">
      <div className="wrap">
        <h2>X-ray it.</h2>
        <p>Drag the lens to see what each part of the page is doing.</p>
        <div className="lens-frame">
          <img src={projects.porchlight.image} alt="Porchlight Apply home page" loading="lazy" />
          <div className="lens-under" style={{ clipPath: `inset(0 0 0 ${lens}%)` }} aria-hidden="true">
            <div className="x x-header">header</div>
            <div className="x x-headline">headline<br /><span className="dim">readable on any screen</span></div>
            <div className="x x-start">start → apply form</div>
            <div className="x x-photo">photo</div>
            <div className="x x-status">status card<br /><span className="dim">document check</span></div>
          </div>
          <div className="lens-edge" style={{ left: `${lens}%` }} />
        </div>
        <label className="slider slider-wide">
          X-ray lens
          <input type="range" min="0" max="100" value={lens} onChange={(ev) => setLens(Number(ev.target.value))} />
        </label>
      </div>
    </section>
  )
}

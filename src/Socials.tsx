import { socials } from './content'
import './lead.css'

export function Socials() {
  return (
    <div className="socials">
      <span>Or find me on</span>
      {socials.map(({ label, url }, i) =>
        url ? (
          <a key={i} href={url}>{label}</a>
        ) : (
          <a key={i} className="later">{label}</a>
        ),
      )}
    </div>
  )
}

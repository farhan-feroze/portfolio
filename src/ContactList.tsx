import { contact } from './content'

export function ContactList() {
  return (
    <ul className="contact-list">
      <li>
        email ·{' '}
        {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : '[YOUR EMAIL]'}
      </li>
      <li>
        whatsapp or booking ·{' '}
        {contact.chatUrl ? (
          <a href={contact.chatUrl}>{contact.chatUrl.replace(/^https?:\/\//, '')}</a>
        ) : (
          '[YOUR LINK]'
        )}
      </li>
      <li>
        <a href={contact.github}>{contact.github.replace('https://', '')}</a>
      </li>
    </ul>
  )
}

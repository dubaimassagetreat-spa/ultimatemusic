import { CONTACT } from '../site.js'
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, YoutubeIcon } from './Icons.jsx'

export default function ContactCard() {
  return (
    <div className="contact-card">
      <h3>{CONTACT.name}</h3>
      <ul className="contact-list">
        <li><PhoneIcon /><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
        <li><WhatsAppIcon /><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
        <li><MailIcon /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
        <li><PinIcon /><span>{CONTACT.address}</span></li>
      </ul>
      <Socials />
    </div>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon /> Instagram</a>
      <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer"><YoutubeIcon /> Youtube</a>
    </div>
  )
}

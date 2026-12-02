import { Link } from 'react-router-dom'
import { CONTACT, LEGAL, NAV } from '../site.js'
import { InstagramIcon, WhatsAppIcon, YoutubeIcon } from './Icons.jsx'

export default function Footer() {
  const services = NAV.find((n) => n.to === '/services/').children
  const about = NAV.find((n) => n.to === '/about/').children
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <img src="/uploads/2025/11/ultimate_logo_white.png" alt="Ultimate Music Service" width="160" height="61" loading="lazy" />
          </Link>
          <div className="socials">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="Youtube"><YoutubeIcon /></a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
          </div>
        </div>
        <div>
          <h4><Link to="/services/">Our services</Link></h4>
          <ul>{services.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4><Link to="/about/">About us</Link></h4>
          <ul>
            <li><Link to="/equipment/">Equipment</Link></li>
            <li><Link to="/team/">Team</Link></li>
            {about.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4><Link to="/contact/">Contacts</Link></h4>
          <ul>
            <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li>{CONTACT.address}</li>
            <li><Link to="/locations/">Locations</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026. Ultimate music service. All rights are reserved.</p>
        <ul>{LEGAL.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
      </div>
    </footer>
  )
}

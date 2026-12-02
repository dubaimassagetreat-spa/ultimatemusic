import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, CONTACT } from '../site.js'
import { ChevronIcon, InstagramIcon, PhoneIcon, WhatsAppIcon, YoutubeIcon } from './Icons.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-bar">
        <Link to="/" className="logo" aria-label="Ultimate Music Service — home">
          <img src="/uploads/2025/11/ultimate_music_dubai_logo_black.png" alt="Ultimate Music Service" width="142" height="54" />
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.to} className={item.children ? 'has-sub' : undefined}>
                <NavLink to={item.to} end={item.to === '/'}>
                  {item.label}
                  {item.children && <ChevronIcon className="chev" />}
                </NavLink>
                {item.children && (
                  <ul className="sub-menu">
                    {item.children.map((c) => (
                      <li key={c.to}><NavLink to={c.to}>{c.label}</NavLink></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-icons">
          <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="Youtube"><YoutubeIcon /></a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
          <a href={CONTACT.phoneHref} aria-label="Phone"><PhoneIcon /></a>
          <button className="burger" aria-label={open ? 'Close' : 'Menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div className="mobile-menu" hidden={!open}>
        <ul>
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'}>{item.label}</NavLink>
              {item.children && (
                <ul>
                  {item.children.map((c) => (
                    <li key={c.to}><NavLink to={c.to}>{c.label}</NavLink></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mobile-contacts">
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </div>
    </header>
  )
}

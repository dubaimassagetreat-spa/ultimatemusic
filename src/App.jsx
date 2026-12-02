import { useEffect } from 'react'
import { Route, Routes, useLocation, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Page from './pages/Page.jsx'
import { WhatsAppIcon } from './components/Icons.jsx'
import { CONTACT } from './site.js'
import data from './content/pages.json'

export const pages = data.pages

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function NotFound() {
  return (
    <section className="hero">
      <Helmet><title>Page not found | Ultimate Music</title><meta name="robots" content="noindex" /></Helmet>
      <div className="container hero-text">
        <h1>Page not found</h1>
        <p><Link className="btn" to="/">Home</Link></p>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          {pages.map((p) => (
            <Route key={p.path} path={p.path} element={<Page page={p} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a className="wa-float" href={CONTACT.whatsappProject} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon width="28" height="28" />
      </a>
    </>
  )
}

export const SITE_URL = 'https://ultimatemusic.ae'

export const CONTACT = {
  name: 'Ultimate Music Service',
  phoneDisplay: '+971 50 368 75 81',
  phoneHref: 'tel:+971503687581',
  whatsapp: 'https://wa.me/971503687581',
  whatsappProject: 'https://wa.me/971503687581?text=Hi%20I%20would%20like%20to%20discuss%20our%20project',
  email: 'team@ultimatemusic.ae',
  address: 'Dubai, United Arab Emirates',
  instagram: 'https://www.instagram.com/ultimate_music_service',
  youtube: 'https://www.youtube.com/@ultimatemusic-k7j',
}

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Our services',
    to: '/services/',
    children: [
      { label: 'AV Production', to: '/services/av-production/' },
      { label: 'AV rental dry hire', to: '/services/av-rental-dry-hire/' },
      { label: 'Event management', to: '/services/event-management/' },
      { label: 'AV consulting installations', to: '/services/av-consulting-installations/' },
    ],
  },
  { label: 'Equipment', to: '/equipment/' },
  { label: 'Team', to: '/team/' },
  {
    label: 'About us',
    to: '/about/',
    children: [
      { label: 'Events', to: '/events/' },
      { label: 'Clients', to: '/clients/' },
      { label: 'Partnerships', to: '/partnerships/' },
      { label: 'Health safety', to: '/health-safety/' },
    ],
  },
  {
    label: 'Contacts',
    to: '/contact/',
    children: [{ label: 'Locations', to: '/locations/' }],
  },
]

export const LEGAL = [
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Terms of Use', to: '/terms-of-use/' },
  { label: 'Cookie Policy', to: '/cookie-policy/' },
]

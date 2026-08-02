// Central place to edit global brand + contact info.
export const site = {
  name: 'LUVORA',
  tagline: 'Where Vision Becomes Digital Experience.',
  email: 'hello@luvora.co', // TODO: replace with official LUVORA email
  instagram: 'https://instagram.com/luvora', // TODO: replace with official IG
  tiktok: 'https://tiktok.com/@luvora', // TODO: replace with official TikTok
  logo: null, // TODO: pass a logo path/URL here, e.g. '/logo-luvora.svg'
}

export function gmailComposeUrl({ to, subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: to || site.email,
    su: subject,
    body,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

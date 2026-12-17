import { StrictMode, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

type SectionId = 'story' | 'companies' | 'approach' | 'impact' | 'contact'
type Company = { name: string; number: string; eyebrow: string; headline: string; description: string; image: string; imageAlt: string; accent: 'blue' | 'coral'; href?: string; linkLabel: string }

const sections: Array<{ id: SectionId; label: string }> = [
  { id: 'story', label: 'Our story' }, { id: 'companies', label: 'Companies' }, { id: 'approach', label: 'Our approach' }, { id: 'contact', label: 'Contact' },
]

const companies: Company[] = [
  { name: 'Iconic Water', number: '01', eyebrow: 'Water production · distribution · consulting', headline: 'Pure refreshment. Built around trust.', description: 'A focused water business serving homes, offices, events, institutions and businesses across Ghana — from production and distribution to practical consulting.', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1800&q=88', imageAlt: 'Clear water pouring into a glass', accent: 'blue', href: 'https://iconic-water.com/', linkLabel: 'Visit iconic-water.com' },
  { name: 'Iconic Farms', number: '02', eyebrow: 'Agriculture · food · stewardship', headline: 'Growing value from the ground up.', description: 'A developing agriculture and food platform shaped by care for the land, useful innovation and the everyday systems that help people thrive.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1800&q=88', imageAlt: 'Young green plant growing in rich soil', accent: 'coral', linkLabel: 'Company introduction' },
]

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span> }

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

function Brand() {
  return <span className="brand-lockup"><img src="\assets\D-P ICONIC Logo Assets.png" alt="DP-Iconic logo from the official letterhead" width="150px" height="70px" /></span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId | 'top'>('top')
  const [selectedCompany, setSelectedCompany] = useState(0)

  const sendInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()
    const organization = String(fields.get('organization') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    const subject = `Website inquiry from ${name}`
    const body = [`Name: ${name}`, `Email: ${email}`, ...(organization ? [`Organization: ${organization}`] : []), '', message].join('\n')
    const gmailUrl = new URL('https://mail.google.com/mail/')
    gmailUrl.searchParams.set('view', 'cm')
    gmailUrl.searchParams.set('fs', '1')
    gmailUrl.searchParams.set('to', 'info@dp-iconic.com')
    gmailUrl.searchParams.set('su', subject)
    gmailUrl.searchParams.set('body', body)
    window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer')
  }

  useEffect(() => {
    const observed = sections.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActiveSection(visible.target.id as SectionId) }, { rootMargin: '-20% 0px -65% 0px', threshold: [0.05, 0.25, 0.6] })
    observed.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: SectionId | 'top') => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setActiveSection(id); setMenuOpen(false) }

  return <div className="site-shell">
    <header className="topbar">
      <button className="brand" onClick={() => scrollTo('top')} aria-label="Back to top"><Brand /></button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{sections.map((section) => <button key={section.id} className={activeSection === section.id ? 'active' : ''} onClick={() => scrollTo(section.id)}>{section.label}</button>)}</nav>
      <button className="contact-link" onClick={() => scrollTo('contact')}>Let’s talk <Arrow /></button>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
    </header>

    <main id="top">
      <section className="hero section-pad"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> Quality · trust · sustainability</p><h1>Building businesses that make <em>everyday life</em> better.</h1><p className="hero-intro">From the water we drink to the food that sustains us, DP-Iconic builds and supports businesses focused on the essentials of everyday life.</p><button className="text-link" onClick={() => scrollTo('story')}>Discover our story <Arrow /></button></div><div className="hero-visual" aria-label="Water, agriculture and infrastructure visual"><img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=88" alt="Sunlit landscape with water and land" /><div className="hero-wash" /><div className="hero-pullquote">Essentials<br /><em>well considered.</em></div><div className="hero-caption"><span>DP / 01</span><span>Our point of view</span></div></div><div className="scroll-cue"><span>Scroll to explore</span><i /></div></section>
      <section className="statement section-pad" id="story"><Reveal><p className="section-kicker">A family of possibility</p></Reveal><div className="statement-grid"><Reveal><h2>When the essentials work better, everything moves <em>forward.</em></h2></Reveal><Reveal className="statement-body"><p>We believe the most meaningful progress often begins with the things people rely on every day. DP-Iconic brings together focused businesses with a long-term view — creating useful value, close to the people and places we serve.</p><button className="round-link" onClick={() => scrollTo('approach')} aria-label="Learn about our approach"><Arrow /></button></Reveal></div></section>
      <section className="companies section-pad" id="companies"><Reveal className="section-heading"><div><p className="section-kicker">Two distinct businesses</p><h2>Different industries.<br /><em>One shared ambition.</em></h2></div><p className="section-aside">Essential work,<br />thoughtfully built.</p></Reveal><div className="company-feature"><div className="company-selector" role="tablist" aria-label="Choose a subsidiary">{companies.map((company, index) => <button key={company.name} role="tab" aria-selected={selectedCompany === index} className={selectedCompany === index ? 'selected' : ''} onClick={() => setSelectedCompany(index)}><span>{company.number}</span>{company.name}</button>)}</div>{companies.map((company, index) => <article key={company.name} className={`company-panel ${selectedCompany === index ? 'selected' : ''} ${company.accent}`} aria-hidden={selectedCompany !== index}><div className="company-photo"><img src={company.image} alt={company.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} /><span className="photo-note">{company.name} / image reference</span></div><div className="company-copy"><p className="company-number">{company.number} / {company.eyebrow}</p><h3>{company.headline}</h3><p className="company-description">{company.description}</p><a className="text-link" href={company.href ?? '#approach'} target={company.href ? '_blank' : undefined} rel={company.href ? 'noreferrer' : undefined}>{company.linkLabel} <Arrow /></a></div></article>)}</div></section>
      <section className="approach section-pad" id="approach"><Reveal className="approach-art"><img src="https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1800&q=88" alt="Agricultural field under a wide sky" loading="lazy" /><span className="approach-quote">The future is<br /><em>something we grow.</em></span></Reveal><Reveal className="approach-copy"><p className="section-kicker">How we work</p><h2>Long-term thinking.<br /><em>Close-to-home</em> action.</h2><p>We stay close to the reality of the work: the customer, the community, the soil, the system. Then we build with the patience to make good ideas last.</p><div className="principles"><div><span>01</span><strong>Stay curious</strong><p>Keep learning from the people and places closest to the work.</p></div><div><span>02</span><strong>Build with care</strong><p>Make decisions that respect quality, usefulness and the long view.</p></div><div><span>03</span><strong>Leave it better</strong><p>Measure progress by the value we create for everyday life.</p></div></div></Reveal></section>
      <section className="impact section-pad" id="impact"><Reveal className="impact-intro"><p className="section-kicker">Our philosophy / impact</p><h2>Small essentials.<br /><em>Wider ripples.</em></h2><p>Water, food, people and place are never separate. We look for the connections — and the opportunities to make everyday systems more dependable, sustainable and human.</p></Reveal><Reveal className="impact-word">WATER <span>→</span> FOOD <span>→</span> PEOPLE</Reveal></section>
      <section className="contact section-pad" id="contact"><div className="contact-grid"><Reveal className="contact-copy"><p className="section-kicker">Start a conversation</p><h2>Have an idea<br />worth building?</h2><p className="contact-note">We are open to thoughtful conversations about essential industries, useful partnerships and the next chapter of DP-Iconic.</p><a href="mailto:info@dp-iconic.com" className="contact-email">info@dp-iconic.com <Arrow /></a><div className="contact-meta"><span>DP-Iconic Ltd</span><span>Accra · Ghana</span><span>Quality · Trust · Sustainability</span></div></Reveal><Reveal className="contact-form-wrap"><form className="inquiry-form" onSubmit={sendInquiry}><div className="form-fields"><label>Your name<input name="name" type="text" autoComplete="name" placeholder="Name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label className="form-field-wide">Organization (optional)<input name="organization" type="text" autoComplete="organization" placeholder="Company or organization" /></label><label className="form-field-wide">Your inquiry<textarea name="message" rows={5} placeholder="Tell us a little about what you have in mind..." required /></label></div><button className="inquiry-submit" type="submit">Open Gmail draft <Arrow /></button><p className="form-note">Gmail opens in a new tab with the details filled in. Review the message and press Send.</p></form></Reveal></div></section>
    </main>
    <footer className="footer"><Brand /><div className="footer-links"><button onClick={() => scrollTo('story')}>Our story</button><button onClick={() => scrollTo('companies')}>Companies</button><a href="https://iconic-water.com/" target="_blank" rel="noreferrer">Iconic Water</a></div><button onClick={() => scrollTo('top')}>Back to top ↑</button></footer>
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

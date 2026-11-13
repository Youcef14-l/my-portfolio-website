'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Code2, Copy, Menu, X } from 'lucide-react'

const email = 'larbi5youcef@gmail.com'
const navItems = [
  ['01.', 'About', '#about'],
  ['02.', 'Projects', '#projects'],
  ['03.', 'Stack', '#stack'],
  ['04.', 'Timeline', '#timeline'],
  ['05.', 'Contact', '#contact'],
]

function updatePointerEffect(event: React.PointerEvent<HTMLElement>, tiltStrength = 0) {
  if (event.pointerType !== 'mouse') return

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`)
  event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`)

  if (tiltStrength) {
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * tiltStrength}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * tiltStrength}deg`)
  }
}

function resetPointerTilt(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

function updateMagneticEffect(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width
  const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height
  event.currentTarget.style.setProperty('--magnet-x', `${x * 7}px`)
  event.currentTarget.style.setProperty('--magnet-y', `${y * 7}px`)
}

function resetMagneticEffect(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--magnet-x', '0px')
  event.currentTarget.style.setProperty('--magnet-y', '0px')
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="scroll-progress" aria-hidden="true" />
      <a className="brand" href="#top" aria-label="Larbi Youcef, home">
        <span className="brand-mark">LY</span><span className="brand-divider">//</span><span className="brand-year">26</span>
        <span className="availability"><i /> AVAILABLE FOR SELECT ROLES</span>
      </a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([number, label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span>{number}</span> {label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)} onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>LET&apos;S TALK <ArrowUpRight size={14} /></a>
      </nav>
    </header>
  )
}

function TerminalCard() {
  return <div className="terminal-card" aria-label="System architecture profile card" onPointerMove={event => updatePointerEffect(event, 2.2)} onPointerLeave={resetPointerTilt}>
    <div className="terminal-top"><div className="terminal-dots"><i /><i /><i /></div><span>LY / SYSTEM_PROFILE.JSON</span><span className="terminal-live">LIVE <b /></span></div>
    <div className="terminal-body">
      <div className="terminal-index">// 001 — ENGINEER PROFILE</div>
      <div className="terminal-code"><span className="code-brace">&#123;</span>
        <div><span className="code-key">&quot;location&quot;</span>: <span className="code-value">&quot;Tiaret, DZ&quot;</span>,</div>
        <div><span className="code-key">&quot;focus&quot;</span>: <span className="code-value">&quot;Full-Stack &amp; AI&quot;</span>,</div>
        <div><span className="code-key">&quot;thinking&quot;</span>: <span className="code-value">&quot;Systems first&quot;</span>,</div>
        <div><span className="code-key">&quot;stack&quot;</span>: [</div>
        <div className="code-indent"><span className="code-string">&quot;React&quot;</span>, <span className="code-string">&quot;Node.js&quot;</span>,</div>
        <div className="code-indent"><span className="code-string">&quot;PostgreSQL&quot;</span>, <span className="code-string">&quot;Supabase&quot;</span></div>
        <div>]</div><span className="code-brace">&#125;</span>
      </div>
      <div className="terminal-divider" />
      <div className="terminal-foot"><span>STATUS</span><strong><i /> OPEN TO OPPORTUNITY</strong></div>
      <div className="terminal-orbit"><span>LY</span><i /><i /><i /></div>
    </div>
    <div className="terminal-bottom"><span>BUILDING WITH INTENTION</span><span>35°22&apos;N / 1°19&apos;E</span></div>
  </div>
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch { window.location.href = `mailto:${email}` }
  }
  return <button className="email-copy" onClick={copyEmail} aria-label={copied ? 'Email copied' : `Copy ${email}`}>
    <span className="copy-icon">{copied ? <Check size={15} /> : <Copy size={15} />}</span><span>{copied ? 'EMAIL COPIED' : email}</span>
  </button>
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>
}

const projectCards = [
  { id: '01', name: 'Full-stack product', type: 'WEB APPLICATION', text: 'End-to-end product thinking: thoughtful interfaces, reliable APIs, and data models built to scale.', tags: ['REACT', 'NODE.JS', 'POSTGRESQL'], tone: 'project-lime', mark: '01' },
  { id: '02', name: 'AI integration', type: 'INTELLIGENT SYSTEMS', text: 'Practical AI woven into real workflows, with a focus on useful experiences and dependable architecture.', tags: ['AI', 'API DESIGN', 'SYSTEMS'], tone: 'project-graph', mark: '∿' },
  { id: '03', name: 'Interface engineering', type: 'FRONT-END SYSTEMS', text: 'Responsive, accessible interfaces engineered with the same care as the systems behind them.', tags: ['NEXT.JS', 'TYPESCRIPT', 'UI'], tone: 'project-paper', mark: 'LY' },
]

const skillTicker = ['REACT', 'NEXT.JS', 'TYPESCRIPT', 'NODE.JS', 'POSTGRESQL', 'SUPABASE', 'SYSTEM DESIGN', 'AI INTEGRATION', 'CSS']

function Projects() {
  return <section className="section projects-section reveal" id="projects"><SectionLabel number="02 / SELECTED WORK">PROJECTS</SectionLabel>
    <div className="section-heading-row"><h2>Built for<br /><span>the real world.</span></h2><p>A selection of the problems I like to solve—<br />from first sketch to production-ready system.</p></div>
    <div className="project-grid">{projectCards.map((project) => <article className={`project-card ${project.tone}${project.id === '01' ? ' project-card-featured' : ''}`} key={project.id} onPointerMove={event => updatePointerEffect(event, 4)} onPointerLeave={resetPointerTilt}>
      <div className="project-art"><span className="project-art-index">/ {project.id}</span><span className="project-art-mark">{project.mark}</span><span className="project-art-caption">{project.type}</span></div>
      <div className="project-details"><div className="project-title-row"><h3>{project.name}</h3><span>↗</span></div><p>{project.text}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    </article>)}</div>
    <div className="project-note"><span className="lime-square" /> DETAILED CASE STUDIES COMING SOON <span className="note-line" /></div>
  </section>
}

export default function Portfolio() {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const main = document.querySelector('main')
    let frame = 0

    const updateScrollProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
        document.documentElement.style.setProperty('--scroll-progress', String(progress))
      })
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    updateScrollProgress()

    if (prefersReducedMotion) {
      sections.forEach(section => section.classList.add('is-visible'))
      return () => {
        window.removeEventListener('scroll', updateScrollProgress)
        cancelAnimationFrame(frame)
      }
    }

    main?.classList.add('page-ready')

    if (!('IntersectionObserver' in window)) {
      sections.forEach(section => section.classList.add('is-visible'))
      return () => {
        window.removeEventListener('scroll', updateScrollProgress)
        main?.classList.remove('page-ready')
      }
    }

    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const revealItems = entry.target.querySelectorAll<HTMLElement>('.section-label, .about-layout, .stats-strip, .section-heading-row, .project-grid, .project-note, .stack-layout, .timeline-layout, .contact-top, .contact-section h2, .contact-bottom')
          revealItems.forEach((item, index) => {
            item.classList.add('reveal-child')
            item.style.setProperty('--reveal-index', String(index))
          })
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' })

    sections.forEach(section => observer.observe(section))
    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
      main?.classList.remove('page-ready')
    }
  }, [])

  return <>
    <Header />
    <main id="top">
      <section className="hero page-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026 <span className="eyebrow-index">01 — 05</span></div>
            <h1>LARBI<br /><span>YOUCEF</span><b className="hero-period">.</b></h1>
            <div className="role-line"><span className="role-pulse" /><span className="role-current">FULL-STACK DEVELOPER</span><span className="role-slash">/ SOFTWARE ENGINEERING · SYSTEMS &amp; AI</span></div>
            <p className="hero-intro">I engineer <em>complete, scalable</em> web solutions— from crisp front-end interfaces to optimized back-end systems.</p>
            <p className="hero-bio">Computer Science graduate and Master&apos;s student in Software Engineering at Ibn Khaldoun University. Focused on system architecture, thoughtful products, and AI integration.</p>
            <div className="hero-actions"><a className="button-primary" href="#projects" onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>EXPLORE WORK <ArrowDown size={15} /></a><a className="button-secondary" href="https://github.com/Youcef14-l" target="_blank" rel="noreferrer" onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}><Code2 size={15} /> GITHUB <ArrowUpRight size={14} /></a></div>
            <CopyEmail />
          </div>
          <div className="hero-visual" onPointerMove={event => updatePointerEffect(event)}><div className="visual-meta"><span>FIG. 01</span><span>ENGINEER AT WORK</span></div><TerminalCard /><div className="visual-coordinate">35°22&apos;N&nbsp; / &nbsp;01°19&apos;E</div></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>INDEPENDENTLY MINDED. SYSTEMS ORIENTED.</span><span>01 / 05</span></div>
      </section>

      <section className="section about-section page-wrap reveal" id="about"><SectionLabel number="01 / THE PERSON">ABOUT</SectionLabel>
        <div className="about-layout"><h2>Good software<br />starts with <span>good questions.</span></h2><div className="about-copy"><p>I&apos;m Larbi, a developer who enjoys seeing the whole picture. I care about how a product feels in someone&apos;s hands—and how well it holds together underneath.</p><p>Currently pursuing a Master&apos;s in Software Engineering, I&apos;m deepening my approach to system architecture and exploring where AI can make software more useful.</p><div className="about-location"><span>BASED IN</span><strong>TIARET, ALGERIA <span>↗</span></strong></div></div></div>
        <div className="stats-strip"><div><span>01 / DEGREE</span><strong>B.Sc. Computer Science</strong></div><div><span>02 / CURRENTLY</span><strong>M.Sc. Software Engineering</strong></div><div><span>03 / UNIVERSITY</span><strong>Ibn Khaldoun University</strong></div><div><span>04 / INTEREST</span><strong>Architecture + AI</strong></div></div>
      </section>

      <Projects />

      <section className="section stack-section page-wrap reveal" id="stack"><SectionLabel number="03 / TOOLS OF THE TRADE">STACK</SectionLabel>
        <div className="stack-layout"><h2>Right tool.<br /><span>Right reason.</span></h2><div className="stack-content"><p className="stack-lead">A considered toolkit for taking ideas from interface to infrastructure.</p>
          <div className="stack-list"><div className="stack-row"><span>01</span><strong>FRONT-END</strong><div>React <i /> Next.js <i /> TypeScript <i /> CSS</div><b>↗</b></div><div className="stack-row"><span>02</span><strong>BACK-END</strong><div>Node.js <i /> REST APIs <i /> PostgreSQL</div><b>↗</b></div><div className="stack-row"><span>03</span><strong>PLATFORM</strong><div>Supabase <i /> Git <i /> Vercel</div><b>↗</b></div><div className="stack-row"><span>04</span><strong>EXPLORING</strong><div>AI integration <i /> System design</div><b>↗</b></div></div>
          <div className="skill-marquee" aria-hidden="true"><div className="skill-track"><div className="skill-group">{skillTicker.map(skill => <span key={skill}>{skill}</span>)}</div><div className="skill-group">{skillTicker.map(skill => <span key={skill}>{skill}</span>)}</div></div></div>
        </div></div>
      </section>

      <section className="section timeline-section page-wrap reveal" id="timeline"><SectionLabel number="04 / THE PATH SO FAR">TIMELINE</SectionLabel>
        <div className="timeline-layout"><h2>Always<br /><span>in progress.</span></h2><div className="timeline-list"><article><span className="timeline-year">NOW</span><span className="timeline-marker" /><div><h3>Master&apos;s in Software Engineering</h3><p>Ibn Khaldoun University · Tiaret, Algeria</p><span className="timeline-detail">FOCUS: SYSTEM ARCHITECTURE &amp; AI</span></div><span className="timeline-status">IN PROGRESS</span></article><article><span className="timeline-year">2024</span><span className="timeline-marker" /><div><h3>Bachelor&apos;s in Computer Science</h3><p>Built the foundations in computing and software development.</p><span className="timeline-detail">TIARET, ALGERIA</span></div><span className="timeline-status">COMPLETED</span></article><article><span className="timeline-year">NEXT</span><span className="timeline-marker future" /><div><h3>What we build together</h3><p>Looking for a team tackling meaningful engineering challenges.</p><span className="timeline-detail">YOUR TEAM / YOUR NEXT CHAPTER</span></div><span className="timeline-status">OPEN</span></article></div></div>
      </section>

      <section className="contact-section page-wrap reveal" id="contact"><div className="contact-top"><SectionLabel number="05 / START A CONVERSATION">CONTACT</SectionLabel><span>GOOD THINGS START WITH A MESSAGE.</span></div><h2>Have a problem<br />worth <span>solving?</span></h2><div className="contact-bottom"><a className="contact-email" href={`mailto:${email}`} onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>{email} <ArrowUpRight size={22} /></a><p>Open to software engineering and full-stack opportunities.<br />Let&apos;s make something that matters.</p><div className="contact-links"><a href="https://github.com/Youcef14-l" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14} /></a><a href={`mailto:${email}`}>EMAIL <ArrowUpRight size={14} /></a></div></div></section>
    </main>
    <footer className="site-footer page-wrap"><a href="#top" className="footer-brand">LY <span>// 26</span></a><span>DESIGNED &amp; ENGINEERED WITH INTENTION</span><span>© 2026 LARBI YOUCEF</span></footer>
  </>
}

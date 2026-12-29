import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Check, Code2, Copy, Menu, X } from 'lucide-react'
import { projects } from '../data/projects.data.js'

const email = 'larbi5youcef@gmail.com'
const navItems = [
  ['', 'About', '#about'],
  ['', 'Projects', '#projects'],
  ['', 'Stack', '#stack'],
  ['', 'Timeline', '#timeline'],
  ['', 'Contact', '#contact'],
]

export function updatePointerEffect(event, tiltStrength = 0) {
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

export function resetPointerTilt(event) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

export function updateMagneticEffect(event) {
  if (event.pointerType !== 'mouse') return

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width
  const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height
  event.currentTarget.style.setProperty('--magnet-x', `${x * 7}px`)
  event.currentTarget.style.setProperty('--magnet-y', `${y * 7}px`)
}

export function resetMagneticEffect(event) {
  event.currentTarget.style.setProperty('--magnet-x', '0px')
  event.currentTarget.style.setProperty('--magnet-y', '0px')
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  function handleNavClick(event, hash) {
    setMenuOpen(false)
    if (!isHome) {
      event.preventDefault()
      navigate(`/${hash}`)
    }
  }

  return (
    <header className="site-header">
      <div className="scroll-progress" aria-hidden="true" />
      <a className="brand" href={isHome ? '#top' : '/'} onClick={event => handleNavClick(event, '#top')} aria-label="Larbi Youcef, home">
        <span className="brand-mark">LY</span>
        <span className="availability"><i /> AVAILABLE FOR WORK</span>
      </a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([number, label, href]) => <a key={href} href={isHome ? href : `/${href}`} onClick={event => handleNavClick(event, href)}> {label}</a>)}
        <a className="nav-cta" href={isHome ? '#contact' : '/#contact'} onClick={event => handleNavClick(event, '#contact')} onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>LET&apos;S TALK <ArrowUpRight size={14} /></a>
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
        <div><span className="code-key">&quot;location&quot;</span>: <span className="code-value">&quot;Sidi Hosni, Tiaret, DZ&quot;</span>,</div>
        <div><span className="code-key">&quot;focus&quot;</span>: <span className="code-value">&quot;Full-Stack&quot;</span>,</div>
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

export function SectionLabel({ number, children }) {
  return <div className="section-label" data-scroll="up"><span>{number}</span><span>{children}</span><i data-scroll="line" /></div>
}


const skillTicker = ['REACT', 'UML', 'JAVASCRIPT', 'NODE.JS', 'POSTGRESQL', 'SUPABASE', 'SYSTEM DESIGN', 'FIREBASE', 'CSS','EXPRESS','PRISMA']

function Projects() {
  const navigate = useNavigate()

  function openProject(slug) {
    navigate(`/projects/${slug}`)
  }

  function handleCardKeyDown(event, slug) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openProject(slug)
    }
  }

  return <section className="section projects-section page-wrap" id="projects"><SectionLabel number="02 / SELECTED WORK">PROJECTS</SectionLabel>
    <div className="section-heading-row"><h2 data-scroll="title" >Projects<br /><span>I've built.</span></h2><p data-scroll="up" data-scroll-delay="1">A selection of the problems I like to solve—<br />from first sketch to production-ready system.</p></div>
    <div className="project-grid">{projects.map((project, index) => <article className={`project-card ${project.tone}${project.id === '01' ? ' project-card-featured' : ''}`} key={project.id} data-scroll="card" data-scroll-delay={index === 0 ? 0 : 1 + (index - 1) * 0.8} onPointerMove={event => updatePointerEffect(event, 4)} onPointerLeave={resetPointerTilt} onClick={() => openProject(project.slug)} onKeyDown={event => handleCardKeyDown(event, project.slug)} role="link" tabIndex={0} aria-label={`View case study for ${project.title}`}>
      <div className="project-art"><span className="project-art-index">/ {project.id}</span>{project.coverImage ? <img className="project-art-image" src={project.coverImage} alt={`${project.title} preview`} loading="lazy" /> : <span className="project-art-mark">{project.mark}</span>}<span className="project-art-caption">{project.category}</span></div>
      <div className="project-details"><div className="project-title-row"><h3>{project.title}</h3><span>↗</span></div><p>{project.shortDescription}</p><div className="tag-row">{project.techStack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    </article>)}</div>
    <div className="project-note" data-scroll="up"><span className="lime-square" /> CLICK ANY PROJECT TO VIEW FULL CASE STUDY <span className="note-line" /></div>
  </section>
}

function getDocumentTop(element) {
  // offsetTop ignores CSS transforms, so the scroll animations never feed back into measurement.
  let top = 0
  let node = element
  while (node) {
    top += node.offsetTop
    node = node.offsetParent
  }
  return top
}

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3)

export function useScrollMotion(key = '') {
  useEffect(() => {
    const root = document.documentElement
    const main = document.querySelector('main')
    const hero = document.querySelector('.hero')
    const elements = Array.from(document.querySelectorAll('[data-scroll]'))
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let items = []
    let heroHeight = 1
    let frame = 0
    let measureFrame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      const scrollableHeight = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', String(scrollableHeight > 0 ? scrollY / scrollableHeight : 0))
      if (prefersReducedMotion) return

      hero?.style.setProperty('--hero-p', clamp01(scrollY / heroHeight).toFixed(4))

      for (const item of items) {
        const raw = clamp01((scrollY - item.start) / Math.max(1, item.end - item.start))
        const progress = item.mode === 'track' ? raw : easeOutCubic(raw)
        if (Math.abs(progress - item.last) > 0.0005) {
          item.el.style.setProperty('--p', progress.toFixed(4))
          item.last = progress
        }
      }
    }

    const measure = () => {
      measureFrame = 0
      const viewport = window.innerHeight
      const maxScroll = Math.max(0, root.scrollHeight - viewport)
      heroHeight = Math.max(1, hero?.offsetHeight ?? viewport)

      items = elements.map(el => {
        const mode = el.dataset.scroll ?? 'up'
        const delay = Number(el.dataset.scrollDelay ?? 0) * viewport * 0.06
        const top = getDocumentTop(el)
        let start
        let end

        if (mode === 'track') {
          start = top - viewport * 0.7
          end = start + el.offsetHeight
        } else {
          start = top - viewport * 0.95 + delay
          end = start + viewport * 0.42
        }

        // Elements near the bottom of the page must still be able to finish their animation.
        if (end > maxScroll) {
          start -= end - maxScroll
          end = maxScroll
        }

        return { el, mode, start, end, last: -1 }
      })
      update()
    }

    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update) }
    const requestMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure) }

    let bgFrame = 0
    let pendingBgX = 50
    let pendingBgY = 25
    const commitBgPointer = () => {
      bgFrame = 0
      root.style.setProperty('--bg-x', `${pendingBgX}%`)
      root.style.setProperty('--bg-y', `${pendingBgY}%`)
    }
    const handleBgPointerMove = event => {
      if (prefersReducedMotion || event.pointerType !== 'mouse') return
      pendingBgX = Number(((event.clientX / Math.max(1, window.innerWidth)) * 100).toFixed(2))
      pendingBgY = Number(((event.clientY / Math.max(1, window.innerHeight)) * 100).toFixed(2))
      if (!bgFrame) bgFrame = requestAnimationFrame(commitBgPointer)
    }

    if (!prefersReducedMotion) main?.classList.add('page-ready')

    measure()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('pointermove', handleBgPointerMove, { passive: true })
    window.addEventListener('resize', requestMeasure)
    window.addEventListener('load', requestMeasure)
    document.fonts?.ready.then(requestMeasure).catch(() => {})
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(requestMeasure) : null
    resizeObserver?.observe(document.body)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('pointermove', handleBgPointerMove)
      window.removeEventListener('resize', requestMeasure)
      window.removeEventListener('load', requestMeasure)
      resizeObserver?.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(measureFrame)
      cancelAnimationFrame(bgFrame)
      main?.classList.remove('page-ready')
    }
  }, [key])
}

export function ContactSection() {
  return (
    <section className="contact-section page-wrap" id="contact">
      <div className="contact-top"><SectionLabel number="05 / START A CONVERSATION">CONTACT</SectionLabel><span data-scroll="up" data-scroll-delay="1">GOOD THINGS START WITH A MESSAGE.</span></div>
      <h2 data-scroll="zoom">Have a problem<br />worth <span>solving?</span></h2>
      <div className="contact-bottom" data-scroll="up" data-scroll-delay="1"><a className="contact-email" href={`mailto:${email}`} onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>{email} <ArrowUpRight size={22} /></a><p>Open to software engineering and full-stack opportunities.<br />Let&apos;s make something that matters.</p><div className="contact-links"><a href="https://github.com/Youcef14-l" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14} /></a><a href={`mailto:${email}`}>EMAIL <ArrowUpRight size={14} /></a></div></div>
    </section>
  )
}

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  function handleBrandClick(event) {
    if (!isHome) {
      event.preventDefault()
      navigate('/')
    }
  }

  return (
    <footer className="site-footer page-wrap">
      <a href={isHome ? '#top' : '/'} className="footer-brand" onClick={handleBrandClick}>LY</a>
      <span>DESIGNED &amp; ENGINEERED WITH INTENTION</span>
      <span>© 2026 LARBI YOUCEF</span>
    </footer>
  )
}

export default function Portfolio() {
  const location = useLocation()
  useScrollMotion()

  useEffect(() => {
    document.title = 'Larbi Youcef - Full-Stack Developer & Software Engineer'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Portfolio of Larbi Youcef, a full-stack developer and software engineering graduate student based in Tiaret, Algeria. Focused on system architecture and AI integration.',
      )
    }
  }, [])

  useEffect(() => {
    if (!location.hash) return
    const targetId = location.hash.slice(1)
    const scrollToTarget = () => {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'instant' })
      }
    }
    const rafId = requestAnimationFrame(scrollToTarget)
    return () => cancelAnimationFrame(rafId)
  }, [location.hash])

  return <>
    <Header />
    <main id="top">
      <section className="hero page-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026 <span className="eyebrow-index">01 — 05</span></div>
            <h1><span className="hero-name-first">LARBI</span><br /><span className="hero-name-last">YOUCEF</span><b className="hero-period">.</b></h1>
            <div className="role-line"><span className="role-pulse" /><span className="role-current">FULL-STACK DEVELOPER</span><span className="role-slash">/ SOFTWARE ENGINEERING · SYSTEMS &amp; AI</span></div>
            <p className="hero-intro">I engineer <em>complete, scalable</em> web solutions— from crisp front-end interfaces to optimized back-end systems.</p>
            <p className="hero-bio">Computer Science graduate and Master&apos;s student in Software Engineering at Ibn Khaldoun University. Focused on system architecture, thoughtful products.</p>
            <div className="hero-actions"><a className="button-primary" href="#projects" onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}>EXPLORE WORK <ArrowDown size={15} /></a><a className="button-secondary" href="https://github.com/Youcef14-l" target="_blank" rel="noreferrer" onPointerMove={updateMagneticEffect} onPointerLeave={resetMagneticEffect}><Code2 size={15} /> GITHUB <ArrowUpRight size={14} /></a></div>
            <CopyEmail />
          </div>
          <div className="hero-visual" onPointerMove={event => updatePointerEffect(event)}><div className="visual-meta"><span>FIG. 01</span></div><TerminalCard /><div className="visual-coordinate">35°22&apos;N&nbsp; / &nbsp;01°19&apos;E</div></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>INDEPENDENTLY MINDED. SYSTEMS ORIENTED.</span><span>01 / 05</span></div>
      </section>

      <section className="section about-section page-wrap" id="about"><SectionLabel number="01 / THE PERSON">ABOUT</SectionLabel>
        <div className="about-layout">
          <h2 data-scroll="title">Good software<br />starts with <span>good questions.</span></h2>
          <div className="about-copy">
            <p data-scroll="up" data-scroll-delay="1">I&apos;m Youcef, a developer who enjoys seeing the whole picture. I care about how a product feels in someone&apos;s hands—and how well it holds together underneath.</p>
            <p data-scroll="up" data-scroll-delay="2">Currently pursuing a Master&apos;s in Software Engineering, I&apos;m deepening my approach to system architecture and exploring where AI can make software more useful.</p>
            <div className="about-location" data-scroll="up" data-scroll-delay="3"><span>BASED IN</span><strong>SIDI HOSNI, TIARET, ALGERIA <span>↗</span></strong></div>
          </div>
        </div>
        <div className="stats-strip">
          <div data-scroll="up" data-scroll-delay="0"><span>01 / DEGREE</span><strong>B.Sc. Computer Science</strong></div>
          <div data-scroll="up" data-scroll-delay="1"><span>02 / CURRENTLY</span><strong>M.Sc. Software Engineering</strong></div>
          <div data-scroll="up" data-scroll-delay="2"><span>03 / UNIVERSITY</span><strong>Ibn Khaldoun University</strong></div>
          <div data-scroll="up" data-scroll-delay="3"><span>04 / INTEREST</span><strong>Architecture + AI</strong></div>
        </div>
      </section>

      <Projects />

      <section className="section stack-section page-wrap" id="stack"><SectionLabel number="03 / TOOLS OF THE TRADE">STACK</SectionLabel>
        <div className="stack-layout">
          <h2 data-scroll="title">Right tool.<br /><span>Right reason.</span></h2>
          <div className="stack-content">
            <p className="stack-lead" data-scroll="up" data-scroll-delay="1">A considered toolkit for taking ideas from interface to infrastructure.</p>
            <div className="stack-list">
              <div className="stack-row" data-scroll="right" data-scroll-delay="1"><span>01</span><strong>FRONT-END</strong><div>React <i /> JavaScript <i /> TailwindCSS <i /></div><b>↗</b></div>
              <div className="stack-row" data-scroll="right" data-scroll-delay="2"><span>02</span><strong>BACK-END</strong><div>Node.js <i /> REST APIs <i /> PostgreSQL</div><b>↗</b></div>
              <div className="stack-row" data-scroll="right" data-scroll-delay="3"><span>03</span><strong>PLATFORM</strong><div>Supabase <i /> Git <i /> Vercel</div><b>↗</b></div>
              <div className="stack-row" data-scroll="right" data-scroll-delay="4"><span>04</span><strong>EXPLORING</strong><div>AI integration <i /> System design</div><b>↗</b></div>
            </div>
            <div className="skill-marquee" aria-hidden="true" data-scroll="up" data-scroll-delay="2"><div className="skill-track"><div className="skill-group">{skillTicker.map(skill => <span key={skill}>{skill}</span>)}</div><div className="skill-group">{skillTicker.map(skill => <span key={skill}>{skill}</span>)}</div></div></div>
          </div>
        </div>
      </section>

      <section className="section timeline-section page-wrap" id="timeline"><SectionLabel number="04 / THE PATH SO FAR">TIMELINE</SectionLabel>
        <div className="timeline-layout">
          <h2 data-scroll="title">Always<br /><span>in progress.</span></h2>
          <div className="timeline-list">
            <span className="timeline-progress" data-scroll="track" aria-hidden="true" />
            <article data-scroll="left" data-scroll-delay="1"><span className="timeline-year">NOW</span><span className="timeline-marker" /><div><h3>Master&apos;s in Software Engineering</h3><p>Ibn Khaldoun University · Tiaret, Algeria</p><span className="timeline-detail">FOCUS: SYSTEM ARCHITECTURE &amp; AI</span></div><span className="timeline-status">IN PROGRESS</span></article>
            <article data-scroll="left" data-scroll-delay="2"><span className="timeline-year">2025</span><span className="timeline-marker" /><div><h3>Full-Stack Systems &amp; Architecture</h3><p>Engineered MaSanté, Blogger &amp; Actuality, and BankServices with layered REST APIs, Prisma, and PostgreSQL.</p><span className="timeline-detail">REACT · NODE.JS · POSTGRESQL</span></div><span className="timeline-status">COMPLETED</span></article>
            <article data-scroll="left" data-scroll-delay="3"><span className="timeline-year">2024</span><span className="timeline-marker" /><div><h3>Bachelor&apos;s in Computer Science</h3><p>Built the foundations in computing and software development.</p><span className="timeline-detail">TIARET, ALGERIA</span></div><span className="timeline-status">COMPLETED</span></article>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
    <Footer />
  </>
}

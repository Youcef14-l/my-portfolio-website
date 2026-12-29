import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Expand, X } from 'lucide-react'
import { getProjectBySlug } from '../data/projects.data.js'
import {
  ContactSection,
  Footer,
  Header,
  SectionLabel,
  resetMagneticEffect,
  resetPointerTilt,
  updateMagneticEffect,
  updatePointerEffect,
  useScrollMotion,
} from './Portfolio.jsx'

function splitHeading(title) {
  const words = title.trim().split(/\s+/)
  if (words.length <= 1) return { lead: title, rest: '' }
  const splitIndex = Math.ceil(words.length / 2)
  return {
    lead: words.slice(0, splitIndex).join(' '),
    rest: words.slice(splitIndex).join(' '),
  }
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const match = getProjectBySlug(slug)

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef(null)
  const closeButtonRef = useRef(null)

  useScrollMotion(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setActiveIndex(0)
    setLightboxOpen(false)
  }, [slug])

  useEffect(() => {
    if (!match) {
      document.title = 'Project Not Found — Larbi Youcef'
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute('content', 'The requested project case study could not be found.')
      }
      return
    }

    const { project } = match
    document.title = `${project.title} — Larbi Youcef`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', project.shortDescription)
    }
  }, [match])

  const images = match?.project.images?.length
    ? match.project.images
    : match?.project.coverImage
      ? [
          {
            src: match.project.coverImage,
            alt: `${match.project.title} preview`,
            caption: match.project.shortDescription,
          },
        ]
      : []

  const hasMultipleImages = images.length > 1
  const currentImage = images[activeIndex] ?? images[0]

  const goPrevImage = () => {
    if (!hasMultipleImages) return
    setActiveIndex(prev => (prev - 1 + images.length) % images.length)
  }

  const goNextImage = () => {
    if (!hasMultipleImages) return
    setActiveIndex(prev => (prev + 1) % images.length)
  }

  useEffect(() => {
    if (!lightboxOpen) return
    closeButtonRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setLightboxOpen(false)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        if (images.length > 1) {
          setActiveIndex(prev => (prev - 1 + images.length) % images.length)
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        if (images.length > 1) {
          setActiveIndex(prev => (prev + 1) % images.length)
        }
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, images.length])

  function handleGalleryKeyDown(event) {
    if (!hasMultipleImages) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrevImage()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNextImage()
    }
  }

  function handleTouchStart(event) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null || !hasMultipleImages) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrevImage()
      else goNextImage()
    }
    touchStartX.current = null
  }

  if (!match) {
    return (
      <>
        <Header />
        <main id="top">
          <section className="section project-not-found page-wrap">
            <SectionLabel number="00 / 404">NOT FOUND</SectionLabel>
            <div className="not-found-body">
              <h1>
                Project <span>not found.</span>
              </h1>
              <p>
                The case study you&apos;re looking for doesn&apos;t exist or may have been moved.
              </p>
              <Link
                to="/#projects"
                className="button-primary"
                onPointerMove={updateMagneticEffect}
                onPointerLeave={resetMagneticEffect}
              >
                <ArrowLeft size={15} /> BACK TO PROJECTS
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  const { project, prevProject, nextProject } = match
  const { lead, rest } = splitHeading(project.title)
  const extraImages = images.slice(1)

  return (
    <>
      <Header />
      <main id="top" className="project-detail-main">
        <section className="section project-hero-section page-wrap">
          <Link to="/#projects" className="back-link">
            <ArrowLeft size={13} /> BACK TO PROJECTS
          </Link>

          <div className="project-hero-meta-row">
            <SectionLabel number={`PROJECT / ${project.id}`}>{project.category}</SectionLabel>
          </div>

          <div className="project-hero-head">
            <h1 data-scroll="title">
              {lead}
              {rest ? (
                <>
                  {' '}
                  <span>{rest}</span>
                </>
              ) : null}
              <b className="hero-period">.</b>
            </h1>
            <p className="project-hero-lead" data-scroll="up" data-scroll-delay="1">
              {project.shortDescription}
            </p>
          </div>

          <div className="stats-strip project-meta-strip">
            <div data-scroll="up" data-scroll-delay="0">
              <span>01 / ROLE</span>
              <strong>{project.role}</strong>
            </div>
            <div data-scroll="up" data-scroll-delay="1">
              <span>02 / YEAR</span>
              <strong>{project.year}</strong>
            </div>
            <div data-scroll="up" data-scroll-delay="2">
              <span>03 / DURATION</span>
              <strong>{project.duration}</strong>
            </div>
            <div data-scroll="up" data-scroll-delay="3">
              <span>04 / STATUS</span>
              <strong className="status-highlight">{project.status}</strong>
            </div>
          </div>
        </section>

        <section className="section project-showcase-section page-wrap">
          <div className="project-product-grid">
            <div
              className="project-gallery"
              tabIndex={0}
              onKeyDown={handleGalleryKeyDown}
              aria-label={`${project.title} screenshot gallery`}
            >
              <div
                className="gallery-stage"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {currentImage ? (
                  <button
                    type="button"
                    className="gallery-stage-trigger"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open fullscreen view of ${currentImage.alt || project.title}`}
                  >
                    <img
                      src={currentImage.src}
                      alt={currentImage.alt}
                      loading="lazy"
                      className="gallery-main-img"
                    />
                    <span className="gallery-expand-pill">
                      <Expand size={12} /> EXPAND
                    </span>
                  </button>
                ) : (
                  <div className="gallery-empty" aria-label={`${project.title} visual placeholder`}>
                    <span>/ {project.id}</span>
                    <strong>{project.mark}</strong>
                    <span>{project.category}</span>
                  </div>
                )}

                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      className="gallery-arrow gallery-arrow-prev"
                      onClick={goPrevImage}
                      aria-label="Previous image"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="gallery-arrow gallery-arrow-next"
                      onClick={goNextImage}
                      aria-label="Next image"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </>
                )}
              </div>

              {images.length > 0 && (
                <div className="gallery-caption-row">
                  <span className="gallery-counter">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(images.length).padStart(2, '0')}
                  </span>
                  {currentImage?.caption && <p>{currentImage.caption}</p>}
                </div>
              )}

              {hasMultipleImages && (
                <div className="gallery-thumbs" role="tablist" aria-label="Project thumbnails">
                  {images.map((img, idx) => (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`View image ${idx + 1}: ${img.alt}`}
                      className={`gallery-thumb${idx === activeIndex ? ' is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <img src={img.src} alt={img.alt} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <aside className="project-sticky-panel" aria-label="Project summary and links">
              <div className="sticky-panel-card">
                <span className="sticky-panel-kicker">
                  // {project.id} — {project.category}
                </span>
                <h2>{project.title}</h2>
                <p>{project.shortDescription}</p>

                <div className="sticky-panel-block">
                  <span className="sticky-panel-label">TECH STACK</span>
                  <div className="tag-row">
                    {project.techStack.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                {(project.links?.live || project.links?.github) && (
                  <div className="sticky-panel-actions">
                    {project.links?.live && (
                      <a
                        className="button-primary"
                        href={project.links.live}
                        target={project.links.live === '#' ? undefined : '_blank'}
                        rel={project.links.live === '#' ? undefined : 'noreferrer'}
                        onClick={event => {
                          if (project.links.live === '#') event.preventDefault()
                        }}
                        onPointerMove={updateMagneticEffect}
                        onPointerLeave={resetMagneticEffect}
                      >
                        LIVE DEMO <ArrowUpRight size={15} />
                      </a>
                    )}
                    {project.links?.github && (
                      <a
                        className="button-secondary"
                        href={project.links.github}
                        target={project.links.github === '#' ? undefined : '_blank'}
                        rel={project.links.github === '#' ? undefined : 'noreferrer'}
                        onClick={event => {
                          if (project.links.github === '#') event.preventDefault()
                        }}
                        onPointerMove={updateMagneticEffect}
                        onPointerLeave={resetMagneticEffect}
                      >
                        <Code2 size={15} /> GITHUB <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>

        <section className="section case-study-section page-wrap">
          <div className="case-study-grid">
            <article className="case-study-block" data-scroll="up">
              <SectionLabel number="01 / OVERVIEW">CONTEXT</SectionLabel>
              <p className="case-study-prose">{project.caseStudy.overview}</p>
            </article>

            <article className="case-study-block" data-scroll="up" data-scroll-delay="1">
              <SectionLabel number="02 / THE PROBLEM">CHALLENGE STATEMENT</SectionLabel>
              <p className="case-study-prose">{project.caseStudy.problem}</p>
            </article>

            <article className="case-study-block" data-scroll="up" data-scroll-delay="1">
              <SectionLabel number="03 / THE SOLUTION">ARCHITECTURE &amp; APPROACH</SectionLabel>
              <p className="case-study-prose">{project.caseStudy.solution}</p>
              {project.caseStudy.architecture?.length > 0 && (
                <div className="architecture-flow" aria-label="System architecture flow">
                  {project.caseStudy.architecture.map((step, idx) => (
                    <span className="architecture-step" key={step}>
                      {step}
                      {idx < project.caseStudy.architecture.length - 1 && (
                        <ArrowRight size={12} aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </div>
        </section>

        {extraImages.length > 0 && (
          <section className="section image-band-section page-wrap" aria-label="Additional screenshots">
            <SectionLabel number="VISUALS / SCREENSHOTS">SYSTEM VIEWS</SectionLabel>
            <div className="image-band-grid">
              {extraImages.map((img, idx) => (
                <figure className="image-band-item" key={`${img.src}-${idx}`} data-scroll="up">
                  <button
                    type="button"
                    className="image-band-trigger"
                    onClick={() => {
                      setActiveIndex(idx + 1)
                      setLightboxOpen(true)
                    }}
                    aria-label={`Open fullscreen view of ${img.alt}`}
                  >
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </button>
                  {img.caption && <figcaption>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section case-study-details-section page-wrap">
          <div className="case-study-block" data-scroll="up">
            <SectionLabel number="04 / KEY FEATURES">CAPABILITIES</SectionLabel>
            <ul className="features-grid">
              {project.caseStudy.features.map((feature, idx) => (
                <li key={feature} className="feature-item">
                  <span className="feature-index">{String(idx + 1).padStart(2, '0')}</span>
                  <p>{feature}</p>
                </li>
              ))}
            </ul>
          </div>

          {project.caseStudy.patterns?.length > 0 && (
            <div className="case-study-block" data-scroll="up">
              <SectionLabel number="04B / DESIGN PATTERNS">SOFTWARE ENGINEERING</SectionLabel>
              <div className="challenges-grid">
                {project.caseStudy.patterns.map((pattern, idx) => (
                  <article
                    className="challenge-card"
                    key={pattern.title}
                    onPointerMove={event => updatePointerEffect(event, 3)}
                    onPointerLeave={resetPointerTilt}
                  >
                    <span className="challenge-index">// 0{idx + 1}</span>
                    <h3>{pattern.title}</h3>
                    <p>{pattern.description}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {project.caseStudy.roles?.length > 0 && (
            <div className="case-study-block" data-scroll="up">
              <SectionLabel number="04B / STAFF ROLES">ROLE-BASED ACCESS CONTROL</SectionLabel>
              <div className="challenges-grid">
                {project.caseStudy.roles.map((roleItem, idx) => (
                  <article
                    className="challenge-card"
                    key={roleItem.title}
                    onPointerMove={event => updatePointerEffect(event, 3)}
                    onPointerLeave={resetPointerTilt}
                  >
                    <span className="challenge-index">// 0{idx + 1}</span>
                    <h3>{roleItem.title}</h3>
                    <p>{roleItem.description}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="case-study-block case-study-challenges" data-scroll="up">
            <SectionLabel number="05 / CHALLENGES">ENGINEERING TRADEOFFS</SectionLabel>
            <div className="challenges-grid">
              {project.caseStudy.challenges.map((challenge, idx) => (
                <article
                  className="challenge-card"
                  key={challenge.title}
                  onPointerMove={event => updatePointerEffect(event, 3)}
                  onPointerLeave={resetPointerTilt}
                >
                  <span className="challenge-index">// 0{idx + 1}</span>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="case-study-block" data-scroll="up">
            <SectionLabel number="06 / RESULTS & LEARNINGS">OUTCOME</SectionLabel>
            <p className="case-study-prose">{project.caseStudy.results}</p>
          </div>
        </section>

        <section className="section project-neighbors-section page-wrap" aria-label="More projects">
          <SectionLabel number="NEXT / CONTINUE EXPLORING">MORE WORK</SectionLabel>
          <div className="neighbors-grid">
            {prevProject ? (
              <button
                type="button"
                className="neighbor-card neighbor-prev"
                onClick={() => navigate(`/projects/${prevProject.slug}`)}
                onPointerMove={event => updatePointerEffect(event, 3)}
                onPointerLeave={resetPointerTilt}
              >
                <span className="neighbor-kicker">
                  <ArrowLeft size={13} /> PREVIOUS PROJECT
                </span>
                <strong>{prevProject.title}</strong>
                <span className="neighbor-meta">{prevProject.category}</span>
              </button>
            ) : (
              <div className="neighbor-spacer" aria-hidden="true" />
            )}

            {nextProject ? (
              <button
                type="button"
                className="neighbor-card neighbor-next"
                onClick={() => navigate(`/projects/${nextProject.slug}`)}
                onPointerMove={event => updatePointerEffect(event, 3)}
                onPointerLeave={resetPointerTilt}
              >
                <span className="neighbor-kicker">
                  NEXT PROJECT <ArrowRight size={13} />
                </span>
                <strong>{nextProject.title}</strong>
                <span className="neighbor-meta">{nextProject.category}</span>
              </button>
            ) : (
              <div className="neighbor-spacer" aria-hidden="true" />
            )}
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />

      {lightboxOpen && currentImage && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          onClick={event => {
            if (event.target === event.currentTarget) setLightboxOpen(false)
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
          >
            <X size={18} />
          </button>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow-prev"
                onClick={goPrevImage}
                aria-label="Previous image"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow-next"
                onClick={goNextImage}
                aria-label="Next image"
              >
                <ArrowRight size={20} />
              </button>
            </>
          )}

          <figure className="lightbox-figure">
            <img src={currentImage.src} alt={currentImage.alt} />
            {currentImage.caption && (
              <figcaption>
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(images.length).padStart(2, '0')}
                </span>
                <span>{currentImage.caption}</span>
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </>
  )
}

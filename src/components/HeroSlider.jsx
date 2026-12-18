import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import gsap from 'gsap'
import { heroCategories } from '../data/heroCategories'
import './HeroSlider.css'

export default function HeroSlider({ openModal }) {
  const heroRef = useRef(null)
  const collageRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHoverPaused, setIsHoverPaused] = useState(false)

  const goToCategory = (index) => {
    setActiveIndex((current) => {
      if (index === current) return current
      return (index + heroCategories.length) % heroCategories.length
    })
  }

  useEffect(() => {
    if (isPaused || isHoverPaused) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroCategories.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [isPaused, isHoverPaused])

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.timeline({ delay: 0.2 })
        .from('.hero-collage-heading', { y: 28, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.hero-category-name', { scale: 0.94, opacity: 0, duration: 0.75, ease: 'power3.out' }, '-=0.45')
        .from('.hero-collage', { y: 70, opacity: 0, duration: 1.1, stagger: 0.04, ease: 'power3.out' }, '-=0.5')
        .from('.hero-collage-column', { y: 50, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' }, '-=0.75')
    }, heroRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-category-name',
        { y: 18, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }
      )
      gsap.fromTo(
        '.hero-collage .hero-art:not(.hero-collage-d)',
        { clipPath: 'inset(22% 0 22% 0)', scale: 1.12, opacity: 0 },
        {
          clipPath: 'inset(0% 0 0% 0)',
          scale: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.075,
          ease: 'power3.out',
        }
      )
      gsap.fromTo(
        '.hero-collage-d',
        { scale: 1.06, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 1.15, ease: 'power3.out' }
      )
    }, collageRef)

    return () => context.revert()
  }, [activeIndex])

  const activeCategory = heroCategories[activeIndex]
  const scrollToArtists = () => document.querySelector('#artists')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      className="spectrum-hero"
      id="home"
      ref={heroRef}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHoverPaused(false)
      }}
    >
      <div className="spectrum-hero-glow" />

      <div className="hero-collage-heading">
        <p>India&apos;s Leading Artist Booking Platform for All Events and Celebrations</p>
        <h1>
          Book a
          <span className="hero-category-slot">
            <AnimatePresence mode="wait">
              <Motion.span
                key={activeCategory.name}
                className="hero-category-name"
                initial={{ y: 32, opacity: 0, filter: 'blur(7px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: -28, opacity: 0, filter: 'blur(7px)' }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeCategory.name}
              </Motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <h2>For your Iconic Event</h2>
      </div>

      <div className="hero-collage" ref={collageRef} aria-label="Featured Spectrum artists">
        <div className="hero-collage-column hero-column-one">
          <Motion.div
            key={`column-one-${activeIndex}`}
            className="hero-art hero-art-tall hero-art-arch-top"
            initial={{ clipPath: 'inset(24% 0 24% 0)', scale: 1.12, opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0 0% 0)', scale: 1, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.02, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={activeCategory.images[0]} alt={`${activeCategory.name} performer`} />
          </Motion.div>
        </div>

        <div className="hero-collage-column hero-column-two">
          <Motion.div
            key={`column-two-top-${activeIndex}`}
            className="hero-art hero-art-small hero-art-arch-top"
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
            animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={activeCategory.images[1]} alt={`${activeCategory.name} performance`} />
          </Motion.div>
          <Motion.div
            key={`column-two-bottom-${activeIndex}`}
            className="hero-art hero-art-small hero-art-square"
            initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
            animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={activeCategory.images[2]} alt={`${activeCategory.name} event`} />
          </Motion.div>
        </div>

        <div className="hero-collage-column hero-column-three">
          <Motion.div
            key={`column-three-${activeIndex}`}
            className="hero-art hero-collage-d"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              key={activeCategory.video}
              autoPlay
              muted
              loop
              playsInline
              poster={activeCategory.images[3]}
              preload="auto"
              onLoadedData={(event) => event.currentTarget.play().catch(() => {})}
            >
              <source src={activeCategory.video} type="video/mp4" />
            </video>
          </Motion.div>
        </div>

        <div className="hero-collage-column hero-column-four">
          <Motion.div
            key={`column-four-top-${activeIndex}`}
            className="hero-art hero-art-small hero-art-arch-right"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
            animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={activeCategory.images[3]} alt={`${activeCategory.name} artist`} />
          </Motion.div>
          <Motion.div
            key={`column-four-bottom-${activeIndex}`}
            className="hero-art hero-art-small hero-art-square"
            initial={{ clipPath: 'inset(0 0 0 100%)', opacity: 0 }}
            animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={activeCategory.images[4]} alt={`${activeCategory.name} event entertainment`} />
          </Motion.div>
        </div>
      </div>

      <div className="hero-collage-actions">
        <button className="button button--gold" type="button" onClick={() => openModal('Artist booking')}>
          Book an Artist <ArrowUpRight size={17} />
        </button>
        <button className="button button--glass" type="button" onClick={scrollToArtists}>
          Explore Artists <ArrowUpRight size={17} />
        </button>
      </div>

      <div className="hero-category-dots" aria-label="Choose artist category">
        {heroCategories.map((category, index) => (
          <button
            key={category.name}
            type="button"
            className={index === activeIndex ? 'active' : ''}
            aria-label={`Show ${category.name}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => goToCategory(index)}
          >
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      <button
        className="hero-animation-toggle"
        type="button"
        aria-label={isPaused ? 'Play hero animation' : 'Pause hero animation'}
        aria-pressed={isPaused}
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {isPaused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </section>
  )
}

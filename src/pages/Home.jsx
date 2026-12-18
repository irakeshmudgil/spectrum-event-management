import { useEffect, useLayoutEffect, useState } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar'
import HeroSlider from '../components/HeroSlider'
import ArtistCategories from '../components/ArtistCategories'
import WhySpectrum from '../components/WhySpectrum'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

export default function Home() {
  const [modal, setModal] = useState(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray('.section-heading, .why-intro, .final-content').forEach((element) => {
        gsap.from(element, {
          y: 46,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 82%',
            once: true,
          },
        })
      })

      gsap.from('.category-card', {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.category-grid',
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.benefit', {
        y: 38,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.benefits-grid',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.to('.final-cta', {
        backgroundPositionY: '58%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.final-cta',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => context.revert()
  }, [])

  useEffect(() => {
    document.body.style.overflow = modal ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modal])

  return (
    <>
      <Navbar />
      <main>
        <HeroSlider openModal={setModal} />
        <ArtistCategories openModal={setModal} />
        <WhySpectrum />
        <FinalCTA openModal={setModal} />
      </main>
      <Footer openModal={setModal} />
      <AnimatePresence>
      {modal && (
        <Motion.div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setModal(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onMouseDown={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="modal-close" type="button" aria-label="Close" onClick={() => setModal(null)}><X size={20} /></button>
            <p className="eyebrow">Coming soon</p>
            <h2 id="modal-title">{modal}</h2>
            <p>We're preparing this experience for Spectrum. Leave your event plans for extraordinary talent to take the stage.</p>
            <button className="button button--dark" type="button" onClick={() => setModal(null)}>Continue Exploring</button>
          </Motion.div>
        </Motion.div>
      )}
      </AnimatePresence>
    </>
  )
}

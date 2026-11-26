import { useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollVelocity from './components/ScrollVelocity'
import SugarField from './components/SugarField'
import Film from './sections/Film'
import Welcome from './sections/Welcome'
import Season from './sections/Season'
import Shelves from './sections/Shelves'
import Chef from './sections/Chef'
import Bite from './sections/Bite'
import Visit from './sections/Visit'
import { ORDER_URL } from './content'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid ? 'bg-deep/90 backdrop-blur-md' : 'bg-gradient-to-b from-deep/70 to-transparent'}`}>
      <nav className="wrap flex h-20 items-center justify-between gap-4" aria-label="Main">
        <a href="#main" className="shrink-0 rounded-full"><img src="./assets/logo-wide.png" alt="Happy Snack home" className="w-40 md:w-48" /></a>
        <div className="flex items-center gap-8 font-medium">
          <a className="hidden hover:text-red lg:block" href="#season">Seasonal</a>
          <a className="hidden hover:text-red lg:block" href="#menu">Menu</a>
          <a className="hidden hover:text-red lg:block" href="#story">Our story</a>
          <a className="hidden hover:text-red lg:block" href="#visit">Visit</a>
          <a className="btn btn-red min-h-11! px-5! text-sm" href={ORDER_URL}>Order now</a>
        </div>
      </nav>
    </header>
  )
}

export default function App() {
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 60, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })

  useEffect(() => {
    const on = () => document.body.classList.toggle('paused', document.hidden)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded bg-cream px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Nav />
      <SugarField />
      <main id="main" tabIndex={-1}>
        <Film />
        <div className="h-display border-y border-cream/15 bg-canvas py-5 text-cream" aria-hidden="true">
          <ScrollVelocity texts={['Baked with love · Served with joy · From scratch every day ·']} velocity={40} className="font-display" fontSize="clamp(1.8rem, 3.6vw, 3.2rem)" />
        </div>
        <Welcome />
        <Season />
        <Shelves />
        <Chef />
        <Bite />
        <Visit />
      </main>
    </>
  )
}

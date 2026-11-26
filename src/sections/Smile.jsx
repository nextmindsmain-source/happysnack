import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/* The signature: the smile from the logo, drawn by the reader's scroll */
export default function Smile({ className = '' }) {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(ref.current.querySelectorAll('path'), { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: 'none', stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 92%', end: 'top 45%', scrub: 0.6 },
      })
    })
  }, { scope: ref })
  return (
    <svg ref={ref} className={className} viewBox="0 0 200 70" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
      <path d="M14 12 C48 70 152 70 186 12" pathLength="1" strokeDasharray="1" />
      <path d="M6 22 L24 6" pathLength="1" strokeDasharray="1" />
      <path d="M176 6 L194 22" pathLength="1" strokeDasharray="1" />
    </svg>
  )
}

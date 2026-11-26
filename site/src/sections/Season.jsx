import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEASON } from '../content'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Season() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth)
      gsap.to(track.current, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + distance(), pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1 },
      })
    })
  }, { scope: root })

  return (
    <section id="season" ref={root} className="flex flex-col justify-center overflow-hidden bg-deep py-20 lg:min-h-screen lg:pb-6 lg:pt-24">
      <div className="wrap mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker mb-3 text-red">Now showing</p>
          <h2 className="h-display text-[clamp(2.4rem,4.6vw,4.4rem)]">Here for a good time, not a long time.</h2>
        </div>
        <p className="max-w-[34ch] text-cream-soft">Our seasonal menu changes with the seasons. Catch it while you can.</p>
      </div>
      <div className="sprockets" aria-hidden="true" />
      <div ref={track} className="strip py-5">
        {SEASON.map((item, i) => (
          <figure key={item.img} className="zoom relative w-[72vw] max-w-[340px] shrink-0 overflow-hidden rounded-2xl bg-cherry lg:w-[min(320px,33vh)]">
            <img src={`./assets/${item.img}.webp`} alt={item.name} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep via-deep/85 to-transparent p-5 pt-20">
              <span className="kicker text-cream-soft">{String(i + 1).padStart(2, '0')} · {item.note}</span>
              <span className="h-display mt-2 block text-2xl">{item.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="sprockets" aria-hidden="true" />
      <div className="wrap mt-5">
        <a className="btn btn-red" href="https://happysnack.ca/product-category/all-products/seasonal-products/">Order seasonal treats</a>
      </div>
    </section>
  )
}

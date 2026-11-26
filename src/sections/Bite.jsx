import { useEffect, useRef, useState } from 'react'
import { ORDER_URL } from '../content'

/* Bite order: [x, y, radius] on a 200x200 cookie */
const BITES = [[182, 56, 30], [158, 28, 24], [190, 98, 26], [118, 12, 26], [172, 146, 28]]
const CHIPS = [[62, 70, 9], [104, 54, 7], [78, 128, 10], [128, 108, 8], [52, 108, 6], [112, 152, 7], [96, 94, 6], [140, 72, 6]]

export default function Bite() {
  const [eaten, setEaten] = useState(0)
  const holding = useRef(false)
  const amount = useRef(0)
  const raf = useRef(null)
  const done = eaten >= BITES.length

  const run = () => {
    if (raf.current) return
    let last = performance.now()
    const tick = (now) => {
      const dt = (now - last) / 1000
      last = now
      if (amount.current < 1) amount.current = Math.max(0, Math.min(1, amount.current + (holding.current ? dt / 1.8 : -dt)))
      setEaten(Math.floor(amount.current * BITES.length + 0.001))
      const moving = holding.current ? amount.current < 1 : amount.current > 0 && amount.current < 1
      raf.current = moving ? requestAnimationFrame(tick) : null
    }
    raf.current = requestAnimationFrame(tick)
  }
  const start = () => { holding.current = true; run() }
  const stop = () => { holding.current = false; run() }

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { amount.current = 1; setEaten(BITES.length) }
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <section className="bg-red py-24 text-center text-deep md:py-32">
      <div className="wrap flex flex-col items-center">
        <h2 className="h-display text-[clamp(2.6rem,6vw,5.6rem)]">Go on. Take a bite.</h2>
        <p className="mt-3 text-lg font-medium">Press and hold the cookie.</p>
        <button
          type="button" aria-label="Hold to take bites out of the cookie"
          className="my-10 touch-none select-none rounded-full transition-transform duration-300 active:scale-95"
          onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
          onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start() } }}
          onKeyUp={stop} onBlur={stop} onContextMenu={(e) => e.preventDefault()}
        >
          <svg viewBox="0 0 200 200" className="w-[min(320px,70vw)]">
            <mask id="bites">
              <rect x="-20" y="-20" width="240" height="240" fill="white" />
              {BITES.map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} fill="black" r={i < eaten ? r : 0} style={{ transition: 'r .25s cubic-bezier(.2,1.6,.4,1)' }} />
              ))}
            </mask>
            <g mask="url(#bites)">
              <circle cx="100" cy="100" r="92" fill="#f4eade" />
              {CHIPS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#5c0a0f" />)}
            </g>
          </svg>
        </button>
        <div aria-live="polite" className={`transition duration-700 ${done ? 'opacity-100' : 'translate-y-3 opacity-0'}`} inert={!done}>
          <p className="h-display text-3xl md:text-4xl">Good mood starts here.</p>
          <a className="btn mt-6 bg-deep text-cream" href={ORDER_URL}>Get the real thing</a>
        </div>
      </div>
    </section>
  )
}

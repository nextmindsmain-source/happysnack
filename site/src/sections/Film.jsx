import { useEffect, useRef } from 'react'
import { ORDER_URL, MAP_URL } from '../content'

// Keep identical to the media query in index.css
const GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
]
const VIDEO = './assets/hero-scrub.mp4'
const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t) }

const BANDS = [[0, 0.2], [0.24, 0.48], [0.52, 0.76], [0.8, 1]]

export default function Film() {
  const root = useRef(null)
  const stage = useRef(null)
  const video = useRef(null)
  const poster = useRef(null)

  useEffect(() => {
    const el = root.current, v = video.current
    const bands = [...el.querySelectorAll('.band')].map((node, i) => ({ node, range: BANDS[i], op: -1, k: -1 }))
    let raf = null, shown = 0, target = 0, last = 0, onScreen = true
    let busy = false, pending = null, on = false, loaded = false, url = null
    const loadStart = performance.now()
    const abort = new AbortController()

    const progress = () => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight))
    const seek = (t) => {
      if (!v.duration) return
      if (busy) { pending = t; return }
      if (Math.abs(v.currentTime - t) < 0.01) return
      busy = true
      v.currentTime = t
    }
    const paint = (p, now) => {
      bands.forEach((b, i) => {
        const [a, z] = b.range
        const f = Math.min(0.03, (z - a) / 3)
        const op = (i === 0 ? 1 : smooth(p, a, a + f)) * (i === bands.length - 1 ? 1 : 1 - smooth(p, z - f, z))
        let k = clamp((p - a) / Math.min(0.045, (z - a) * 0.35))
        if (i === 0) k = Math.max(k, clamp((now - loadStart - 200) / 1100))
        if (Math.abs(op - b.op) > 0.008) {
          b.op = op
          b.node.style.opacity = op.toFixed(3)
          b.node.toggleAttribute('data-off', op < 0.05)
        }
        if (Math.abs(k - b.k) > 0.008 || (k === 1 && b.k !== 1)) {
          b.k = k
          b.node.style.setProperty('--k', k.toFixed(3))
        }
      })
    }
    const tick = (now) => {
      const dt = Math.min(100, now - (last || now))
      last = now
      shown += (target - shown) * (1 - Math.pow(0.84, dt / 16.667))
      const resting = Math.abs(target - shown) < 0.0005 && now - loadStart > 1500
      if (resting) shown = target
      seek(shown * (v.duration || 0) * 0.999)
      paint(shown, now)
      raf = resting ? null : requestAnimationFrame(tick)
      if (resting) last = 0
    }
    const wake = () => { if (raf === null && onScreen && on) raf = requestAnimationFrame(tick) }
    const onScroll = () => { target = progress(); wake() }

    const onSeeked = () => { busy = false; if (pending !== null) { const t = pending; pending = null; seek(t) } }
    const onError = () => { busy = false; pending = null; stage.current.classList.remove('video-ready') }
    const onReady = () => { seek(progress() * v.duration * 0.999); stage.current.classList.add('video-ready') }
    v.addEventListener('seeked', onSeeked)
    v.addEventListener('error', onError)
    v.addEventListener('loadeddata', onReady)

    const load = async () => {
      if (loaded) return
      loaded = true
      poster.current.src = './assets/hero-poster.jpg'
      try {
        const res = await fetch(VIDEO, { signal: abort.signal, priority: 'low' })
        if (!res.ok) return
        url = URL.createObjectURL(await res.blob())
        v.src = url
        v.load()
      } catch { /* the still frame carries the page */ }
    }
    const apply = () => {
      const still = GATES.some((q) => matchMedia(q).matches)
      if (!still && !on) {
        on = true
        load()
        bands.forEach((b) => { b.op = -1; b.k = -1 })
        addEventListener('scroll', onScroll, { passive: true })
        addEventListener('resize', onScroll)
        target = shown = progress()
        wake()
      } else if (still && on) {
        on = false
        removeEventListener('scroll', onScroll)
        removeEventListener('resize', onScroll)
        cancelAnimationFrame(raf)
        raf = null
      }
    }
    const queries = GATES.map((q) => matchMedia(q))
    queries.forEach((q) => q.addEventListener('change', apply))
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) onScroll() })
    io.observe(el)
    apply()

    return () => {
      on = false
      abort.abort()
      io.disconnect()
      cancelAnimationFrame(raf)
      queries.forEach((q) => q.removeEventListener('change', apply))
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      v.removeEventListener('seeked', onSeeked)
      v.removeEventListener('error', onError)
      v.removeEventListener('loadeddata', onReady)
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  return (
    <>
      <section ref={root} className="film" aria-label="From scratch, a short film">
        <div ref={stage} className="film-stage">
          <img ref={poster} className="film-media" alt="" />
          <video ref={video} className="film-media film-video" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
          <div className="film-scrim" />

          <div className="band">
            <div className="wrap band-inner">
              <p className="rise kicker mb-5">Family bakery · St. Catharines, Ontario</p>
              <h1 className="rise h-display max-w-[760px] text-[clamp(3rem,7.4vw,7rem)]">Baked with love, served with joy.</h1>
              <p className="rise-2 mt-6 text-lg">Scroll to watch it come together.</p>
            </div>
          </div>
          <div className="band">
            <div className="wrap band-inner">
              <p className="rise h-display text-[clamp(3rem,7vw,6.5rem)]">From scratch.</p>
              <p className="rise-2 mt-4 max-w-[34ch] text-xl md:text-2xl">Everything is made with care, every single day.</p>
            </div>
          </div>
          <div className="band">
            <div className="wrap band-inner">
              <p className="rise h-display max-w-[640px] text-[clamp(2.4rem,5.4vw,5rem)]" style={{ '--from': '40px' }}>No shortcuts. No pre-mixes. No compromises.</p>
              <p className="rise-2 mt-5 text-xl">Real ingredients, real people.</p>
            </div>
          </div>
          <div className="band">
            <div className="wrap band-inner justify-center! pb-0!">
              <h2 className="rise h-display max-w-[560px] text-[clamp(2.8rem,5.6vw,5.4rem)]" style={{ '--from': '34px' }}>Made to make you feel good.</h2>
              <p className="rise-2 mt-5 text-xl">Simply, honestly, happily.</p>
              <div className="rise-2 mt-9 flex flex-wrap gap-4">
                <a className="btn btn-red" href={ORDER_URL}>Order now</a>
                <a className="btn btn-line" href={MAP_URL} target="_blank" rel="noreferrer">Visit the store</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="film-static min-h-[100svh] flex-col justify-end bg-cherry pb-10 pt-20" aria-label="Happy Snack">
        <img src="./assets/hero-mobile.webp" width="1100" height="638" alt="Raspberry key lime tart with piped cream, a lime wedge and a raspberry" className="mb-8 min-h-0 w-full flex-1 object-cover object-[60%_center] [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />
        <div className="wrap">
          <p className="kicker mb-4">Family bakery · St. Catharines</p>
          <p role="heading" aria-level="1" className="h-display text-[clamp(2.8rem,12vw,5rem)]">Baked with love, served with joy.</p>
          <p className="mt-4 max-w-[36ch] text-lg text-cream-soft">From scratch every single day. No shortcuts, no pre-mixes, no compromises.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-red" href={ORDER_URL}>Order now</a>
            <a className="btn btn-line" href={MAP_URL} target="_blank" rel="noreferrer">Visit the store</a>
          </div>
        </div>
      </section>
    </>
  )
}

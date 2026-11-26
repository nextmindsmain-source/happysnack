import SplitText from '../components/SplitText'
import { SHELVES } from '../content'

export default function Shelves() {
  return (
    <section id="menu" className="bg-cream py-24 text-ink md:py-36">
      <div className="wrap">
        <div className="text-center text-red-ink">
          <SplitText tag="h2" text="Satisfy your sweet tooth. Or your savoury side." splitType="words" delay={70} className="h-display max-w-[900px] pb-[0.12em] text-[clamp(2.4rem,4.8vw,4.6rem)]" />
        </div>
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {SHELVES.map((s, i) => (
            <li key={s.title} data-reveal className={i === 1 ? 'md:mt-16' : ''}>
              <a href={s.href} className="group block">
                <span className="zoom grid aspect-square place-items-center overflow-hidden rounded-full bg-cherry">
                  <img src={`./assets/shelf-${s.img}.webp`} alt={s.alt} className="h-full w-full object-cover" loading="lazy" />
                </span>
                <h3 className="h-display mt-7 text-center text-4xl text-red-ink">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-[34ch] text-center text-ink/80">{s.text}</p>
                <span className="kicker mt-5 block text-center underline decoration-red decoration-2 underline-offset-8 group-hover:text-red-ink">See {s.title.toLowerCase()}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

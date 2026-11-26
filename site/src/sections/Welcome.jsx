import SplitText from '../components/SplitText'
import Smile from './Smile'

export default function Welcome() {
  return (
    <section id="story-intro" className="bg-cream py-24 text-ink md:py-40">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
        <div>
          <Smile className="mb-8 w-32 text-red" />
          <div className="text-red-ink">
            <SplitText tag="h2" text={'Happier. Snackier. Back\u2011tomorrow\u2011ier.'} splitType="words" textAlign="left" delay={90} className="h-display pb-[0.12em] text-[clamp(2.2rem,4.6vw,4.5rem)]" />
          </div>
          <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">Happy Snack is a family-owned Canadian bakery where everything is made with care, from scratch, every single day.</p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink/80">What started as a love for baking grew into something you can taste. Rooted in family tradition and refined with professional training, every bite reflects real ingredients, real people and real passion.</p>
        </div>
        <figure className="relative" data-reveal>
          <div className="zoom overflow-hidden rounded-t-[999px] rounded-b-3xl">
            <img src="./assets/chef-kitchen.webp" alt="Chef Linda in a white chef jacket in the Happy Snack kitchen" className="aspect-[4/5] w-full object-cover object-[78%_center]" loading="lazy" />
          </div>
          <figcaption className="kicker mt-4 text-center text-ink/70">Chef Linda, in our kitchen</figcaption>
        </figure>
      </div>
    </section>
  )
}

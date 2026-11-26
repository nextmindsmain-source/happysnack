import SplitText from '../components/SplitText'
import { STORY } from '../content'

export default function Chef() {
  return (
    <section id="story" className="bg-canvas">
      <div className="relative">
        <img src="./assets/family.webp" alt="The Happy Snack family holding a basket of strawberries in a field" className="h-[78vh] w-full object-cover object-[center_22%]" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-0">
          <p className="kicker mb-3">Our story</p>
          <SplitText tag="h2" text="It started with leaves, clay and a toy kitchen." splitType="words" textAlign="left" delay={70} className="h-display max-w-[880px] pb-[0.12em] text-[clamp(2.4rem,5vw,4.8rem)]" />
        </div>
      </div>
      <div className="wrap grid gap-14 py-24 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="max-w-[48ch] text-xl leading-relaxed">As a child in Brazil, Linda made pretend food from whatever the backyard offered. Her grandmother cooked from scratch with fresh local ingredients, and her father brought lessons from restaurant kitchens. Those flavours never left.</p>
          <blockquote className="h-display mt-10 border-l-4 border-red pl-6 text-3xl font-medium leading-snug">“Baking and pastry is my passion. It is part of who I am.”</blockquote>
          <img src="./assets/chef-ottawa.webp" alt="Chef Linda in a chef hat beside a window overlooking Ottawa" className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover object-right" loading="lazy" />
        </div>
        <ol className="space-y-4">
          {STORY.map(([when, what]) => (
            <li key={when} data-reveal className="rounded-3xl bg-cherry p-7 md:p-9">
              <span className="h-display block text-4xl text-red">{when}</span>
              <span className="mt-2 block text-lg text-cream-soft">{what}</span>
            </li>
          ))}
          <li data-reveal className="rounded-3xl border border-cream/30 p-7 md:p-9">
            <span className="kicker text-red">The dream ahead</span>
            <span className="mt-3 block text-lg">One day, a bakery where 70% of the team are people with special needs, in a space built to be safe and well equipped for them.</span>
          </li>
        </ol>
      </div>
    </section>
  )
}

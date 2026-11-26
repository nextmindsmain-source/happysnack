import Magnet from '../components/Magnet'
import { EMAIL, FAQ, MAP_URL, ORDER_URL, PHONE, TEL } from '../content'

export default function Visit() {
  return (
    <>
      <section id="faq" className="bg-cream py-24 text-ink md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <h2 className="h-display text-[clamp(2.4rem,4.4vw,4.2rem)] text-red-ink">Before you order.</h2>
          <div className="divide-y divide-ink/20 border-y border-ink/20">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold">
                  {q}
                  <span aria-hidden="true" className="text-3xl font-normal text-red transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-lg text-ink/80">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="relative bg-cherry">
        <div className="wrap grid items-center gap-12 py-24 lg:grid-cols-2 md:py-32">
          <div>
            <p className="kicker mb-4 text-red">Visit us</p>
            <h2 className="h-display text-[clamp(2.8rem,6vw,5.8rem)]">Stop in. Slow down.</h2>
            <p className="mt-4 max-w-[40ch] text-xl text-cream-soft">Taste the difference that care makes.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnet padding={60} magnetStrength={4}><a className="btn btn-red" href={ORDER_URL}>Order now</a></Magnet>
              <a className="btn btn-line" href={TEL}>Call {PHONE}</a>
            </div>
            <dl className="mt-12 grid gap-8 sm:grid-cols-2">
              <div><dt className="kicker text-cream-soft">Address</dt><dd className="mt-2 text-lg"><a className="underline underline-offset-4" href={MAP_URL} target="_blank" rel="noreferrer">277 Welland Ave<br />St. Catharines, ON L2R 2P7</a></dd></div>
              <div><dt className="kicker text-cream-soft">Hours</dt><dd className="mt-2 text-lg">Monday to Saturday<br />10 am to 6 pm</dd></div>
              <div><dt className="kicker text-cream-soft">Email</dt><dd className="mt-2 text-lg"><a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
            </dl>
          </div>
          <img src="./assets/chef-table.webp" alt="Chef Linda smiling behind a table of tarts, pastries and sandwiches" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" data-reveal />
        </div>
      </section>

      <footer className="bg-deep py-14">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <img src="./assets/logo-wide.png" alt="Happy Snack" className="w-52" />
          <nav aria-label="Social and policies" className="flex flex-wrap gap-x-7 gap-y-3">
            <a href="https://www.instagram.com/happysnack.ca/">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61563178703197">Facebook</a>
            <a href="https://tiktok.com/@happysnack.ca">TikTok</a>
            <a href="https://happysnack.ca/refund-cancellation/">Cancellation and refunds</a>
          </nav>
          <p className="w-full text-sm text-cream-soft">© 2026 Happy Snack. The opening film and the three menu close-ups are AI generated from photos of our food. Seasonal and family photos are our own.</p>
        </div>
      </footer>
    </>
  )
}

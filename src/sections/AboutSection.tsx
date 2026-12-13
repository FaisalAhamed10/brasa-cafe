import { useRef } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { site } from '../config/site'
import Photo from '../components/Photo'

const MANIFESTO =
  'We believe great food is simple: honest ingredients, cooked the moment you order, served somewhere you will want to stay a little longer.'

const PILLARS = [
  { t: 'A passion for food', d: 'Every recipe is tasted, tweaked and re-tasted until it earns its place on the menu.' },
  { t: 'Fresh preparation', d: 'Sauces, patties and dough are prepared in our kitchen — nothing sits waiting under a lamp.' },
  { t: 'Quality ingredients', d: 'We choose produce for flavour first, and build each plate around it.' },
  { t: 'Your experience', d: 'Warm light, good music and a team that remembers how you like your shake.' },
]

export default function AboutSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    if (prefersReducedMotion()) return
    // Scroll-scrubbed word highlight on the manifesto
    const split = SplitText.create(q('.manifesto'), { type: 'words' })
    gsap.fromTo(split.words, { opacity: 0.14 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: q('.manifesto')[0], start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
    // Image reveals + parallax
    q('.about-img').forEach((el: Element, i: number) => {
      gsap.fromTo(el, { clipPath: 'inset(12% 12% 12% 12% round 2rem)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 1.75rem)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 35%', scrub: true },
      })
      gsap.to(el.querySelector('img'), { yPercent: i ? -12 : 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
    })
    gsap.from(q('.pillar'), { autoAlpha: 0, y: 40, stagger: 0.1, scrollTrigger: { trigger: q('.pillars')[0], start: 'top 80%', once: true } })
    return () => split.revert()
  }, { scope: root })

  return (
    <section ref={root} id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-char py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-8" id="story-title">Our Story</p>
        <p className="manifesto max-w-[22ch] font-serif text-[clamp(2.1rem,5.4vw,5.4rem)] leading-[1.04] text-cream">
          {MANIFESTO}
        </p>

        <div className="mt-20 grid grid-cols-1 gap-12 md:mt-32 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-6">
            <Photo id="1554118811-1e0d58224f24" alt="Inside the café: tables bathed in daylight" ratio={1.25} widths={[500, 800, 1100]}
              sizes="(max-width:768px) 92vw, 45vw" className="about-img aspect-[4/5] w-full rounded-[1.75rem]" />
            <Photo id="1556910103-1c02745aae4d" alt="Cooks preparing dishes in the kitchen" ratio={0.8} widths={[400, 700]}
              sizes="(max-width:768px) 60vw, 25vw"
              className="about-img absolute -bottom-10 -right-2 aspect-[5/4] w-[58%] rounded-[1.5rem] border-[6px] border-char md:-right-14 md:w-[52%]" />
          </div>

          <div className="flex flex-col justify-between md:col-span-5 md:col-start-8">
            <div className="space-y-5 text-lg leading-relaxed text-sand">
              {site.story.map((p, i) => <p key={i} className={i === 0 ? 'text-cream' : ''}>{p}</p>)}
            </div>
            <ul className="pillars mt-14 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <li key={p.t} className="pillar border-t border-cream/15 pt-5">
                  <span className="text-xs font-bold tracking-[0.25em] text-ember">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-2xl text-cream">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

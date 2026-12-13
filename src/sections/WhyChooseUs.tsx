import { useRef } from 'react'
import { ChefHat, Flame, HeartHandshake, Leaf, Armchair, type LucideIcon } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../animations/gsap'
import Photo from '../components/Photo'

const REASONS: { title: string; text: string; Icon: LucideIcon; photo: string; alt: string }[] = [
  { title: 'Fresh Ingredients', text: 'Produce chosen for flavour, prepped in-house every day. If it isn’t fresh, it doesn’t go on the plate.', Icon: Leaf, photo: '1600891964599-f61ba0e24092', alt: 'Fresh dishes spread across a table' },
  { title: 'Amazing Flavours', text: 'Smoke, char, acid and spice — every dish is built to hit hard and finish clean.', Icon: Flame, photo: '1565299624946-b28f40a0ae38', alt: 'Colourful pizza straight from the oven' },
  { title: 'Made Fresh to Order', text: 'Nothing sits under a heat lamp. Your burger meets the grill when you order it.', Icon: ChefHat, photo: '1577219491135-ce391730fb2c', alt: 'Chef preparing a dish in the kitchen' },
  { title: 'Great Ambience', text: 'Warm light, unhurried tables and a soundtrack worth staying for.', Icon: Armchair, photo: '1559925393-8be0ec4767c8', alt: 'Cosy café seating with warm lighting' },
  { title: 'Quality Service', text: 'A team that knows the menu inside out — and remembers how you like it.', Icon: HeartHandshake, photo: '1414235077428-338989a2e8c0', alt: 'Set restaurant table ready for guests' },
]

/** Desktop: pinned horizontal scroll. Mobile/tablet: a stacked editorial list. */
export default function WhyChooseUs() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const t = track.current!
      const distance = () => t.scrollWidth - window.innerWidth
      const tween = gsap.to(t, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + distance(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.utils.toArray<HTMLElement>('.why-card').forEach((card) => {
        gsap.from(card.querySelectorAll('.why-anim'), {
          autoAlpha: 0, y: 40, stagger: 0.08,
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 85%', toggleActions: 'play none none reverse' },
        })
        gsap.fromTo(card.querySelector('.why-icon'), { rotate: -90, scale: 0.4 }, {
          rotate: 0, scale: 1, ease: 'back.out(2)', duration: 1,
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 80%', toggleActions: 'play none none reverse' },
        })
        gsap.fromTo(card.querySelector('.why-img img'), { scale: 1.3 }, {
          scale: 1, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
    })
    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray<HTMLElement>('.why-card').forEach((card) => {
        gsap.from(card.querySelectorAll('.why-anim, .why-icon'), { autoAlpha: 0, y: 30, stagger: 0.08, scrollTrigger: { trigger: card, start: 'top 82%', once: true } })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} aria-labelledby="why-title" className="relative overflow-hidden bg-char py-24 lg:h-[100svh] lg:py-0">
      <div ref={track} className="flex flex-col gap-16 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-0">
        <div className="container-x lg:w-[46vw] lg:max-w-none lg:shrink-0 lg:pl-[max(3.5rem,6vw)] lg:pr-12">
          <p className="eyebrow mb-5">Why BRASA</p>
          <h2 id="why-title" className="display text-[clamp(3rem,7vw,7.4rem)]">Five reasons <span className="serif-i text-ember">to come</span> back.</h2>
          <p className="mt-6 hidden max-w-sm text-sand lg:block">Keep scrolling →</p>
        </div>
        {REASONS.map(({ title, text, Icon, photo, alt }, i) => (
          <article key={title} className="why-card container-x grid gap-6 lg:flex lg:h-[74svh] lg:w-[min(64vw,880px)] lg:max-w-none lg:shrink-0 lg:items-stretch lg:gap-8 lg:px-6">
            <div className="why-img relative overflow-hidden rounded-[1.75rem] lg:w-[52%] lg:shrink-0">
              <Photo id={photo} alt={alt} ratio={1.25} widths={[500, 800, 1100]} sizes="(max-width:1024px) 92vw, 34vw" className="aspect-[4/3] h-full w-full lg:aspect-auto" />
            </div>
            <div className="flex flex-col justify-between lg:py-4">
              <span className="why-anim display text-[6rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,234,217,0.3)] lg:text-[9rem]">0{i + 1}</span>
              <div>
                <span className="why-icon mb-6 grid h-16 w-16 place-items-center rounded-full bg-ember text-coal">
                  <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="why-anim display text-[clamp(2.2rem,3.6vw,3.6rem)] text-cream">{title}</h3>
                <p className="why-anim mt-4 max-w-sm leading-relaxed text-sand">{text}</p>
              </div>
            </div>
          </article>
        ))}
        <div className="hidden lg:block lg:w-[8vw] lg:shrink-0" />
      </div>
    </section>
  )
}

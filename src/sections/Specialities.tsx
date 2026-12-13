import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { getItem, specialities } from '../data/menuData'
import { site } from '../config/site'
import { useUI } from '../store'
import { useTilt } from '../hooks/useTilt'
import { scrollToTarget } from '../hooks/useLenis'
import Photo from '../components/Photo'
import SplitHeading from '../components/SplitHeading'

const LAYOUT = [
  { img: 'md:col-span-7', text: 'md:col-span-4 md:col-start-9', ratio: 1.12, offset: '' },
  { img: 'md:col-span-5 md:col-start-8 md:order-2', text: 'md:col-span-5 md:col-start-1 md:order-1', ratio: 1.3, offset: 'md:-mt-24' },
  { img: 'md:col-span-6 md:col-start-2', text: 'md:col-span-4 md:col-start-9', ratio: 0.95, offset: 'md:-mt-10' },
  { img: 'md:col-span-6 md:col-start-7 md:order-2', text: 'md:col-span-4 md:col-start-2 md:order-1', ratio: 1.2, offset: 'md:-mt-28' },
]

function Feature({ index }: { index: number }) {
  const spec = specialities[index]
  const item = getItem(spec.itemId)
  const layout = LAYOUT[index]
  const tiltRef = useRef<HTMLDivElement>(null)
  const setCategory = useUI((s) => s.setCategory)
  useTilt(tiltRef, 5)

  const explore = () => {
    setCategory(item.category)
    scrollToTarget('#menu')
  }

  return (
    <article className={`spec-row grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-6 ${layout.offset}`}>
      <div className={`${layout.img} [perspective:1000px]`}>
        <div ref={tiltRef} className="relative will-change-transform">
          <div className="spec-mask relative overflow-hidden rounded-[1.75rem] [clip-path:inset(0_0_0_0_round_1.75rem)]">
            <button type="button" onClick={explore} className="group block w-full text-left" data-cursor="Explore" aria-label={`Explore ${item.name} in the menu`}>
              <div className="spec-img">
                <Photo id={item.photo} alt={item.name} ratio={layout.ratio} widths={[480, 800, 1200]}
                  sizes="(max-width: 768px) 92vw, 50vw"
                  className="w-full transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                  style={{ aspectRatio: `1 / ${layout.ratio}` }} />
              </div>
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-coal/55 via-transparent to-transparent" />
            </button>
          </div>
          <span className="spec-label absolute -top-3 left-5 rounded-full bg-cream px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-coal shadow-xl md:left-auto md:right-6">
            {spec.tag}
          </span>
          <span className="spec-num display pointer-events-none absolute -bottom-6 right-4 text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,234,217,0.35)] md:-bottom-10 md:text-[9rem]">
            0{index + 1}
          </span>
        </div>
      </div>
      <div className={`${layout.text} spec-text`}>
        <p className="eyebrow mb-4">{spec.label}</p>
        <h3 className="display text-[clamp(2.4rem,4.6vw,4.4rem)] text-cream">{item.name}</h3>
        <p className="mt-4 max-w-sm leading-relaxed text-sand">{item.description}</p>
        <div className="mt-7 flex items-center gap-6">
          <span className="display text-3xl text-cream">
            <span className="mr-1 align-top font-sans text-sm font-bold text-ember">{site.currency}</span>{item.price}
          </span>
          <button type="button" onClick={explore}
            className="group inline-flex items-center gap-2 border-b border-cream/30 pb-1 text-sm font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:border-ember hover:text-ember">
            Explore
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Specialities() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.utils.toArray<HTMLElement>('.spec-row').forEach((row) => {
      const q = gsap.utils.selector(row)
      gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 80%', once: true } })
        .fromTo(q('.spec-mask'), { clipPath: 'inset(100% 0% 0% 0% round 1.75rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.75rem)', duration: 1.6, ease: 'expo.inOut' })
        .from(q('.spec-img'), { scale: 1.35, duration: 2, ease: 'expo.out' }, 0.2)
        .from(q('.spec-label'), { autoAlpha: 0, y: 20, rotate: -8, duration: 0.9, ease: 'back.out(2)' }, 0.9)
        .from(q('.spec-text > *'), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 1 }, 0.5)
      // drifting numerals
      gsap.to(q('.spec-num'), { yPercent: -40, ease: 'none', scrollTrigger: { trigger: row, scrub: true } })
    })
  }, { scope: root })

  return (
    <section ref={root} id="specialities" aria-labelledby="spec-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-col gap-6 md:mb-28 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5">Our Specialities</p>
            <SplitHeading as="h2" className="display text-[clamp(2.9rem,7.5vw,7.5rem)]">
              <span id="spec-title">Four plates <span className="serif-i text-ember">we live for.</span></span>
            </SplitHeading>
          </div>
          <p className="max-w-xs text-sand">The dishes guests come back for — each one cooked the moment you order it.</p>
        </div>
        <div className="flex flex-col gap-24 md:gap-10">
          {specialities.map((_, i) => <Feature key={i} index={i} />)}
        </div>
      </div>
    </section>
  )
}

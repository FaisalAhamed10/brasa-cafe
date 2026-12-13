import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap, SplitText, useGSAP, prefersReducedMotion, isFinePointer } from '../animations/gsap'
import { useUI } from '../store'
import { site } from '../config/site'
import { categories } from '../data/menuData'
import Photo from './Photo'
import MagneticButton from './MagneticButton'
import { useAnchorClick } from './Navbar'

const HeroScene = lazy(() => import('../three/HeroScene'))
const HERO_PHOTO = '1568901346375-23c9450c58cd'

function useWebGL() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      setOk(!!(c.getContext('webgl2') || c.getContext('webgl')))
    } catch { setOk(false) }
  }, [])
  return ok
}

export default function Hero() {
  const introDone = useUI((s) => s.introDone)
  const onAnchor = useAnchorClick()
  const root = useRef<HTMLElement>(null)
  const webgl = useWebGL()
  const [mobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const [show3D, setShow3D] = useState(false)

  // Mount the 3D layer only after the intro so it never competes with first paint.
  useEffect(() => {
    if (!introDone || !webgl || prefersReducedMotion()) return
    const id = window.setTimeout(() => setShow3D(true), 900)
    return () => window.clearTimeout(id)
  }, [introDone, webgl])

  // Intro timeline (after the preloader curtain)
  useGSAP(() => {
    if (!introDone) return
    const q = gsap.utils.selector(root)
    if (prefersReducedMotion()) { gsap.set(q('.hero-fade, .hero-title, .hero-visual'), { autoAlpha: 1 }); return }
    const split = SplitText.create(q('.hero-title'), { type: 'lines,chars', mask: 'lines', linesClass: 'split-line' })
    gsap.set(q('.hero-title'), { autoAlpha: 1 })
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(q('.hero-visual'), { scale: 1.25, autoAlpha: 0, rotate: -6 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 2.2 }, 0)
      .from(split.chars, { yPercent: 115, rotate: 8, stagger: 0.025, duration: 1.3 }, 0.15)
      .fromTo(q('.hero-fade'), { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.09, duration: 1.1 }, 0.7)
      .fromTo(q('.hero-glow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0.2)
    return () => split.revert()
  }, { dependencies: [introDone], scope: root })

  // Scroll-out parallax
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const q = gsap.utils.selector(root)
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      .to(q('.hero-visual-wrap'), { yPercent: 18, scale: 1.08, ease: 'none' }, 0)
      .to(q('.hero-copy'), { yPercent: -22, autoAlpha: 0.15, ease: 'none' }, 0)
      .to(q('.hero-3d'), { yPercent: -12, ease: 'none' }, 0)
  }, { scope: root })

  // Pointer parallax (desktop)
  useEffect(() => {
    const el = root.current
    if (!el || !isFinePointer() || prefersReducedMotion()) return
    const layers = [
      { el: el.querySelector('.hero-visual'), d: 26 },
      { el: el.querySelector('.hero-glow'), d: -50 },
      { el: el.querySelector('.hero-copy-inner'), d: -10 },
    ].filter((l): l is { el: Element; d: number } => !!l.el)
    const tos = layers.map((l) => ({
      x: gsap.quickTo(l.el, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(l.el, 'y', { duration: 1.2, ease: 'power3.out' }),
      d: l.d,
    }))
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      tos.forEach((t) => { t.x(nx * t.d); t.y(ny * t.d) })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <section ref={root} id="home" aria-label="Welcome to BRASA" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* cinematic light */}
      <div className="hero-glow invisible pointer-events-none absolute right-[-10%] top-[8%] -z-10 h-[90vmin] w-[90vmin] rounded-full bg-[radial-gradient(circle,rgba(255,91,31,0.28),rgba(255,91,31,0.06)_45%,transparent_70%)] blur-2xl max-md:left-1/2 max-md:right-auto max-md:top-[2%] max-md:-translate-x-1/2" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_40%,transparent,rgba(13,11,9,0.85)_70%)]" />

      {/* burger photograph, melted into the dark with a radial mask */}
      <div className="hero-visual-wrap pointer-events-none absolute -z-10 max-md:inset-x-0 max-md:top-[6svh] max-md:flex max-md:justify-center md:right-[-4vw] md:top-1/2 md:-translate-y-1/2">
        <div className="hero-visual invisible">
          <Photo
            id={HERO_PHOTO}
            alt="Flame-seared signature burger with melted cheese and fresh lettuce"
            ratio={1}
            widths={[640, 1100, 1500]}
            sizes="(max-width: 768px) 100vw, 55vw"
            priority
            critical
            q={75}
            className="aspect-square w-[104vw] max-w-[600px] bg-transparent [background:none] md:w-[min(60vw,96svh)] md:max-w-none"
            style={{
              WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 42%, transparent 69%)',
              maskImage: 'radial-gradient(circle at 50% 50%, #000 42%, transparent 69%)',
            }}
          />
        </div>
      </div>

      {/* floating 3D ingredients */}
      <div className="hero-3d pointer-events-none absolute inset-0 -z-[5]" aria-hidden="true">
        {show3D && <Suspense fallback={null}><HeroScene mobile={mobile} /></Suspense>}
      </div>

      <div className="hero-copy container-x relative flex flex-1 flex-col justify-end pb-32 pt-[44svh] md:justify-center md:pb-24 md:pt-32">
        <div className="hero-copy-inner max-w-[62rem]">
          <p className="hero-fade invisible eyebrow mb-5">{site.fullName}</p>
          <h1 className="hero-title invisible display text-[clamp(3.1rem,10.6vw,11.5rem)] text-cream [text-shadow:0_10px_60px_rgba(0,0,0,0.45)]">
            <span className="block">Cravings made</span>
            <span className="block">Unforgettable<span className="text-ember">.</span></span>
          </h1>
          <p className="hero-fade invisible mt-6 max-w-md text-base leading-relaxed text-sand sm:text-lg">
            Fresh ingredients. Bold flavours. <span className="serif-i text-xl text-cream sm:text-2xl">Unforgettable moments.</span>
          </p>
          <div className="hero-fade invisible mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton href="#menu" onClick={(e) => onAnchor(e, '#menu')} cursor="Menu" className="w-full sm:w-auto">
              Explore Our Menu <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#specialities" onClick={(e) => onAnchor(e, '#specialities')} variant="ghost" className="w-full sm:w-auto">
              Find Your Favourite
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* scroll cue + category ticker */}
      <div className="hero-fade invisible absolute bottom-0 inset-x-0">
        <div className="container-x mb-4 flex items-center justify-between">
          <a href="#specialities" onClick={(e) => onAnchor(e, '#specialities')} className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-sand" aria-label="Scroll to our specialities">
            <span className="relative grid h-11 w-7 place-items-start justify-center overflow-hidden rounded-full border border-cream/25 pt-2">
              <span className="h-2 w-[3px] animate-[scrollcue_1.8s_ease-in-out_infinite] rounded-full bg-ember" />
            </span>
            Scroll
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
          </a>
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.3em] text-muted sm:block">Made fresh to order</span>
        </div>
        <div className="overflow-hidden border-t border-cream/10 py-3" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {categories.map((c) => (
                  <span key={c.id + k} className="display flex items-center gap-6 px-6 text-xl text-cream/35">
                    {c.label}<span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(0);opacity:1}70%{transform:translateY(16px);opacity:0}100%{opacity:0}}`}</style>
    </section>
  )
}

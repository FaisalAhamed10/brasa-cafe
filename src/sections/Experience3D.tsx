import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from 'react-intersection-observer'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { categories } from '../data/menuData'
import { useUI } from '../store'
import { scrollToTarget } from '../hooks/useLenis'
import Photo from '../components/Photo'

const OrbitScene = lazy(() => import('../three/OrbitScene'))

class GLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

/** 2D parallax fallback built from the same real photographs (no WebGL / reduced motion). */
function FlatOrbit({ active }: { active: number }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative aspect-square w-[min(70vw,60svh)]">
        {categories.map((c, i) => {
          const off = (i - active + categories.length) % categories.length
          const a = (off / categories.length) * Math.PI * 2
          const front = off === 0
          return (
            <div key={c.id}
              className="absolute left-1/2 top-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-[#f3eee6] shadow-2xl transition-all duration-700"
              style={{
                transform: `translate(calc(-50% + ${Math.sin(a) * 120}%), calc(-50% + ${-Math.cos(a) * 25 + 20}%)) scale(${front ? 1.25 : 0.7})`,
                zIndex: front ? 10 : 5 - Math.round(Math.abs(Math.sin(a)) * 4),
                opacity: front ? 1 : 0.55,
              }}>
              <Photo id={c.photo} alt={c.label} ratio={1} widths={[300, 500]} sizes="30vw" className="h-full w-full rounded-full" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Experience3D() {
  const root = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const [active, setActive] = useState(0)
  const [mobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const [canGL, setCanGL] = useState(false)
  const setCategory = useUI((s) => s.setCategory)
  const { ref: nearRef, inView: near } = useInView({ rootMargin: '800px 0px', triggerOnce: true })

  useEffect(() => { setCanGL(supportsWebGL() && !prefersReducedMotion()) }, [])

  useGSAP(() => {
    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        progress.current = self.progress
        const idx = Math.round(self.progress * (categories.length - 1))
        setActive((prev) => (prev === idx ? prev : idx))
      },
    })
    if (!prefersReducedMotion()) {
      gsap.from('.orbit-intro > *', { autoAlpha: 0, y: 30, stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 60%', once: true } })
    }
    return () => st.kill()
  }, { scope: root })

  // Animate the big category name whenever the front plate changes
  const nameRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!nameRef.current || prefersReducedMotion()) return
    gsap.fromTo(nameRef.current.children, { yPercent: 105 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.02 })
  }, [active])

  const goToMenu = (i: number) => {
    setCategory(categories[i].id)
    scrollToTarget('#menu')
  }

  const cat = categories[active]
  return (
    <section ref={root} aria-labelledby="orbit-title" className="relative h-[260svh] md:h-[340svh]">
      <div ref={nearRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_55%,rgba(255,91,31,0.13),transparent_70%)]" />

        <div className="absolute inset-0">
          {canGL && near ? (
            <GLBoundary fallback={<FlatOrbit active={active} />}>
              <Suspense fallback={<div className="absolute inset-0 grid place-items-center text-xs uppercase tracking-[0.3em] text-muted">Plating up…</div>}>
                <OrbitScene progress={progress} onSelect={goToMenu} mobile={mobile} />
              </Suspense>
            </GLBoundary>
          ) : (
            <FlatOrbit active={active} />
          )}
        </div>

        {/* overlay copy */}
        <div className="pointer-events-none container-x relative flex h-full flex-col justify-between pb-8 pt-24 md:pb-12 md:pt-28">
          <div className="orbit-intro flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="eyebrow mb-3">The Flavour Orbit</p>
              <h2 id="orbit-title" className="display text-[clamp(2.2rem,5vw,4.6rem)]">Eight cravings. <span className="serif-i text-ember">One spin.</span></h2>
            </div>
            <p className="max-w-[17rem] text-sm text-sand">Scroll to turn the table. Tap a plate — or the button — to jump straight to that part of the menu.</p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.3em] text-muted" aria-live="polite">
                <span className="text-cream">{String(active + 1).padStart(2, '0')}</span> / {String(categories.length).padStart(2, '0')}
              </p>
              <div ref={nameRef} className="display flex overflow-hidden text-[clamp(3rem,11vw,10rem)] leading-[0.95] text-cream">
                {cat.label.split('').map((ch, i) => <span key={cat.id + i} className="inline-block">{ch}</span>)}
              </div>
              <p className="serif-i mt-1 text-xl text-sand md:text-2xl">{cat.blurb}</p>
            </div>
            <button type="button" onClick={() => goToMenu(active)} data-cursor="Menu"
              className="pointer-events-auto mb-2 hidden shrink-0 items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-bold text-cream backdrop-blur transition-colors hover:border-ember hover:bg-ember hover:text-coal sm:inline-flex">
              See {cat.label} <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          {/* progress rail */}
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-cream/10">
            <div className="h-full bg-ember transition-[width] duration-300" style={{ width: `${((active + 1) / categories.length) * 100}%` }} />
          </div>
        </div>
        <button type="button" onClick={() => goToMenu(active)}
          className="absolute bottom-10 right-5 z-10 inline-flex items-center gap-2 rounded-full bg-ember px-4 py-3 text-sm font-bold text-coal sm:hidden">
          See {cat.label} <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}

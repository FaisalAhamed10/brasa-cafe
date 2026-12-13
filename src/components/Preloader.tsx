import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { useUI } from '../store'
import { lockScroll } from '../hooks/useLenis'
import { FLAME_PATH } from './Logo'
import { categories } from '../data/menuData'

const SESSION_KEY = 'brasa-intro-seen'
const MIN_MS = 1900 // long enough to read as an intro, short enough not to annoy
const MAX_MS = 7000 // hard ceiling: the loader can never get stuck
const RING = 2 * Math.PI * 46

function alreadySeen() {
  try { return sessionStorage.getItem(SESSION_KEY) === '1' } catch { return false }
}

/** Waits for one critical <img>; resolves on load OR error so a failed photo never blocks. */
function waitForImg(img: HTMLImageElement) {
  return new Promise<void>((res) => {
    if (img.complete) return res()
    img.addEventListener('load', () => res(), { once: true })
    img.addEventListener('error', () => res(), { once: true })
  })
}

export default function Preloader() {
  const setIntroDone = useUI((s) => s.setIntroDone)
  const [skip] = useState(alreadySeen)
  const [gone, setGone] = useState(skip)
  const root = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<SVGCircleElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)

  // Returning visitors in the same session skip straight to the site.
  useLayoutEffect(() => {
    if (skip) setIntroDone()
  }, [skip, setIntroDone])

  useGSAP(() => {
    if (skip || !root.current) return
    lockScroll(true)
    const reduced = prefersReducedMotion()
    const q = gsap.utils.selector(root)
    const progress = { v: 0 }
    let target = 0
    const started = performance.now()

    // ---- Real progress: fonts + every critical image rendered under the loader ----
    const tasks: Promise<unknown>[] = [document.fonts?.ready ?? Promise.resolve()]
    // Wait a frame so the hero has mounted its critical images.
    const collect = () => {
      document.querySelectorAll<HTMLImageElement>('img[data-critical]').forEach((img) => tasks.push(waitForImg(img)))
      let done = 0
      tasks.forEach((t) => t.then(() => { done++; target = done / tasks.length }))
    }
    requestAnimationFrame(collect)
    const ceiling = window.setTimeout(() => { target = 1 }, MAX_MS)

    // ---- Intro choreography ----
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
    if (!reduced) {
      intro
        .fromTo(q('.pl-flame'), { strokeDashoffset: 260, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
        .to(q('.pl-flame'), { fillOpacity: 1, duration: 0.6 }, '-=0.3')
        .from(q('.pl-char'), { yPercent: 120, rotate: 6, stagger: 0.06, duration: 1.1 }, 0.35)
        .from(q('.pl-sub'), { autoAlpha: 0, y: 14, duration: 0.9 }, 0.9)
        .from(q('.pl-meta'), { autoAlpha: 0, duration: 0.8 }, 1)

      // embers drifting up
      q('.pl-ember').forEach((el: Element) => {
        gsap.set(el, { x: gsap.utils.random(-45, 45) + 'vw', y: gsap.utils.random(10, 55) + 'vh', scale: gsap.utils.random(0.4, 1.2) })
        gsap.to(el, {
          y: '-=' + gsap.utils.random(30, 60) + 'vh', x: '+=' + gsap.utils.random(-6, 6) + 'vw', autoAlpha: 0,
          duration: gsap.utils.random(3, 6), repeat: -1, delay: gsap.utils.random(0, 3), ease: 'sine.out',
        })
      })
    }

    // Cycle food words under the counter
    let wi = 0
    const cycle = window.setInterval(() => {
      if (!wordRef.current) return
      wi = (wi + 1) % categories.length
      gsap.fromTo(wordRef.current, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' })
      wordRef.current.textContent = categories[wi].label
    }, 420)

    // ---- Progress ticker: eases toward the measured target; caps at 99 until min time ----
    let finished = false
    const tick = () => {
      const elapsed = performance.now() - started
      const timeCap = Math.min(1, elapsed / MIN_MS)
      const goal = Math.min(target, timeCap)
      progress.v += (goal - progress.v) * 0.08
      if (goal >= 1 && progress.v > 0.995) progress.v = 1
      const pct = Math.round(progress.v * 100)
      if (countRef.current) countRef.current.textContent = String(pct).padStart(3, '0')
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - progress.v))
      if (progress.v === 1 && !finished) { finished = true; exit() }
    }
    gsap.ticker.add(tick)

    // ---- Exit: split-screen curtain ----
    function exit() {
      gsap.ticker.remove(tick)
      window.clearInterval(cycle)
      window.clearTimeout(ceiling)
      try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* private mode */ }
      const out = gsap.timeline({
        onComplete: () => { lockScroll(false); setGone(true) },
      })
      if (reduced) {
        out.call(setIntroDone).to(root.current, { autoAlpha: 0, duration: 0.4 })
        return
      }
      out
        .to(q('.pl-center'), { scale: 0.92, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, 0.15)
        .to(q('.pl-meta'), { autoAlpha: 0, duration: 0.4 }, 0.15)
        .fromTo(q('.pl-seam'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'expo.inOut' }, 0.45)
        .call(setIntroDone, [], 1.05)
        .to(q('.pl-top'), { yPercent: -100, duration: 1.25, ease: 'expo.inOut' }, 1.05)
        .to(q('.pl-bottom'), { yPercent: 100, duration: 1.25, ease: 'expo.inOut' }, 1.05)
        .to(q('.pl-seam'), { autoAlpha: 0, duration: 0.4 }, 1.15)
    }

    return () => {
      gsap.ticker.remove(tick)
      window.clearInterval(cycle)
      window.clearTimeout(ceiling)
    }
  }, { scope: root })

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[150]" role="status" aria-live="polite" aria-label="Loading BRASA">
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 bg-coal" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 bg-coal" />
      <div className="pl-seam absolute left-0 top-1/2 h-px w-full origin-center scale-x-0 bg-ember" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 22 }).map((_, i) => (
          <span key={i} className="pl-ember absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-ember opacity-70 blur-[0.5px]" />
        ))}
      </div>

      <div className="pl-center absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <div className="relative h-28 w-28 sm:h-32 sm:w-32">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" className="text-cream/10" />
              <circle ref={ringRef} cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.4"
                strokeLinecap="round" className="text-ember" style={{ strokeDasharray: RING, strokeDashoffset: RING }} />
            </svg>
            <svg viewBox="0 0 64 64" className="absolute inset-[26%]">
              <path className="pl-flame" d={FLAME_PATH} fill="#ff5b1f" stroke="#ff5b1f" strokeWidth="1.2"
                style={{ strokeDasharray: 260, strokeDashoffset: 260, fillOpacity: 0 }} />
            </svg>
          </div>
          <div className="mt-7 flex overflow-hidden display text-[clamp(3.5rem,14vw,8rem)] leading-[0.95] tracking-[0.06em]" aria-hidden="true">
            {'BRASA'.split('').map((c, i) => <span key={i} className="pl-char inline-block">{c}</span>)}
          </div>
          <p className="pl-sub serif-i mt-2 text-xl text-sand sm:text-2xl">Café &amp; Kitchen</p>
        </div>
      </div>

      <div className="pl-meta absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-6 text-xs uppercase tracking-[0.25em] text-muted sm:px-10 sm:pb-10">
        <span className="flex h-4 items-center overflow-hidden">
          <span>Now preparing&nbsp;</span>
          <span ref={wordRef} className="inline-block text-cream">{categories[0].label}</span>
        </span>
        <span className="display text-5xl tracking-normal text-cream sm:text-7xl"><span ref={countRef}>000</span><span className="text-ember">%</span></span>
      </div>
    </div>
  )
}

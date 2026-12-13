import { useEffect, useRef, useState } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../animations/gsap'

/** Desktop-only cursor: a dot plus a lagging ring that grows and shows a label on [data-cursor]. */
export default function CustomCursor() {
  const [enabled] = useState(() => isFinePointer() && !prefersReducedMotion())
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    let shown = false
    const move = (e: PointerEvent) => {
      if (!shown) { gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 }); shown = true }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button, [role="button"], input, textarea, select')
      const text = t?.dataset.cursor ?? ''
      setLabel(text)
      gsap.to(ring.current, { scale: t ? (text ? 2.6 : 1.7) : 1, duration: 0.45, ease: 'expo.out' })
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.3 })
    }
    const leave = () => { gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 }); shown = false }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200] -ml-1 -mt-1 h-2 w-2 rounded-full bg-ember opacity-0" />
      <div ref={ring} aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[199] -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full border border-cream/50 opacity-0 mix-blend-difference">
        <span className="text-[5px] font-bold uppercase tracking-[0.2em] text-cream">{label}</span>
      </div>
    </>
  )
}

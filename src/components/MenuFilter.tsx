import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { categories, type CategoryId } from '../data/menuData'

interface Props { active: CategoryId; onChange: (c: CategoryId) => void }

/** Category tabs: arrow keys move between tabs (WAI-ARIA tabs pattern). */
export default function MenuFilter({ active, onChange }: Props) {
  const list = useRef<HTMLDivElement>(null)

  // keep the active pill in view on small screens
  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    const box = list.current
    if (el && box) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length
    onChange(categories[next].id)
    list.current?.querySelector<HTMLElement>(`[data-id="${categories[next].id}"]`)?.focus()
  }

  return (
    <div ref={list} role="tablist" aria-label="Menu categories"
      className="no-scrollbar -mx-[clamp(1.1rem,4vw,3.5rem)] flex gap-2 overflow-x-auto px-[clamp(1.1rem,4vw,3.5rem)] pb-2 md:mx-0 md:flex-wrap md:px-0">
      {categories.map((c, i) => {
        const on = c.id === active
        return (
          <button key={c.id} type="button" role="tab" data-id={c.id} aria-selected={on} aria-controls="menu-grid"
            tabIndex={on ? 0 : -1} onClick={() => onChange(c.id)} onKeyDown={(e) => onKey(e, i)}
            className={`relative shrink-0 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${on ? 'text-coal' : 'text-cream/70 hover:text-cream'}`}>
            {on && <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-ember" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            {!on && <span className="absolute inset-0 rounded-full border border-cream/15" />}
            <span className="relative">{c.label}</span>
          </button>
        )
      })}
    </div>
  )
}

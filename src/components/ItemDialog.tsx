import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { MenuItem } from '../data/menuData'
import { categories } from '../data/menuData'
import { site } from '../config/site'
import { lockScroll } from '../hooks/useLenis'
import Photo from './Photo'
import { VegBadge } from './FoodCard'
import { WhatsAppIcon } from './SocialIcons'

export default function ItemDialog({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); lockScroll(false); prev?.focus() }
  }, [onClose])

  const cat = categories.find((c) => c.id === item.category)
  const waText = encodeURIComponent(`Hi! I'd like to order: ${item.name}`)

  return (
    <motion.div className="fixed inset-0 z-[120] flex items-end justify-center bg-coal/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="item-title" onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[1.75rem] border border-cream/10 bg-char sm:rounded-[1.75rem] md:grid-cols-2"
        initial={{ y: 60, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} data-lenis-prevent>
        <Photo id={item.photo} alt={item.name} ratio={1} widths={[500, 900]} sizes="(max-width:768px) 100vw, 450px" className="aspect-[4/3] w-full md:aspect-auto md:h-full" />
        <div className="flex flex-col p-6 sm:p-9">
          <p className="eyebrow mb-4">{cat?.label}</p>
          <h3 id="item-title" className="display text-[clamp(2.2rem,4vw,3.4rem)] text-cream">{item.name}</h3>
          <div className="mt-4 flex items-center gap-4">
            <VegBadge veg={item.veg} />
            {item.bestseller && <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ember">Bestseller</span>}
          </div>
          <p className="mt-6 leading-relaxed text-sand">{item.details}</p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <span className="display text-4xl text-cream"><span className="mr-1 align-top font-sans text-sm font-bold text-ember">{site.currency}</span>{item.price}</span>
            {site.whatsapp ? (
              <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
              </a>
            ) : (
              <span className="text-sm text-muted">Order at the counter</span>
            )}
          </div>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details"
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-coal/70 text-cream backdrop-blur transition-colors hover:bg-ember hover:text-coal">
          <X className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  )
}

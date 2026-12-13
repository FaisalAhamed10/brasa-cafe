import { forwardRef, useRef } from 'react'
import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import type { MenuItem } from '../data/menuData'
import { site } from '../config/site'
import { useTilt } from '../hooks/useTilt'
import Photo from './Photo'

export function VegBadge({ veg }: { veg: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${veg ? 'text-veg' : 'text-nonveg'}`}>
      <span className={`veg-mark ${veg ? '' : 'nonveg-mark'}`} aria-hidden="true" />
      {veg ? 'Veg' : 'Non-veg'}
    </span>
  )
}

interface Props { item: MenuItem; index: number; onOpen: (item: MenuItem) => void }

const FoodCard = forwardRef<HTMLDivElement, Props>(function FoodCard({ item, index, onOpen }, ref) {
  const tilt = useRef<HTMLDivElement>(null)
  useTilt(tilt, 6)
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, y: -20, filter: 'blur(6px)', transition: { duration: 0.3 } }}
      className="[perspective:1000px]"
    >
      <div ref={tilt} className="group relative h-full will-change-transform">
        <button type="button" onClick={() => onOpen(item)} data-cursor="View"
          aria-label={`View details for ${item.name}`}
          className="flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-cream/10 bg-ash/60 text-left transition-colors duration-500 hover:border-ember/40">
          <div className="relative overflow-hidden">
            <Photo id={item.photo} alt={item.name} ratio={0.8} widths={[400, 640, 900]}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 23vw"
              className="aspect-[5/4] w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-t from-coal/70 via-transparent to-transparent" />
            {item.bestseller && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ember px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-coal">
                <Flame className="h-3 w-3" aria-hidden="true" /> Bestseller
              </span>
            )}
            <span className="absolute bottom-3 right-3 translate-y-3 rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-coal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              View details
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-3">
              <VegBadge veg={item.veg} />
              <span className="display text-2xl text-cream"><span className="mr-0.5 font-sans text-xs font-bold text-ember">{site.currency}</span>{item.price}</span>
            </div>
            <h3 className="mt-3 font-serif text-[1.7rem] leading-[1.05] text-cream transition-colors duration-300 group-hover:text-ember">{item.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </div>
        </button>
      </div>
    </motion.div>
  )
})

export default FoodCard

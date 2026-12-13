import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { menu, categories, type MenuItem } from '../data/menuData'
import { useUI } from '../store'
import MenuFilter from '../components/MenuFilter'
import FoodCard from '../components/FoodCard'
import ItemDialog from '../components/ItemDialog'
import SplitHeading from '../components/SplitHeading'

export default function MenuSection() {
  const active = useUI((s) => s.activeCategory)
  const setCategory = useUI((s) => s.setCategory)
  const [open, setOpen] = useState<MenuItem | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const items = menu.filter((m) => m.category === active)
  const cat = categories.find((c) => c.id === active)!

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5">The Menu</p>
            <SplitHeading as="h2" className="display text-[clamp(2.9rem,8vw,8rem)]">
              <span id="menu-title">Pick your <span className="serif-i text-ember">craving.</span></span>
            </SplitHeading>
          </div>
          <p className="text-sand md:col-span-4">
            Eight sections, all cooked to order. Tap any dish for the full description.
          </p>
        </div>

        <div className="sticky top-[78px] z-20 -mx-2 mb-10 rounded-full bg-coal/80 px-2 py-2 backdrop-blur-xl md:static md:bg-transparent md:p-0 md:backdrop-blur-none">
          <MenuFilter active={active} onChange={setCategory} />
        </div>

        <div className="mb-6 flex items-baseline justify-between border-b border-cream/10 pb-4">
          <h3 className="font-serif text-2xl text-cream md:text-3xl">{cat.label} <span className="serif-i text-muted">— {cat.blurb}</span></h3>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">{items.length} dishes</span>
        </div>

        <div id="menu-grid" role="tabpanel" aria-label={`${cat.label} dishes`}
          className="grid min-h-[420px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => <FoodCard key={item.id} item={item} index={i} onOpen={setOpen} />)}
          </AnimatePresence>
        </div>
        <p className="mt-8 text-xs text-muted">Sample menu and prices shown for illustration. Please tell our team about any allergies before you order.</p>
      </div>
      <AnimatePresence>{open && <ItemDialog key={open.id} item={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}

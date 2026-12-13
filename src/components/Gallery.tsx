import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/galleryData'
import { unsplash } from '../lib/image'
import { lockScroll } from '../hooks/useLenis'

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const img = gallery[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeRef.current?.focus()
    return () => { lockScroll(false); prev?.focus() }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={`Photo: ${img.alt}`}
      className="fixed inset-0 z-[120] flex flex-col bg-coal/95 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1)
        touchX.current = null
      }}>
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="font-mono text-xs tracking-[0.3em] text-muted"><span className="text-cream">{String(index + 1).padStart(2, '0')}</span> / {String(gallery.length).padStart(2, '0')}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery"
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-ember hover:text-coal"><X className="h-5 w-5" /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={onClose}>
        <AnimatePresence mode="wait">
          <motion.img key={img.id} src={unsplash(img.id, 1200, undefined, 78)} alt={img.alt}
            srcSet={`${unsplash(img.id, 800, undefined, 75)} 800w, ${unsplash(img.id, 1200, undefined, 78)} 1200w, ${unsplash(img.id, 1800, undefined, 78)} 1800w`}
            sizes="(max-width: 768px) 95vw, 80vw"
            style={{ backgroundImage: `url(${unsplash(img.id, 600, Math.round(600 * img.ratio), 70)})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78svh] max-w-full rounded-2xl object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} />
        </AnimatePresence>
        {[-1, 1].map((d) => (
          <button key={d} type="button" onClick={(e) => { e.stopPropagation(); onStep(d) }} aria-label={d < 0 ? 'Previous photo' : 'Next photo'}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-ember hover:text-coal sm:grid ${d < 0 ? 'left-5' : 'right-5'}`}>
            {d < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        ))}
      </div>
      <p className="pb-6 text-center text-sm text-sand"><span className="eyebrow mr-3 before:hidden">{img.label}</span>{img.alt}</p>
    </motion.div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {gallery.map((g, i) => (
          <li key={g.id} className="gal-item mb-3 break-inside-avoid sm:mb-4">
            <button type="button" onClick={() => setOpen(i)} data-cursor="Open" aria-label={`Open photo: ${g.alt}`}
              className="group relative block w-full overflow-hidden rounded-[1.25rem]">
              <img src={unsplash(g.id, 600, Math.round(600 * g.ratio), 70)}
                srcSet={`${unsplash(g.id, 400, Math.round(400 * g.ratio), 70)} 400w, ${unsplash(g.id, 600, Math.round(600 * g.ratio), 70)} 600w, ${unsplash(g.id, 900, Math.round(900 * g.ratio), 70)} 900w`}
                sizes="(max-width:768px) 46vw, (max-width:1024px) 31vw, 23vw"
                alt={g.alt} width={600} height={Math.round(600 * g.ratio)} loading="lazy" decoding="async"
                className="photo-fallback block h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-coal/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-4 translate-y-2 text-xs font-bold uppercase tracking-[0.2em] text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </>
  )
}

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../animations/gsap'
import Gallery from '../components/Gallery'
import SplitHeading from '../components/SplitHeading'

export default function GallerySection() {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.set('.gal-item', { autoAlpha: 0, y: 60 })
    ScrollTrigger.batch('.gal-item', {
      start: 'top 92%', once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.09, duration: 1.1, overwrite: true }),
    })
  }, { scope: root })

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5">Gallery</p>
            <SplitHeading as="h2" className="display text-[clamp(2.9rem,8vw,8rem)]">
              <span id="gallery-title">Eat with <span className="serif-i text-ember">your eyes.</span></span>
            </SplitHeading>
          </div>
          <p className="max-w-xs text-sand">Burgers, pizza, pasta, mojitos, shakes — and the room you’ll enjoy them in. Tap any photo to open it.</p>
        </div>
        <Gallery />
      </div>
    </section>
  )
}

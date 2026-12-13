import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import 'swiper/css'
import SplitHeading from '../components/SplitHeading'

/**
 * SAMPLE CONTENT — these are placeholders, not real reviews.
 * Replace with genuine guest testimonials (with permission) before launch.
 */
const SAMPLE_REVIEWS = [
  { name: 'Sample Guest', note: 'Sample review', rating: 5, quote: 'The signature burger was properly smoky and the fries stayed crisp till the last one.' },
  { name: 'Sample Guest', note: 'Sample review', rating: 5, quote: 'Came for a mojito, stayed for the carbonara. Lovely, unhurried evening.' },
  { name: 'Sample Guest', note: 'Sample review', rating: 4, quote: 'Thick cookies & cream shake and a warm, friendly team. We will be back.' },
  { name: 'Sample Guest', note: 'Sample review', rating: 5, quote: 'Margherita with a blistered crust and bright sauce — simple and spot on.' },
  { name: 'Sample Guest', note: 'Sample review', rating: 5, quote: 'Great music, soft lighting and the loaded nachos were perfect for sharing.' },
]

export default function Testimonials() {
  const prev = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  return (
    <section aria-labelledby="reviews-title" className="testimonials relative overflow-hidden bg-char py-28 md:py-40">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5">Guest Words</p>
            <SplitHeading as="h2" className="display text-[clamp(2.9rem,7.5vw,7.5rem)]">
              <span id="reviews-title">Said <span className="serif-i text-ember">between bites.</span></span>
            </SplitHeading>
            <p className="mt-4 inline-flex rounded-full border border-cream/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              Sample testimonials — real guest reviews coming soon
            </p>
          </div>
          <div className="flex gap-3">
            <button ref={prev} type="button" aria-label="Previous review" className="grid h-14 w-14 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-ember hover:text-coal disabled:opacity-30"><ArrowLeft className="h-5 w-5" /></button>
            <button ref={next} type="button" aria-label="Next review" className="grid h-14 w-14 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-ember hover:text-coal disabled:opacity-30"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Keyboard, A11y]}
          onBeforeInit={(s) => {
            if (typeof s.params.navigation === 'object') { s.params.navigation.prevEl = prev.current; s.params.navigation.nextEl = next.current }
          }}
          navigation={{ prevEl: prev.current, nextEl: next.current }}
          pagination={{ type: 'progressbar', el: '.reviews-progress' }}
          keyboard={{ enabled: true }}
          grabCursor
          spaceBetween={20}
          slidesPerView={1.08}
          breakpoints={{ 640: { slidesPerView: 1.6 }, 1024: { slidesPerView: 2.4, spaceBetween: 24 }, 1440: { slidesPerView: 3.1 } }}
        >
          {SAMPLE_REVIEWS.map((r, i) => (
            <SwiperSlide key={i}>
              <figure className="flex h-full min-h-[320px] flex-col justify-between rounded-[1.75rem] border border-cream/10 bg-ash/50 p-7 sm:p-9" data-cursor="Drag">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className={`h-4 w-4 ${s < r.rating ? 'fill-ember text-ember' : 'text-smoke'}`} aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{r.note}</span>
                  </div>
                  <blockquote className="mt-7 font-serif text-[1.65rem] leading-[1.2] text-cream">“{r.quote}”</blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/15 font-bold text-ember" aria-hidden="true">SG</span>
                  <span className="text-sm font-bold text-cream">{r.name}</span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="reviews-progress relative mt-10 h-[2px] w-full overflow-hidden bg-cream/10 [&_.swiper-pagination-progressbar-fill]:absolute [&_.swiper-pagination-progressbar-fill]:inset-0 [&_.swiper-pagination-progressbar-fill]:origin-left [&_.swiper-pagination-progressbar-fill]:bg-ember" />
      </div>
    </section>
  )
}

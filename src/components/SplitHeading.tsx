import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../animations/gsap'

interface Props {
  as?: ElementType
  className?: string
  children: ReactNode
  /** 'lines' slides whole lines, 'words' staggers word by word, 'chars' letter by letter. */
  by?: 'lines' | 'words' | 'chars'
  start?: string
  delay?: number
}

/** Masked SplitText reveal, triggered once on scroll. Re-splits on resize/font load. */
export default function SplitHeading({ as: Tag = 'h2', className = '', children, by = 'words', start = 'top 85%', delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const split = SplitText.create(el, {
      type: by === 'chars' ? 'lines,words,chars' : 'lines,words',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        const targets = by === 'chars' ? self.chars : by === 'words' ? self.words : self.lines
        return gsap.from(targets, {
          yPercent: 115,
          rotate: by === 'lines' ? 0 : 4,
          duration: 1.2,
          delay,
          stagger: by === 'chars' ? 0.018 : by === 'words' ? 0.06 : 0.12,
          scrollTrigger: { trigger: el, start, once: true },
        })
      },
    })
    return () => split.revert()
  }, { scope: ref })
  return <Tag ref={ref} className={className}>{children}</Tag>
}

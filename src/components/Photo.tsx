import { useState, type CSSProperties } from 'react'
import { srcSet, unsplash } from '../lib/image'

interface Props {
  id: string
  alt: string
  /** height / width of the crop. Omit for natural ratio. */
  ratio?: number
  widths?: number[]
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  critical?: boolean
  style?: CSSProperties
  q?: number
}

/**
 * Responsive Unsplash photo with lazy loading, explicit dimensions (no CLS) and a
 * graceful fallback if the CDN ever fails — never a broken-image icon.
 */
export default function Photo({
  id, alt, ratio, widths = [400, 700, 1000, 1400], sizes = '100vw',
  className = '', imgClassName = '', priority = false, critical = false, style, q,
}: Props) {
  const [failed, setFailed] = useState(false)
  const w = widths[Math.min(1, widths.length - 1)]
  const h = ratio ? Math.round(w * ratio) : undefined
  return (
    <div className={`relative overflow-hidden photo-fallback ${className}`} style={style}>
      {failed ? (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-muted">
          {alt}
        </div>
      ) : (
        <img
          src={unsplash(id, w, h, q)}
          srcSet={srcSet(id, widths, ratio, q)}
          sizes={sizes}
          alt={alt}
          width={w}
          height={h ?? Math.round(w * 0.75)}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          data-critical={critical ? '' : undefined}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}

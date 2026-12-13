import { useRef, type ReactNode, type MouseEventHandler } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

interface Props {
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  variant?: 'primary' | 'ghost'
  className?: string
  cursor?: string
  ariaLabel?: string
  type?: 'button' | 'submit'
  external?: boolean
}

export default function MagneticButton({ children, href, onClick, variant = 'primary', className = '', cursor, ariaLabel, type = 'button', external }: Props) {
  const wrap = useRef<HTMLSpanElement>(null)
  useMagnetic(wrap, 0.3)
  const cls = `btn btn-${variant} ${className}`
  return (
    <span ref={wrap} className="inline-flex will-change-transform">
      {href ? (
        <a href={href} onClick={onClick} className={cls} data-cursor={cursor} aria-label={ariaLabel}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={cls} data-cursor={cursor} aria-label={ariaLabel}>
          {children}
        </button>
      )}
    </span>
  )
}

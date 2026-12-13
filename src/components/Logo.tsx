interface Props { className?: string; withMark?: boolean }

export const FLAME_PATH =
  'M32 6c4.5 10 15 15.5 15 30a15 15 0 0 1-30 0c0-7.6 4.2-12.2 7.6-15.2 0 5.6 2.2 8.8 5.4 9.8C27.8 22 29.8 14 32 6z'

export function FlameMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d={FLAME_PATH} fill="currentColor" />
    </svg>
  )
}

export default function Logo({ className = '', withMark = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {withMark && <FlameMark className="h-[1.05em] w-[1.05em] text-ember" />}
      <span className="display text-[1.55em] leading-none tracking-[0.04em]">BRASA</span>
    </span>
  )
}

/**
 * Unsplash CDN helpers. `auto=format` lets the CDN serve AVIF/WebP to browsers
 * that support it; `fit=crop` + explicit w/h keeps every request sized to its slot.
 */
const BASE = 'https://images.unsplash.com/photo-'

export function unsplash(id: string, w: number, h?: number, q = 72): string {
  return `${BASE}${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`
}

/** Build a srcset for a photo. `ratio` = height / width (omit to keep natural ratio). */
export function srcSet(id: string, widths: number[], ratio?: number, q = 72): string {
  return widths
    .map((w) => `${unsplash(id, w, ratio ? Math.round(w * ratio) : undefined, q)} ${w}w`)
    .join(', ')
}

/** Preload an image URL; resolves either way so loaders never hang on a failed asset. */
export function preloadImage(src: string, timeout = 8000): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image()
    const t = window.setTimeout(() => resolve(false), timeout)
    img.onload = () => { window.clearTimeout(t); resolve(true) }
    img.onerror = () => { window.clearTimeout(t); resolve(false) }
    img.decoding = 'async'
    img.src = src
  })
}

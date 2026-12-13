import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../animations/gsap'
import { nav, site } from '../config/site'
import { useUI } from '../store'
import { lockScroll, scrollToTarget } from '../hooks/useLenis'
import Logo from './Logo'
import MagneticButton from './MagneticButton'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'

export function useAnchorClick() {
  const setMenuOpen = useUI((s) => s.setMenuOpen)
  return (e: React.MouseEvent<HTMLElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    setMenuOpen(false)
    lockScroll(false)
    scrollToTarget(href === '#home' ? 0 : href)
    history.replaceState(null, '', href)
  }
}

export default function Navbar() {
  const introDone = useUI((s) => s.introDone)
  const open = useUI((s) => s.menuOpen)
  const setOpen = useUI((s) => s.setMenuOpen)
  const onAnchor = useAnchorClick()
  const bar = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  // Entrance after the preloader curtain opens
  useGSAP(() => {
    if (!introDone || !bar.current) return
    if (prefersReducedMotion()) { gsap.set(bar.current, { autoAlpha: 1 }); return }
    gsap.fromTo(bar.current, { yPercent: -120, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.3, delay: 0.5 })
  }, { dependencies: [introDone] })

  // Background on scroll + hide on scroll-down / reveal on scroll-up
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        setScrolled(y > 40)
        if (!bar.current || useUI.getState().menuOpen) return
        const hide = self.direction === 1 && y > window.innerHeight * 0.8
        gsap.to(bar.current, { yPercent: hide ? -130 : 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
      },
    })
    // Active-link highlighting
    const triggers = nav.map((n) => ScrollTrigger.create({
      trigger: n.href, start: 'top 55%', end: 'bottom 55%',
      onToggle: (s) => s.isActive && setActive(n.href),
    }))
    return () => { st.kill(); triggers.forEach((t) => t.kill()) }
  }, { dependencies: [] })

  // Mobile menu: lock scroll + Esc to close
  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  return (
    <>
      <header ref={bar} className="invisible fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-5 sm:pt-4">
        <nav aria-label="Primary"
          className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-4 py-2.5 transition-[background,border-color,box-shadow] duration-500 sm:px-6 ${
            scrolled && !open ? 'border border-cream/10 bg-coal/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'border border-transparent'
          }`}>
          <a href="#home" onClick={(e) => onAnchor(e, '#home')} className="relative z-[2] text-[15px]" aria-label="BRASA — back to top">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={(e) => onAnchor(e, n.href)}
                  aria-current={active === n.href ? 'true' : undefined}
                  className="group relative block px-4 py-2 text-sm font-semibold text-cream/75 transition-colors hover:text-cream aria-[current]:text-cream">
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{n.label}</span>
                    <span className="absolute inset-0 translate-y-full text-ember transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0" aria-hidden="true">{n.label}</span>
                  </span>
                  {active === n.href && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ember" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <MagneticButton href="#contact" onClick={(e) => onAnchor(e, '#contact')} className="!min-h-11 !px-5 !text-[13px]">
                Order Now
              </MagneticButton>
            </span>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-[2] grid h-11 w-11 place-items-center rounded-full border border-cream/15 lg:hidden"
            >
              <span className={`absolute h-[1.5px] w-5 bg-cream transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-[1.5px] w-5 bg-cream transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[99] flex flex-col bg-char px-6 pb-8 pt-28 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {[...nav, { label: 'Order Now', href: '#contact' }].map((n, i) => (
                <li key={n.label} className="overflow-hidden">
                  <motion.a
                    href={n.href}
                    onClick={(e) => onAnchor(e, n.href)}
                    className={`display flex items-baseline gap-4 py-1 text-[clamp(2.8rem,13vw,5rem)] leading-[1] ${n.label === 'Order Now' ? 'text-ember' : 'text-cream'}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="font-sans text-xs font-bold tracking-widest text-muted">0{i + 1}</span>
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div className="flex items-center justify-between border-t border-cream/10 pt-6 text-sm text-sand"
              initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.7 } }} exit={{ opacity: 0 }}>
              <span>{site.address.line2}</span>
              <span className="flex gap-3">
                {site.instagram && <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>}
                {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

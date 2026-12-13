import { useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { nav, site } from '../config/site'
import { categories } from '../data/menuData'
import { useUI } from '../store'
import { scrollToTarget } from '../hooks/useLenis'
import { useMagnetic } from '../hooks/useMagnetic'
import { useAnchorClick } from './Navbar'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'
import { FlameMark } from './Logo'

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  const topBtn = useRef<HTMLButtonElement>(null)
  const onAnchor = useAnchorClick()
  const setCategory = useUI((s) => s.setCategory)
  useMagnetic(topBtn, 0.4)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('.ft-char', { yPercent: 100, stagger: 0.05, duration: 1.4, scrollTrigger: { trigger: '.ft-word', start: 'top 95%', once: true } })
    gsap.from('.ft-col', { autoAlpha: 0, y: 30, stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } })
  }, { scope: root })

  const socials = [
    { href: site.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: site.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : '', label: 'WhatsApp', Icon: WhatsAppIcon },
  ]

  const link = 'group relative inline-block text-sand transition-colors hover:text-cream'
  const underline = <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ember transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-cream/10 bg-char pt-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="ft-col col-span-2 md:col-span-4">
            <p className="font-serif text-3xl leading-tight text-cream">Fresh ingredients.<br />Bold flavours.<br /><span className="serif-i text-ember">Unforgettable moments.</span></p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ href, label, Icon }) => href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-cream/15 text-cream transition-colors hover:border-ember hover:bg-ember hover:text-coal"><Icon /></a>
              ) : (
                <span key={label} title={`${label} — coming soon`} aria-label={`${label} (coming soon)`}
                  className="grid h-12 w-12 place-items-center rounded-full border border-cream/10 text-cream/30"><Icon /></span>
              ))}
            </div>
          </div>
          <nav className="ft-col md:col-span-2 md:col-start-6" aria-label="Footer">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-muted">Explore</h3>
            <ul className="space-y-3">
              {nav.map((n) => <li key={n.href}><a href={n.href} onClick={(e) => onAnchor(e, n.href)} className={link}>{n.label}{underline}</a></li>)}
            </ul>
          </nav>
          <div className="ft-col md:col-span-2">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-muted">Menu</h3>
            <ul className="space-y-3">
              {categories.map((c) => (
                <li key={c.id}><button type="button" onClick={() => { setCategory(c.id); scrollToTarget('#menu') }} className={link}>{c.label}{underline}</button></li>
              ))}
            </ul>
          </div>
          <div className="ft-col col-span-2 md:col-span-3">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-muted">Visit</h3>
            <address className="not-italic leading-relaxed text-sand">{site.address.line1}<br />{site.address.line2}</address>
            <ul className="mt-4 space-y-1 text-sand">
              {site.phone && <li><a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className={link}>{site.phone}{underline}</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`} className={link}>{site.email}{underline}</a></li>}
              {site.hours.map((h) => <li key={h.days} className="text-sm text-muted">{h.days}: {h.time}</li>)}
            </ul>
          </div>
        </div>

        <div className="ft-word relative mt-20 flex select-none items-end justify-between overflow-hidden" aria-hidden="true">
          <div className="display flex text-[24vw] leading-[0.78] text-cream md:text-[21vw]">
            {'BRASA'.split('').map((c, i) => <span key={i} className="ft-char inline-block">{c}</span>)}
          </div>
          <FlameMark className="mb-[2vw] h-[9vw] w-[9vw] text-ember" />
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-cream/10 py-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
          <button ref={topBtn} type="button" onClick={() => scrollToTarget(0)} data-cursor="Top"
            className="group inline-flex items-center gap-3 font-bold uppercase tracking-[0.2em] text-cream">
            Back to top
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-coal transition-transform duration-500 group-hover:-translate-y-1"><ArrowUp className="h-5 w-5" /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}

import { useRef, useState } from 'react'
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../animations/gsap'
import { site } from '../config/site'
import SplitHeading from '../components/SplitHeading'
import MagneticButton from '../components/MagneticButton'
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons'

type Fields = { name: string; contact: string; guests: string; date: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s()-]{7,18}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL.test(f.contact.trim()) && !PHONE.test(f.contact.trim())) e.contact = 'Enter a valid email or phone number.'
  if (f.date) {
    const d = new Date(f.date + 'T23:59:59')
    if (Number.isNaN(d.getTime()) || d < new Date()) e.date = 'Choose today or a future date.'
  }
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  if (f.message.length > 800) e.message = 'Please keep it under 800 characters.'
  return e
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-2 text-sm text-ember">{error}</p>}
    </div>
  )
}

const input = 'w-full rounded-2xl border border-cream/15 bg-coal/60 px-4 py-3.5 text-cream placeholder:text-muted/70 outline-none transition-colors focus:border-ember aria-[invalid=true]:border-ember'

export default function ContactSection() {
  const root = useRef<HTMLElement>(null)
  const [f, setF] = useState<Fields>({ name: '', contact: '', guests: '2', date: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [touched, setTouched] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('.contact-card', { autoAlpha: 0, y: 40, stagger: 0.08, scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', once: true } })
  }, { scope: root })

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...f, [k]: e.target.value }
    setF(next)
    if (touched) setErrors(validate(next))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    // Demo only: no backend is connected. Wire this to your email service / form endpoint.
    setSent(true)
  }

  const phoneHref = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : undefined
  const today = new Date().toISOString().slice(0, 10)

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-5">Visit &amp; Contact</p>
        <SplitHeading as="h2" className="display mb-14 text-[clamp(2.9rem,8vw,8rem)] md:mb-20">
          <span id="contact-title">Come hungry. <span className="serif-i text-ember">Leave happy.</span></span>
        </SplitHeading>

        <div className="contact-grid grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* details */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="contact-card rounded-[1.5rem] border border-cream/10 bg-ash/50 p-7">
              <MapPin className="mb-4 h-6 w-6 text-ember" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-cream">Find us</h3>
              <address className="mt-2 not-italic leading-relaxed text-sand">{site.address.line1}<br />{site.address.line2}</address>
              {site.address.mapsLink && <a href={site.address.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold text-ember underline-offset-4 hover:underline">Get directions →</a>}
            </div>
            <div className="contact-card rounded-[1.5rem] border border-cream/10 bg-ash/50 p-7">
              <Clock className="mb-4 h-6 w-6 text-ember" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-cream">Opening hours</h3>
              <dl className="mt-2 space-y-1.5 text-sand">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-cream/5 pb-1.5"><dt>{h.days}</dt><dd className="text-cream">{h.time}</dd></div>
                ))}
              </dl>
            </div>
            <div className="contact-card rounded-[1.5rem] border border-cream/10 bg-ash/50 p-7 sm:col-span-2 lg:col-span-1">
              <h3 className="font-serif text-2xl text-cream">Talk to us</h3>
              <ul className="mt-4 space-y-3 text-sand">
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-ember" aria-hidden="true" />{phoneHref ? <a href={phoneHref} className="hover:text-cream">{site.phone}</a> : <span>Phone number coming soon</span>}</li>
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-ember" aria-hidden="true" />{site.email ? <a href={`mailto:${site.email}`} className="hover:text-cream">{site.email}</a> : <span>Email coming soon</span>}</li>
                <li className="flex items-center gap-3"><InstagramIcon className="h-4 w-4 text-ember" />{site.instagram ? <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-cream">Instagram</a> : <span>Instagram coming soon</span>}</li>
              </ul>
              <div className="mt-6">
                {site.whatsapp ? (
                  <MagneticButton href={`https://wa.me/${site.whatsapp}`} external className="!bg-[#25D366]">
                    <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                  </MagneticButton>
                ) : (
                  <span className="btn btn-ghost pointer-events-none opacity-50" aria-disabled="true"><WhatsAppIcon className="h-5 w-5" /> WhatsApp coming soon</span>
                )}
              </div>
            </div>
          </div>

          {/* map + form */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="contact-card relative h-64 overflow-hidden rounded-[1.5rem] border border-cream/10 bg-ash/40 sm:h-72">
              {site.address.mapEmbedUrl ? (
                <iframe title="Map showing the café location" src={site.address.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full grayscale invert-[0.9] hue-rotate-180" />
              ) : (
                <div className="absolute inset-0 grid place-items-center [background-image:linear-gradient(rgba(244,234,217,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(244,234,217,0.05)_1px,transparent_1px)] [background-size:36px_36px]">
                  <div className="flex flex-col items-center text-center">
                    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-ember text-coal">
                      <span className="absolute inset-0 animate-ping rounded-full bg-ember/40" />
                      <MapPin className="relative h-6 w-6" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-serif text-xl text-cream">Map coming soon</p>
                    <p className="text-sm text-muted">Google Maps will appear here once the address is confirmed.</p>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={submit} noValidate aria-labelledby="form-title" className="contact-card rounded-[1.5rem] border border-cream/10 bg-ash/50 p-6 sm:p-8">
              <h3 id="form-title" className="mb-6 font-serif text-2xl text-cream">Book a table or ask us anything</h3>
              {sent ? (
                <div role="status" className="flex flex-col items-start gap-3 py-8">
                  <CheckCircle2 className="h-10 w-10 text-ember" aria-hidden="true" />
                  <p className="font-serif text-2xl text-cream">Thanks, {f.name.split(' ')[0]}!</p>
                  <p className="max-w-md text-sand">Your details passed validation. This form is a demo and is not yet connected to an inbox, so please call or message the café directly for now.</p>
                  <button type="button" className="mt-2 text-sm font-bold text-ember underline-offset-4 hover:underline" onClick={() => { setSent(false); setF({ name: '', contact: '', guests: '2', date: '', message: '' }); setTouched(false) }}>Send another</button>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="c-name" label="Your name" error={errors.name}>
                    <input id="c-name" className={input} value={f.name} onChange={set('name')} autoComplete="name" maxLength={80}
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} placeholder="Full name" />
                  </Field>
                  <Field id="c-contact" label="Email or phone" error={errors.contact}>
                    <input id="c-contact" className={input} value={f.contact} onChange={set('contact')} autoComplete="email" maxLength={120}
                      aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'c-contact-err' : undefined} placeholder="you@email.com" />
                  </Field>
                  <Field id="c-guests" label="Guests">
                    <select id="c-guests" className={input} value={f.guests} onChange={set('guests')}>
                      {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => <option key={n} value={n} className="bg-char">{n}</option>)}
                    </select>
                  </Field>
                  <Field id="c-date" label="Date (optional)" error={errors.date}>
                    <input id="c-date" type="date" min={today} className={`${input} [color-scheme:dark]`} value={f.date} onChange={set('date')}
                      aria-invalid={!!errors.date} aria-describedby={errors.date ? 'c-date-err' : undefined} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="c-message" label="Message" error={errors.message}>
                      <textarea id="c-message" rows={4} className={`${input} resize-none`} value={f.message} onChange={set('message')} maxLength={800}
                        aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} placeholder="Table for two on Friday evening, or a question about the menu…" />
                    </Field>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                    <p className="text-xs text-muted">We only use your details to reply to you.</p>
                    <MagneticButton type="submit">Send message <Send className="h-4 w-4" /></MagneticButton>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

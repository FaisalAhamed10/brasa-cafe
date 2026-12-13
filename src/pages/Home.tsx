import { Helmet } from 'react-helmet-async'
import { site } from '../config/site'
import { categories } from '../data/menuData'
import { unsplash } from '../lib/image'
import Hero from '../components/Hero'
import Specialities from '../sections/Specialities'
import AboutSection from '../sections/AboutSection'
import Experience3D from '../sections/Experience3D'
import MenuSection from '../sections/MenuSection'
import WhyChooseUs from '../sections/WhyChooseUs'
import GallerySection from '../sections/GallerySection'
import Testimonials from '../sections/Testimonials'
import ContactSection from '../sections/ContactSection'

const title = `${site.fullName} — Burgers, Pasta, Pizza, Mojitos & Shakes`
const description = 'Flame-seared burgers, creamy pasta, blistered pizza, fresh mojitos and thick milkshakes — made fresh to order at BRASA Café & Kitchen.'

/**
 * Schema.org Restaurant data is only emitted once the business details in
 * src/config/site.ts are real (placeholders: false) — never with placeholder data.
 */
function structuredData() {
  if (site.placeholders) return null
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.fullName,
    url: site.url,
    image: unsplash('1568901346375-23c9450c58cd', 1200, 630),
    servesCuisine: categories.map((c) => c.label),
    ...(site.phone && { telephone: site.phone }),
    address: { '@type': 'PostalAddress', streetAddress: site.address.line1, addressLocality: site.address.line2 },
    ...(site.instagram && { sameAs: [site.instagram] }),
  })
}

export default function Home() {
  const ld = structuredData()
  const og = unsplash('1568901346375-23c9450c58cd', 1200, 630, 80)
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={site.url + '/'} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={og} />
        <meta property="og:url" content={site.url + '/'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={og} />
        {ld && <script type="application/ld+json">{ld}</script>}
      </Helmet>
      <main>
        <Hero />
        <Specialities />
        <AboutSection />
        <Experience3D />
        <MenuSection />
        <WhyChooseUs />
        <GallerySection />
        <Testimonials />
        <ContactSection />
      </main>
    </>
  )
}

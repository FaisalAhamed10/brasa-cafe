# BRASA Café & Kitchen — cinematic 3D café website

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · Lenis · Framer Motion · Three.js / React Three Fiber / Drei · Swiper · Zustand · React Router · React Helmet Async.

"BRASA" is a placeholder brand. Rename it in `src/config/site.ts`, `index.html` and `src/components/Logo.tsx`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5290
npm run build      # type-check + production build in dist/
npm run preview    # serve dist/ on http://localhost:5291
```

## Edit the content

| What | Where |
| --- | --- |
| Name, address, phone, WhatsApp, email, socials, hours, story, map embed, domain | `src/config/site.ts` |
| Menu items, prices (sample values), veg flag, bestseller badge, photos | `src/data/menuData.ts` |
| Gallery photos | `src/data/galleryData.ts` |
| Testimonials (currently clearly-labelled samples) | `src/sections/Testimonials.tsx` |
| Domain in `public/robots.txt` and `public/sitemap.xml` | replace `https://example.com` |

* Leaving a contact field as `''` hides its link and shows "coming soon".
* Schema.org `Restaurant` data is only output when `placeholders: false` in `site.ts`. Set that only once the details are real.
* The contact form validates input but is **not connected** to any inbox. To make it send, wire `submit()` in `src/sections/ContactSection.tsx` to a form service.
* Photos are hot-linked from the Unsplash CDN (`images.unsplash.com`) under the Unsplash licence. `auto=format` serves AVIF/WebP. Swap in your own photos by changing the ids, or point `src/lib/image.ts` at your own CDN.

## How it is built

* **Preloader** (`components/Preloader.tsx`): measures real progress (web fonts plus the hero photo), shows it at least 1.9 s, and has a hard 7 s ceiling so it can never get stuck. A failed image still counts as done. It runs once per browser session, then a split-screen curtain opens into the hero. Reduced motion gets a plain fade.
* **Hero**: an Unsplash burger photo with a radial mask, plus a lazy-loaded R3F canvas of instanced 3D ingredients (sesame, peppercorns, chilli flakes, basil leaves, cherry tomatoes). Pointer parallax on desktop, a separate layout on mobile.
* **Flavour Orbit** (`sections/Experience3D.tsx`, `three/OrbitScene.tsx`): eight lathe-modelled ceramic plates carry real food photos. Scroll turns the table and moves the camera, the pointer tilts it, and clicking a plate filters the menu. It falls back to a 2D photo orbit without WebGL or with reduced motion.
* **Scrolling**: one Lenis instance runs on GSAP's ticker (`hooks/useLenis.ts`). Every animation lives inside `useGSAP` and is reverted on unmount.
* **Splitting**: three.js loads only when the 3D layers are needed. Initial JS is about 255 KB gzipped.

## Deploy

`npm run build`, then upload `dist/`. It uses `base: './'`, so it works in a sub-folder too. If you serve it from a sub-path with client routing, set `VITE_BASE_PATH=/your-path/` at build time.

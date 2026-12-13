import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ScrollTrigger } from './animations/gsap'
import { useLenis } from './hooks/useLenis'
import { useUI } from './store'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  useLenis()
  const introDone = useUI((s) => s.introDone)

  // Recalculate trigger positions once the intro finishes and when late assets (fonts, images) settle.
  useEffect(() => {
    if (!introDone) return
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 1600)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => { window.clearTimeout(id); window.removeEventListener('load', onLoad) }
  }, [introDone])

  return (
    <>
      <a href="#menu" className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-ember px-4 py-2 font-bold text-coal focus:translate-y-0">Skip to menu</a>
      <Preloader />
      <CustomCursor />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

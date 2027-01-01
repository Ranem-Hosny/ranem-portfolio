import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import ScrollProgress from './components/ScrollProgress'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Apps from './components/Apps'
import Stores from './components/Stores'
import UiDesign from './components/UiDesign'
import Seo from './components/Seo'
import Contact from './components/Contact'
import Footer from './components/Footer'

// The boot loader plays once per browser session; reloads and return visits go straight to the site
const BOOT_KEY = 'boot-seen'
const seenBoot = () => {
  try {
    return sessionStorage.getItem(BOOT_KEY) === '1'
  } catch {
    return false
  }
}

export default function App() {
  const [loading, setLoading] = useState(() => !seenBoot())
  const finishLoading = () => {
    try {
      sessionStorage.setItem(BOOT_KEY, '1')
    } catch {
      /* storage blocked: the loader simply shows again next time */
    }
    setLoading(false)
  }

  // Lock scroll while the loader is on screen
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  // Smooth-scroll the whole page with Lenis (momentum + soft easing on wheel)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    window.__lenis = lenis

    let raf
    const update = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  return (
    <LanguageProvider>
    <ThemeProvider>
      {/* global flourishes */}
      <ScrollProgress />
      <div className="noise-overlay" aria-hidden="true" />

      {/* boot sequence */}
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={finishLoading} />}
      </AnimatePresence>

      {/* site */}
      <div
        className={`transition-opacity duration-700 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Navbar />
        <main>
          <Hero start={!loading} />
          <About />
          <Skills />
          {/* the work, one section per kind */}
          <div id="work">
            <Projects />
            <UiDesign />
            <Stores />
            <Apps />
            <Seo />
          </div>
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
    </LanguageProvider>
  )
}

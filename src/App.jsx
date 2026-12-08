import { useEffect, useState } from 'react'
import defaultHeader from './content/header.json'
import HeaderAdmin from './components/HeaderAdmin'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trust from './components/Trust'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import About from './components/About'
import Industries from './components/Industries'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [header, setHeader] = useState(defaultHeader)
  const [admin, setAdmin] = useState(window.location.hash === '#admin')
  useEffect(() => {
    const changePage = () => setAdmin(window.location.hash === '#admin')
    window.addEventListener('hashchange', changePage)
    const controller = new AbortController()
    fetch('/api/header', { signal: controller.signal }).then(response => {
      if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
        return response.json()
      }
    }).then(content => {
      if (content && !controller.signal.aborted) setHeader(content)
    }).catch(() => {}) // Static hosting uses the header bundled at build time.
    return () => {
      window.removeEventListener('hashchange', changePage)
      controller.abort()
    }
  }, [])
  if (admin) return <HeaderAdmin header={header} onSave={setHeader} />

  return (
    <div className="min-h-screen bg-cream-100 text-navy-950">
      <a href="#hero" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-navy-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream-50">
        Skip to content
      </a>
      <Navbar header={header} />
      <Hero />
      <Trust />
      <Services />
      <WhyChooseUs />
      <About />
      <Industries />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

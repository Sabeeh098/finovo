import { useEffect, useState } from 'react'
import defaultHeader from './content/header.json'
import HeaderAdmin from './components/HeaderAdmin'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import PosPage from './pages/PosPage'
import AppsPage from './pages/AppsPage'
import { APPS_PATH, POS_PATH } from './routes'

// `path` comes from the browser, or from the prerender script at build time
export default function App({ path = '/' }) {
  const [header, setHeader] = useState(defaultHeader)
  const [admin, setAdmin] = useState(false)

  useEffect(() => {
    const changePage = () => setAdmin(window.location.hash === '#admin')
    changePage()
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

  const page = path.startsWith(POS_PATH.slice(0, -1)) ? <PosPage />
    : path.startsWith(APPS_PATH.slice(0, -1)) ? <AppsPage />
    : null

  return (
    <div className="min-h-screen bg-brand-paper text-brand-navy">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-brand-navy focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-brand-paper">
        Skip to content
      </a>
      <Navbar header={header} onHome={!page} />
      <main id="main">{page ?? <Home />}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

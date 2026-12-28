import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Service from './components/Service'
import Process from './components/Process'
import Audience from './components/Audience'
import AppShowcase from './components/AppShowcase'
import Philosophy from './components/Philosophy'
import Manager from './components/Manager'
import Reservation from './components/Reservation'
import Pricing from './components/Pricing'
import AppDownload from './components/AppDownload'
import Trust from './components/Trust'
import Faq from './components/Faq'
import Footer from './components/Footer'
import ComingSoonModal from './components/ComingSoonModal'
import { APP_DOWNLOAD_ENABLED } from './components/ui'
import useReveal from './useReveal'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  useReveal()
  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <div className="font-sans">
      <Header onAppDownload={openModal} />
      <main>
        <Hero onAppDownload={openModal} />
        <Service />
        <Process />
        <Audience />
        <AppShowcase />
        <Philosophy />
        <Manager />
        <Pricing />
        <Reservation />
        {APP_DOWNLOAD_ENABLED && <AppDownload onAppDownload={openModal} />}
        <Trust />
        <Faq />
      </main>
      <Footer onAppDownload={openModal} />
      {APP_DOWNLOAD_ENABLED && <ComingSoonModal open={modalOpen} onClose={closeModal} />}
    </div>
  )
}

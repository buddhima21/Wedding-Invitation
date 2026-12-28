import { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { FallingPetals } from './components/animations'
import { Footer, Navbar } from './components/layout'
import {
  Countdown,
  Envelope,
  EventDetails,
  Gallery,
  Hero,
  Invitation,
  Location,
  RSVP,
} from './sections'

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const scrollTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current)
      }
    }
  }, [])

  const handleOpenInvitation = () => {
    if (isEnvelopeOpen) return
    setIsEnvelopeOpen(true)
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current)
    }
    scrollTimerRef.current = window.setTimeout(() => {
      document.getElementById('hero')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 1400)
  }

  const handleReplayEnvelope = () => {
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current)
    }
    setIsEnvelopeOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <FallingPetals active={isEnvelopeOpen} />
      <Envelope isOpen={isEnvelopeOpen} onOpen={handleOpenInvitation} />
      <Navbar onReplayEnvelope={handleReplayEnvelope} />
      <main>
        <Hero />
        <Invitation />
        <EventDetails />
        <Countdown />
        <Gallery />
        <Location />
        <RSVP />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App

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
  const [arePetalsActive, setArePetalsActive] = useState(false)
  const scrollTimerRef = useRef(null)
  const petalTimerRef = useRef(null)
  const scrollEndHandlerRef = useRef(null)

  const activatePetals = () => {
    if (petalTimerRef.current) {
      window.clearTimeout(petalTimerRef.current)
      petalTimerRef.current = null
    }
    if (scrollEndHandlerRef.current) {
      window.removeEventListener('scrollend', scrollEndHandlerRef.current)
      scrollEndHandlerRef.current = null
    }
    setArePetalsActive(true)
  }

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current)
      }
      if (petalTimerRef.current) {
        window.clearTimeout(petalTimerRef.current)
      }
      if (scrollEndHandlerRef.current) {
        window.removeEventListener('scrollend', scrollEndHandlerRef.current)
      }
    }
  }, [])

  const handleOpenInvitation = () => {
    if (isEnvelopeOpen) return
    setIsEnvelopeOpen(true)
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current)
    }
    setArePetalsActive(false)
    scrollTimerRef.current = window.setTimeout(() => {
      scrollEndHandlerRef.current = activatePetals
      window.addEventListener('scrollend', activatePetals, { once: true })
      document.getElementById('hero')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
      petalTimerRef.current = window.setTimeout(activatePetals, 1600)
    }, 1400)
  }

  const handleReplayEnvelope = () => {
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current)
    }
    setIsEnvelopeOpen(false)
    setArePetalsActive(false)
    if (petalTimerRef.current) {
      window.clearTimeout(petalTimerRef.current)
      petalTimerRef.current = null
    }
    if (scrollEndHandlerRef.current) {
      window.removeEventListener('scrollend', scrollEndHandlerRef.current)
      scrollEndHandlerRef.current = null
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <FallingPetals active={arePetalsActive} />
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

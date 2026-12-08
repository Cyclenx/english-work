import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Experience from './components/Experience'
import OverlayUI from './components/OverlayUI'

gsap.registerPlugin(ScrollTrigger)

/**
 * Root Application:
 * - Lenis weighted smooth scroll synced to GSAP ScrollTrigger
 * - Fixed studio 3D canvas hosting /luaran.glb & /dalaman.glb
 * - Swiss Industrial Hardware UI overlay
 */
export default function App() {
  const scrollProgressRef = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [simulationMode, setSimulationMode] = useState('normal')

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // Bind 0 -> 1 choreography across the 4 primary 3D narrative sections
    const trigger = ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      endTrigger: '#network',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
        setScrollProgress(self.progress)
      },
    })

    return () => {
      trigger.kill()
      gsap.ticker.remove(onTick)
      lenis.destroy()
    }
  }, [])

  return (
    <main className="relative min-h-screen bg-[#050706] text-[#F4F4F5]">
      {/* Fixed 3D Studio Viewport */}
      <div className="fixed inset-0 z-0">
        <Experience
          scrollProgressRef={scrollProgressRef}
          simulationMode={simulationMode}
        />
      </div>

      {/* Industrial Editorial Scroll Overlay */}
      <OverlayUI
        scrollProgress={scrollProgress}
        simulationMode={simulationMode}
        setSimulationMode={setSimulationMode}
      />
    </main>
  )
}

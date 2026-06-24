import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const LETTERS = 'Ventaplay'.split('')

export default function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (REDUCED) {
        onDone()
        return
      }
      gsap
        .timeline({ onComplete: onDone })
        .to('.pl-word span', { y: 0, stagger: 0.04, duration: 0.5, ease: 'power3.out' })
        .to(ref.current, { yPercent: -100, duration: 0.7, ease: 'power3.inOut', delay: 0.25 })
    },
    { scope: ref },
  )

  return (
    <div id="preloader" ref={ref} aria-hidden="true">
      <div className="pl-word">
        {LETTERS.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
    </div>
  )
}

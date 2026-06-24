import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

gsap.registerPlugin(useGSAP, ScrollTrigger)

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Wires up all scroll-driven motion for the landing page: Lenis smooth scroll,
 * hero entrance, scroll reveals, stat counters, the hide-on-scroll header, and
 * magnetic buttons. Scoped to `scope` so useGSAP reverts everything on unmount.
 */
export function useLandingMotion<T extends HTMLElement>(scope: RefObject<T | null>) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return

      const head = root.querySelector<HTMLElement>('.site-head')
      let suppressHeader = false

      // FAQ open/close shifts layout (scroll anchoring) — freeze the header so it
      // doesn't read the jump as a scroll-up, and re-measure triggers.
      const faqDetails = root.querySelectorAll<HTMLDetailsElement>('.faq-list details')
      const onToggle = () => {
        suppressHeader = true
        window.setTimeout(() => {
          suppressHeader = false
        }, 450)
        ScrollTrigger.refresh()
      }
      faqDetails.forEach((d) => d.addEventListener('toggle', onToggle))

      // ---- Reduced motion: reveal everything, plain header, native scroll, bail ----
      if (REDUCED) {
        gsap.set(root.querySelectorAll('[data-reveal]'), { opacity: 1, y: 0 })
        const onScroll = () => {
          const y = window.scrollY
          head?.classList.toggle('scrolled', y > 40)
          if (!suppressHeader) head?.classList.toggle('hide', y > 400)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
          faqDetails.forEach((d) => d.removeEventListener('toggle', onToggle))
          window.removeEventListener('scroll', onScroll)
        }
      }

      // ---- Lenis smooth scroll, driven by the GSAP ticker ----
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
      window.__lenis = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      // Smooth anchor scrolling for in-page links.
      const anchors = root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
      const onAnchor = (e: Event) => {
        const a = e.currentTarget as HTMLAnchorElement
        const id = a.getAttribute('href') ?? ''
        if (id.length > 1) {
          const el = document.querySelector<HTMLElement>(id)
          if (el) {
            e.preventDefault()
            lenis.scrollTo(el, { offset: -80 })
          }
        }
      }
      anchors.forEach((a) => a.addEventListener('click', onAnchor))

      // ---- Hero headline: word-by-word reveal ----
      gsap.fromTo(
        '.hero h1 .word',
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.9, ease: 'power4.out', delay: 0.55 },
      )

      // ---- Hero entrance ----
      gsap
        .timeline({ delay: 0.6 })
        .fromTo('.hero-copy .eyebrow', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0)
        .fromTo('.hero-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.25)
        .fromTo('.hero-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.35)
        .fromTo('.hero-stats .stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' }, 0.45)
        .fromTo('.hero-visual', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0.3)
        .fromTo('.float-tag', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.15, duration: 0.5, ease: 'back.out(1.7)' }, 0.9)

      // Idle float loops on the phone mock.
      gsap.to('.phone', { y: -14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.float-tag.t1', { y: -12, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.float-tag.t2', { y: 12, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // ---- Scroll reveals (hero owns its own entrance) ----
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.closest('.hero')) return
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          },
        )
      })

      // ---- Stat count-ups ----
      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const suffix = el.dataset.suffix ?? ''
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const obj = { v: 0 }
            gsap.to(obj, {
              v: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = Math.round(obj.v).toLocaleString('es-CL') + suffix
              },
            })
          },
        })
      })

      // ---- Header hide on scroll-down / show on scroll-up ----
      let lastY = 0
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll()
          head?.classList.toggle('scrolled', y > 40)
          if (!suppressHeader) {
            if (y > lastY && y > 400) head?.classList.add('hide')
            else head?.classList.remove('hide')
          }
          lastY = y
        },
      })

      // ---- Magnetic buttons (precise pointers only) ----
      const cleanups: Array<() => void> = []
      if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        root.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
          const qx = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
          const qy = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })
          const onMove = (e: MouseEvent) => {
            const r = el.getBoundingClientRect()
            qx((e.clientX - (r.left + r.width / 2)) * 0.3)
            qy((e.clientY - (r.top + r.height / 2)) * 0.3)
          }
          const onLeave = () => {
            qx(0)
            qy(0)
          }
          el.addEventListener('mousemove', onMove)
          el.addEventListener('mouseleave', onLeave)
          cleanups.push(() => {
            el.removeEventListener('mousemove', onMove)
            el.removeEventListener('mouseleave', onLeave)
          })
        })
      }

      ScrollTrigger.refresh()

      return () => {
        faqDetails.forEach((d) => d.removeEventListener('toggle', onToggle))
        anchors.forEach((a) => a.removeEventListener('click', onAnchor))
        cleanups.forEach((fn) => fn())
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    },
    { scope },
  )
}

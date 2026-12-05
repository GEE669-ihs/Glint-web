import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Showcase from "./components/Showcase"
import { Strip, Problem, Features, Steps, Composition, Pricing, Faq, FinalCta, Footer } from "./components/Sections"

const SLIDE_VARIANTS = {
  enter: (d: number) => ({ opacity: 0, y: d * 36 }),
  center: { opacity: 1, y: 0 },
  exit: (d: number) => ({ opacity: 0, y: d * -36 }),
}

export default function App() {
  const [page, setPage] = useState(0)
  const [dir, setDir] = useState(1)
  const [bottleStep, setBottleStep] = useState(0)
  const reduce = useReducedMotion()
  const deckRef = useRef<HTMLElement>(null)
  const slideRef = useRef<HTMLDivElement>(null)
  const lockRef = useRef(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const touchIgnore = useRef(false)

  const pages = [
    { id: "beranda", label: "Beranda", dark: false, node: <Hero onOrder={() => goTo(6)} /> },
    { id: "masalah", label: "Masalah & Solusi", dark: false, node: <Problem /> },
    { id: "botol", label: "Botol 3D", dark: true, node: <Showcase step={bottleStep} onStep={setBottleStep} /> },
    { id: "keunggulan", label: "Keunggulan", dark: false, node: <Features /> },
    { id: "cara", label: "Cara Pakai", dark: true, node: <Steps /> },
    { id: "komposisi", label: "Komposisi", dark: false, node: <Composition /> },
    { id: "harga", label: "Harga & Pemesanan", dark: true, node: <Pricing /> },
    { id: "faq", label: "FAQ", dark: false, node: <div className="slide-with-strip"><Faq /><Strip /></div> },
    { id: "pesan", label: "Pesan", dark: true, node: <div className="slide-final"><FinalCta /><Footer /></div> },
  ]

  const goTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(8, next))
    if (clamped === page || lockRef.current) return
    const nextDir = clamped > page ? 1 : -1
    if (clamped === 2) setBottleStep(nextDir > 0 ? 0 : 3)
    setDir(nextDir)
    setPage(clamped)
    lockRef.current = true
    window.setTimeout(() => { lockRef.current = false }, 360)
  }, [page])

  const stepDeck = useCallback((delta: number) => {
    if (lockRef.current) return
    if (page === 2) {
      const nextStep = bottleStep + delta
      if (nextStep >= 0 && nextStep <= 3) {
        setBottleStep(nextStep)
        lockRef.current = true
        window.setTimeout(() => { lockRef.current = false }, 140)
        return
      }
    }
    goTo(page + delta)
  }, [page, bottleStep, goTo])

  useEffect(() => {
    const el = deckRef.current
    if (!el) return

    const canScrollSlide = (delta: number) => {
      const s = slideRef.current
      if (!s || s.scrollHeight <= s.clientHeight + 16) return false
      if (delta > 0) return s.scrollTop + s.clientHeight < s.scrollHeight - 16
      return s.scrollTop > 16
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return
      if (canScrollSlide(e.deltaY)) return
      e.preventDefault()
      stepDeck(e.deltaY > 0 ? 1 : -1)
    }

    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null
      touchIgnore.current = Boolean(page === 0 && target?.closest(".b3d")) || Boolean(target?.closest(".strip"))
      const t = e.touches[0]
      touchStart.current = t ? { x: t.clientX, y: t.clientY } : null
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStart.current) return
      const t = e.changedTouches[0]
      if (!t) return
      const dx = touchStart.current.x - t.clientX
      const dy = touchStart.current.y - t.clientY
      touchStart.current = null
      if (touchIgnore.current && Math.abs(dx) > Math.abs(dy)) return
      if (Math.abs(dy) < 36 || Math.abs(dy) < Math.abs(dx) || canScrollSlide(dy)) return
      stepDeck(dy > 0 ? 1 : -1)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); stepDeck(1) }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); stepDeck(-1) }
    }

    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("touchstart", onTouchStart, { passive: true })
    el.addEventListener("touchend", onTouchEnd, { passive: true })
    window.addEventListener("keydown", onKey)
    return () => {
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("touchstart", onTouchStart)
      el.removeEventListener("touchend", onTouchEnd)
      window.removeEventListener("keydown", onKey)
    }
  }, [page, stepDeck])

  const current = pages[page]
  const progress = (page + 1 + (page === 2 ? bottleStep * 0.2 : 0)) / pages.length

  return (
    <>
      <div className="progress-bar" aria-hidden="true">
        <motion.div
          className="progress-fill"
          animate={{ scaleX: progress }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {page === 0 && <Navbar onHome={() => goTo(0)} />}
      <main ref={deckRef} className="deck">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current.id}
            ref={slideRef}
            className="deck-slide"
            custom={dir}
            variants={reduce ? undefined : SLIDE_VARIANTS}
            initial={reduce ? false : "enter"}
            animate="center"
            exit={reduce ? undefined : "exit"}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.node}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  )
}

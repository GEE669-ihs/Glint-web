import { motion, useReducedMotion } from "motion/react"
import Bottle3D from "./Bottle3D"
import Reveal from "./Reveal"

const I = {
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>,
  laptop: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4.5" y="5" width="15" height="10.5" rx="1.5" /><path d="M2.5 19h19" /></svg>,
  glasses: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="6.5" cy="14" r="3.7" /><circle cx="17.5" cy="14" r="3.7" /><path d="M10.2 13.5c1-.8 2.6-.8 3.6 0M2.8 13.5 4 8M21.2 13.5 20 8" /></svg>,
}

export default function Hero() {
  const reduce = useReducedMotion()
  const goToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("harga")
    if (!target) return
    e.preventDefault()
    if (reduce) {
      target.scrollIntoView({ behavior: "auto", block: "start" })
      return
    }
    const root = document.documentElement
    root.dataset.jumpTarget = "harga"
    root.style.scrollSnapType = "none"
    const startY = window.scrollY
    const targetY = target.getBoundingClientRect().top + startY
    const dur = 680
    const t0 = performance.now()
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      window.scrollTo(0, startY + (targetY - startY) * ease(p))
      if (p < 1) {
        requestAnimationFrame(step)
      } else {
        delete root.dataset.jumpTarget
        root.style.scrollSnapType = ""
      }
    }
    requestAnimationFrame(step)
  }
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <Reveal><h1>Kilau, <em>tanpa jejak.</em></h1></Reveal>
          <Reveal delay={0.1}><div className="cta-row"><a className="btn btn-gold" href="#harga" onClick={goToPricing}>Pesan sekarang</a></div></Reveal>
          <Reveal delay={0.2}>
            <ul className="uses" aria-label="Cocok untuk"><li>{I.phone}HP</li><li>{I.laptop}Laptop</li><li>{I.glasses}Kacamata</li></ul>
          </Reveal>
        </div>
        <motion.div className="hero-stage" initial={reduce ? false : { opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="halo" aria-hidden="true" />
        <div className="float">
        <Bottle3D />
        </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#keunggulan" aria-label="Gulir ke bawah" />
    </section>
  )
}

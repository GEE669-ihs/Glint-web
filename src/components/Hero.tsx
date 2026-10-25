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
  return (
    <section id="beranda" className="hero">
      <div className="container hero-grid">
        <div>
          <Reveal><span className="eyebrow">Screen N Lens Cleaner</span></Reveal>
          <Reveal delay={0.08}><h1>Kilau, <em>tanpa jejak.</em></h1></Reveal>
          <Reveal delay={0.16}><p className="lead">Pembersih layar dan lensa.</p></Reveal>
          <Reveal delay={0.24}><div className="cta-row"><a className="btn btn-gold" href="#harga">Pesan sekarang</a></div></Reveal>
          <Reveal delay={0.32}>
            <ul className="uses" aria-label="Cocok untuk"><li>{I.phone}HP</li><li>{I.laptop}Laptop</li><li>{I.glasses}Kacamata</li></ul>
          </Reveal>
        </div>
        <motion.div className="hero-stage" initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="ghost" aria-hidden="true">Glint</div>
          <div className="halo" aria-hidden="true" />
          <div className="ring" aria-hidden="true" />
          <motion.div className="float" animate={reduce ? undefined : { y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Bottle3D />
          </motion.div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#keunggulan" aria-label="Gulir ke bawah" />
    </section>
  )
}

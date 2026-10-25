import { useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import Bottle3D from "./Bottle3D"

const STEPS = [
  { t: "Label depan", d: "Glint Screen N Lens Cleaner, pembersih layar dan lensa. Isi bersih 50 ml." },
  { t: "Botol bening", d: "Isinya terlihat jelas. Botol spray 50 ml muat di tas, saku, dan meja kerja." },
  { t: "Label belakang", d: "Cara pakai, perhatian, dan komposisi tertulis jelas: IPA 70% dan aquadest." },
  { t: "Pompa halus", d: "Semprotan merata dengan tutup bening yang menjaga pompa tetap bersih." },
]

export default function Showcase() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const angle = useTransform(scrollYProgress, [0, 1], [-20, 340])
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length))
    setStep((p) => (p === s ? p : s))
  })
  return (
    <section id="botol" ref={ref} className="showcase">
      <div className="showcase-sticky">
        <div className="container showcase-grid">
          <div className="showcase-copy">
            <span className="eyebrow">Botol 3D</span>
            <h2>Lihat dari <em>setiap sisi.</em></h2>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }} aria-live="polite">
                <h3>{STEPS[step].t}</h3>
                <p>{STEPS[step].d}</p>
              </motion.div>
            </AnimatePresence>
            <div className="dots" aria-hidden="true">{STEPS.map((_, i) => <i key={i} className={i === step ? "on" : ""} />)}</div>
            <small className="hint">Scroll untuk memutar botol</small>
          </div>
          <div className="showcase-stage"><div className="halo" aria-hidden="true" /><Bottle3D angle={angle} /></div>
        </div>
      </div>
    </section>
  )
}

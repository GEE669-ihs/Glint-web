import { useEffect } from "react"
import { motion, useMotionValue } from "motion/react"
import Bottle3D from "./Bottle3D"

const STEPS = [
  { t: "Label depan", d: "Glint Screen N Lens Cleaner, pembersih layar dan lensa. Isi bersih 50 ml.", a: -20 },
  { t: "Botol bening", d: "Isinya terlihat jelas. Botol spray 50 ml muat di tas, saku, dan meja kerja.", a: 70 },
  { t: "Label belakang", d: "Cara pakai, perhatian, dan komposisi tertulis jelas: IPA 70% dan aquadest.", a: 160 },
  { t: "Pompa halus", d: "Semprotan merata dengan tutup bening yang menjaga pompa tetap bersih.", a: 250 },
]

export default function Showcase({ step, onStep }: { step: number; onStep: (s: number) => void }) {
  const angle = useMotionValue(STEPS[step].a)

  useEffect(() => {
    angle.set(STEPS[step].a)
  }, [step, angle])

  return (
    <section className="showcase">
      <div className="showcase-sticky">
        <div className="container showcase-grid">
          <div className="showcase-copy">
            <span className="eyebrow">Botol 3D</span>
            <h2>Lihat dari <em>setiap sisi.</em></h2>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <h3>{STEPS[step].t}</h3>
              <p>{STEPS[step].d}</p>
            </motion.div>
            <div className="dots" role="tablist" aria-label="Detail bagian botol">
              {STEPS.map((item, i) => (
                <button
                  key={item.t}
                  type="button"
                  role="tab"
                  aria-selected={i === step}
                  aria-label={item.t}
                  className={i === step ? "on" : ""}
                  onClick={() => onStep(i)}
                />
              ))}
            </div>
            <small className="hint">Scroll untuk memutar botol</small>
          </div>
          <div className="showcase-stage"><div className="halo" aria-hidden="true" /><Bottle3D angle={angle} /></div>
        </div>
      </div>
    </section>
  )
}

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

interface Props { children: ReactNode; delay?: number; className?: string; y?: number }

/** Satu pola entrance konsisten: fade + translate kecil, hanya sekali. */
export default function Reveal({ children, delay = 0, className, y = 24 }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

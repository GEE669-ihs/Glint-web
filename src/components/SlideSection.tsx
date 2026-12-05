import { useEffect, useRef, useState, type ReactNode } from "react"

interface SlideSectionProps {
  id?: string
  defaultHeight?: string
  initialVisible?: boolean
  children: ReactNode
}

/**
 * Memuat konten hanya saat bagian berada di dekat/dalam viewport sehingga
 * bagian sebelum dan sesudahnya dilepas dari memori DOM, dengan tinggi tetap terjaga.
 */
export default function SlideSection({
  id,
  defaultHeight = "60vh",
  initialVisible = false,
  children,
}: SlideSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(initialVisible)
  const [height, setHeight] = useState<number | null>(null)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        const jumpTarget = document.documentElement.dataset.jumpTarget
        if (jumpTarget && entry.isIntersecting && id !== jumpTarget) return
        if (!entry.isIntersecting && el.offsetHeight > 0) {
          setHeight(el.offsetHeight)
        }
        setActive(entry.isIntersecting)
      },
      { rootMargin: "360px 0px", threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [id])

  return (
    <div
      id={id}
      ref={hostRef}
      className={`slide-slot ${active ? "is-active" : ""}`}
      style={active ? undefined : { minHeight: height ? `${height}px` : defaultHeight }}
    >
      {active ? children : null}
    </div>
  )
}

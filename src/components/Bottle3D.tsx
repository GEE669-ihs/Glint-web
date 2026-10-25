import { useEffect, useRef, useState } from "react"
import type { MotionValue } from "motion/react"

/**
 * Botol Glint 50 ml 3D (CSS 3D, tanpa library tambahan), dibuat dari foto produk:
 * botol PET bening, kerah + pompa putih, tutup bening, label depan gelap, label belakang putih.
 * Mode bebas: geser untuk memutar. Mode `angle`: sudut dikendalikan scroll (MotionValue).
 */
const N = 40, R = 58, H = 214
const TW = 2 * Math.PI * R
const NAVY = "#0b1b3a", GOLD = "#d6b25e"

function frontLabel(o: number) {
  return `<g transform='translate(${o},0)' font-family='Helvetica,Arial,sans-serif'>
  <rect x='-70' y='30' width='140' height='160' rx='3' fill='${NAVY}'/>
  <text x='-58' y='74' font-size='34' font-weight='800' fill='#fff' letter-spacing='-1.5'>Glint</text>
  <text x='-58' y='106' font-size='13' font-weight='700' fill='#fff'>SCREEN</text>
  <text x='-58' y='121' font-size='13' font-weight='700' fill='#fff'>N LENS</text>
  <text x='-58' y='136' font-size='13' font-weight='700' fill='#fff'>CLEANER</text>
  <text x='-58' y='160' font-size='7.5' fill='#dfe6f5'>Pembersih layar &amp; lensa</text>
  <path d='M-58 166H58' stroke='${GOLD}' stroke-width='.9'/>
  <text x='-58' y='181' font-size='5.5' letter-spacing='.8' fill='#b9c4de'>ISI BERSIH</text>
  <text x='58' y='183' text-anchor='end' font-size='13' font-weight='700' fill='#fff'>50 ml</text></g>`
}
function backLabel(o: number) {
  const L = (y: number, t: string) => `<text x='-60' y='${y}' font-size='6.4' fill='#14224a'>${t}</text>`
  return `<g transform='translate(${o},0)' font-family='Helvetica,Arial,sans-serif'>
  <rect x='-70' y='30' width='140' height='160' rx='3' fill='#fbfbf8'/>
  <text x='-60' y='54' font-size='19' font-weight='800' fill='${NAVY}' letter-spacing='-.8'>Glint</text>
  <path d='M-60 60H60' stroke='${NAVY}' stroke-width='.9'/>
  <text x='-60' y='75' font-size='7' font-weight='800' fill='${NAVY}' letter-spacing='.6'>CARA PAKAI</text>
  ${L(85, "Matikan perangkat. Semprotkan")}${L(92.5, "pada kain mikrofiber, lalu usap")}${L(100, "perlahan. Jangan semprot")}
  ${L(107.5, "langsung ke perangkat. Ikuti")}${L(115, "panduan perawatan layar atau")}${L(122.5, "lensa.")}
  <text x='-60' y='137' font-size='7' font-weight='800' fill='${NAVY}' letter-spacing='.6'>PERHATIAN</text>
  ${L(146, "Jangan ditelan. Hindari kontak")}${L(153.5, "dengan mata. Jauhkan dari")}${L(161, "anak-anak. Simpan tertutup,")}${L(168.5, "jauh dari panas.")}
  ${L(182, "Komposisi: IPA 70% &amp; Aquadest")}</g>`
}
const SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='${TW}' height='${H}' viewBox='0 0 ${TW} ${H}'>${frontLabel(0)}${frontLabel(TW)}${backLabel(TW / 2)}</svg>`
const TEX = `url("data:image/svg+xml,${encodeURIComponent(SVG)}")`

interface Strip { el: HTMLElement; th: number }

function mk(p: HTMLElement, css: string) {
  const d = document.createElement("div")
  d.style.cssText = "position:absolute;transform-style:preserve-3d;" + css
  p.appendChild(d)
  return d
}

function build(rig: HTMLElement) {
  const pivot = mk(rig, "left:0;top:0;transform:translateY(84px)")
  const body: Strip[] = [], glass: Strip[] = [], solid: Strip[] = [], liq: Strip[] = []

  const cyl = (o: { r: number; h: number; y: number; n: number; kind: "body" | "glass" | "solid" | "static" | "liquid"; bg?: string; rib?: boolean; disc?: string }) => {
    const g = mk(pivot, `left:0;top:0;transform:translateY(${o.y}px)`)
    const a = (2 * Math.PI * o.r) / o.n
    for (let i = 0; i < o.n; i++) {
      const th = ((i + 0.5) * 360) / o.n
      let css = `width:${a + 1}px;height:${o.h}px;left:${-a / 2}px;top:${-o.h / 2}px;backface-visibility:${o.kind === "solid" ? "hidden" : "visible"};transform:rotateY(${th}deg) translateZ(${o.r}px);`
      if (o.kind === "body") css += `background-image:${TEX};background-size:${TW}px ${H}px;background-position:${-i * a}px 0;`
      else if (o.kind === "solid") css += `background:${o.rib && i % 2 ? "#d9dfe9" : o.bg || "#fff"};`
      else if (o.kind === "static") css += `background:${o.bg};`
      const el = mk(g, css)
      const s = { el, th: (th * Math.PI) / 180 }
      if (o.kind === "body") body.push(s)
      else if (o.kind === "glass") glass.push(s)
      else if (o.kind === "solid") solid.push(s)
      else if (o.kind === "liquid") liq.push(s)
    }
    if (o.disc) {
      for (const sgn of [-1, 1])
        mk(g, `width:${2 * o.r}px;height:${2 * o.r}px;left:${-o.r}px;top:${-o.r}px;border-radius:50%;background:${o.disc};backface-visibility:visible;transform:translateY(${(sgn * o.h) / 2}px) rotateX(90deg)`)
    }
  }
  const box = (W: number, Hh: number, D: number, x: number, y: number, z: number, col: string) => {
    const b = mk(pivot, `left:0;top:0;transform:translate3d(${x}px,${y}px,${z}px)`)
    const faces: [string, number, number, number][] = [
      [`translateZ(${D / 2}px)`, W, Hh, 1], [`rotateY(180deg) translateZ(${D / 2}px)`, W, Hh, 0.72],
      [`rotateY(90deg) translateZ(${W / 2}px)`, D, Hh, 0.86], [`rotateY(-90deg) translateZ(${W / 2}px)`, D, Hh, 0.64],
      [`rotateX(90deg) translateZ(${Hh / 2}px)`, W, D, 1], [`rotateX(-90deg) translateZ(${Hh / 2}px)`, W, D, 0.55],
    ]
    for (const [t, w, h, br] of faces)
      mk(b, `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px;background:${col};filter:brightness(${br});backface-visibility:hidden;transform:${t}`)
  }

  // cairan (isi ~90% botol), permukaan yang bergoyang, dan pipa celup
  const TOP = -95
  cyl({ r: 55.5, h: 199, y: 4.5, n: 32, kind: "liquid" })
  const surf = mk(pivot, `left:0;top:0;transform:translateY(${TOP}px)`)
  mk(surf, "width:104px;height:104px;left:-52px;top:-52px;border-radius:50%;background:radial-gradient(circle at 38% 34%,rgba(240,250,255,.8),rgba(130,195,255,.45) 70%);border:1px solid rgba(255,255,255,.75);backface-visibility:visible;transform:rotateX(90deg)")
  cyl({ r: 2.2, h: 205, y: -28, n: 8, kind: "static", bg: "rgba(235,240,250,.75)" })
  // badan botol + label
  cyl({ r: R, h: H, y: 0, n: N, kind: "body", disc: "rgba(255,255,255,.14)" })
  // bahu botol (bertahap), leher
  cyl({ r: 51, h: 13, y: -113, n: 32, kind: "glass" })
  cyl({ r: 40, h: 12, y: -125, n: 28, kind: "glass" })
  cyl({ r: 30, h: 10, y: -136, n: 24, kind: "glass" })
  cyl({ r: 24, h: 14, y: -148, n: 24, kind: "glass" })
  // pompa putih: kerah bergerigi, cincin, batang, kepala semprot
  cyl({ r: 29.5, h: 34, y: -172, n: 36, kind: "solid", rib: true, disc: "#f2f4f8" })
  cyl({ r: 25, h: 8, y: -193, n: 28, kind: "solid", disc: "#f2f4f8" })
  cyl({ r: 8, h: 18, y: -206, n: 12, kind: "solid" })
  box(36, 26, 36, 0, -228, 2, "#ffffff")
  box(12, 9, 14, 0, -229, 22, "#f4f6fa")
  // tutup bening
  cyl({ r: 31, h: 88, y: -231, n: 32, kind: "glass", disc: "rgba(255,255,255,.22)" })

  const update = (deg: number, slosh = 0) => {
    surf.style.transform = `translateY(${TOP}px) rotateY(${-deg}deg) rotateZ(${slosh.toFixed(2)}deg)`
    const r = (deg * Math.PI) / 180
    const alpha = (s: Strip, k: number) => {
      const f = Math.cos(s.th + r)
      const rim = Math.pow(1 - Math.abs(f), 3) * 0.3
      const sp = Math.pow(Math.max(0, Math.cos(s.th + r - 0.6)), 24) * 0.8
      s.el.style.backgroundColor = `rgba(255,255,255,${Math.min(0.9, (0.05 + rim + sp) * k).toFixed(3)})`
      return f
    }
    for (const s of body) {
      const f = alpha(s, 1)
      s.el.style.filter = `brightness(${(f > 0 ? 0.78 + 0.22 * f : 0.62 + 0.2 * (1 + f)).toFixed(2)})`
    }
    for (const s of glass) alpha(s, 1)
    for (const s of liq) {
      const f = Math.cos(s.th + r)
      const rim = Math.pow(1 - Math.abs(f), 2) * 0.32
      const sp = Math.pow(Math.max(0, Math.cos(s.th + r + 0.5)), 18) * 0.3
      s.el.style.backgroundColor = `rgba(110,180,255,${Math.min(0.85, 0.3 + rim + sp).toFixed(3)})`
    }
    for (const s of solid) s.el.style.filter = `brightness(${(0.68 + 0.32 * Math.max(0, Math.cos(s.th + r))).toFixed(2)})`
  }
  return { update, destroy: () => pivot.remove() }
}

interface Props { angle?: MotionValue<number>; className?: string }

export default function Bottle3D({ angle, className }: Props) {
  const stage = useRef<HTMLDivElement>(null)
  const rigRef = useRef<HTMLDivElement>(null)
  const autoRef = useRef(true)
  const targetRef = useRef<number | null>(null)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const st = stage.current, rig = rigRef.current
    if (!st || !rig) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) { autoRef.current = false; setAuto(false) }
    const bottle = build(rig)
    const BASE = 0.28
    let sl = 0, sv = 0, pry = -28, pdry = 0, ry = -28, rx = -8, vel = reduce ? 0 : BASE, drag = false, lx = 0, ly = 0, raf = 0, visible = true

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(st)

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (angle) {
        ry += (angle.get() - ry) * 0.12
      } else if (targetRef.current !== null) {
        const d = ((targetRef.current - ry) % 360 + 540) % 360 - 180
        ry += d * 0.1
        if (Math.abs(d) < 0.3) targetRef.current = null
      } else if (!drag) {
        vel += ((autoRef.current ? BASE : 0) - vel) * (autoRef.current ? 0.04 : 0.06)
        ry += vel
      }
      const dry = ry - pry; pry = ry
      sv += -(dry - pdry) * 0.9 - sl * 0.08 - sv * 0.12; pdry = dry
      sl = Math.max(-4, Math.min(4, sl + sv))
      bottle.update(ry, sl + Math.sin(performance.now() / 700) * 0.7)
      const s = Math.min(st.clientHeight / 440, st.clientWidth / 300, 1.5)
      rig.style.transform = `scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`
    }
    frame()

    const down = (e: PointerEvent) => { if (angle) return; drag = true; targetRef.current = null; lx = e.clientX; ly = e.clientY; st.setPointerCapture(e.pointerId); st.classList.add("grab") }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - lx
      ry += dx * 0.6; vel = Math.max(-8, Math.min(8, dx * 0.4))
      rx = Math.max(-35, Math.min(10, rx + (e.clientY - ly) * 0.2))
      lx = e.clientX; ly = e.clientY
    }
    const up = () => { drag = false; st.classList.remove("grab") }
    const key = (e: KeyboardEvent) => { if (angle) return; if (e.key === "ArrowLeft") ry -= 20; if (e.key === "ArrowRight") ry += 20 }
    st.addEventListener("pointerdown", down); st.addEventListener("pointermove", move)
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up); st.addEventListener("keydown", key)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); bottle.destroy()
      st.removeEventListener("pointerdown", down); st.removeEventListener("pointermove", move)
      st.removeEventListener("pointerup", up); st.removeEventListener("pointercancel", up); st.removeEventListener("keydown", key)
    }
  }, [angle])

  const toggleAuto = () => { autoRef.current = !autoRef.current; setAuto(autoRef.current) }
  return (
    <div className={`b3d-wrap ${className ?? ""}`}>
      <div ref={stage} className="b3d" tabIndex={angle ? -1 : 0} role="img" aria-label="Botol Glint 50 ml tampilan 3D. Geser untuk memutar.">
        <div ref={rigRef} className="b3d-rig" />
        <div className="b3d-floor" />
      </div>
      {!angle && (
        <div className="b3d-ctl">
          <button type="button" onClick={() => (targetRef.current = 0)}>Depan</button>
          <button type="button" onClick={() => (targetRef.current = 180)}>Belakang</button>
          <button type="button" aria-pressed={auto} className={auto ? "on" : ""} onClick={toggleAuto}>Auto putar</button>
        </div>
      )}
    </div>
  )
}

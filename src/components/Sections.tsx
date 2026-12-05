import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Reveal from "./Reveal"
import { PACKS, rupiah, waLink } from "../lib/data"

export function Strip() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current, track = trackRef.current
    if (!wrap || !track) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let x = 0, hovered = false, drag = false, lx = 0, raf = 0, last = performance.now()
    const SPEED = 42 // px per second

    const apply = () => {
      const half = track.scrollWidth / 2
      if (half > 0) x = ((x % half) + half) % half
      track.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduce && !hovered && !drag) {
        x += SPEED * dt
        apply()
      }
    }
    raf = requestAnimationFrame(frame)

    const enter = (e: PointerEvent) => { if (e.pointerType !== "touch") hovered = true }
    const leave = (e: PointerEvent) => { if (e.pointerType !== "touch") hovered = false }
    const down = (e: PointerEvent) => {
      drag = true; lx = e.clientX
      wrap.setPointerCapture(e.pointerId)
      wrap.classList.add("grab")
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      x -= e.clientX - lx
      lx = e.clientX
      apply()
    }
    const up = () => { drag = false; wrap.classList.remove("grab") }

    wrap.addEventListener("pointerenter", enter)
    wrap.addEventListener("pointerleave", leave)
    wrap.addEventListener("pointerdown", down)
    wrap.addEventListener("pointermove", move)
    wrap.addEventListener("pointerup", up)
    wrap.addEventListener("pointercancel", up)
    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener("pointerenter", enter)
      wrap.removeEventListener("pointerleave", leave)
      wrap.removeEventListener("pointerdown", down)
      wrap.removeEventListener("pointermove", move)
      wrap.removeEventListener("pointerup", up)
      wrap.removeEventListener("pointercancel", up)
    }
  }, [])

  const items = Array(4).fill("Clean. Clear. Glint.")
  return (
    <div ref={wrapRef} className="strip" aria-hidden="true" onCopy={(e) => e.preventDefault()}>
      <div ref={trackRef} className="strip-track">
        {[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  )
}

export function Problem() {
  return (
    <section className="section light">
      <div className="container two">
        <Reveal>
          <span className="eyebrow dark">Masalah</span>
          <h2>Layar buram, kacamata <em>berminyak.</em></h2>
          <ul className="ticks bad">
            <li>Layar HP dan laptop cepat penuh sidik jari</li>
            <li>Mengelap dengan baju atau tisu bisa menggores</li>
            <li>Pembersih khusus mahal dan ukurannya tidak praktis</li>
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="solution">
            <span className="eyebrow">Solusi</span>
            <h3>Glint, cukup semprot, usap, bersih.</h3>
            <p>Botol 50 ml yang muat di tas, lengkap dengan kain microfiber. Dibuat sederhana dari IPA dan aquadest agar tidak meninggalkan bekas.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const ICONS = {
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>,
  glasses: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="6.5" cy="14" r="3.7" /><circle cx="17.5" cy="14" r="3.7" /><path d="M10.2 13.5c1-.8 2.6-.8 3.6 0M2.8 13.5 4 8M21.2 13.5 20 8" /></svg>,
  spark: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12" /></svg>,
}
export function Features() {
  const F = [
    { i: ICONS.phone, t: "Layar gadget", d: "Smartphone, tablet, dan laptop bebas debu, minyak, dan sidik jari." },
    { i: ICONS.glasses, t: "Lensa kacamata", d: "Pandangan lebih jernih tanpa noda. Tidak untuk lensa kamera." },
    { i: ICONS.spark, t: "Permukaan lain", d: "Keyboard, remote, dan permukaan keras lainnya. Uji di area kecil dulu." },
  ]
  return (
    <section className="section ivory">
      <div className="container">
        <Reveal className="head"><span className="eyebrow dark">Keunggulan</span><h2>Satu botol, <em>tiga fungsi.</em></h2></Reveal>
        <div className="grid3">
          {F.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.1}>
              <motion.article className="card" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <div className="icon">{f.i}</div><h3>{f.t}</h3><p>{f.d}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  const S = [["Semprot", "Semprotkan sedikit cairan ke kain microfiber, bukan langsung ke perangkat."], ["Usap", "Usap perlahan pada permukaan yang ingin dibersihkan."], ["Lap", "Lap sampai bersih dan kering. Matikan perangkat sebelum membersihkan."]]
  return (
    <section className="section navy">
      <div className="container">
        <Reveal className="head"><span className="eyebrow">Cara pakai</span><h2>Tiga langkah menuju <em>kilau.</em></h2></Reveal>
        <div className="grid3">
          {S.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.12}>
              <motion.article className="step" whileHover={{ y: -8, scale: 1.02 }} whileTap={{ scale: 0.99 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
                <span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Composition() {
  const reduce = useReducedMotion()
  return (
    <section className="section light">
      <div className="container two">
        <Reveal>
          <span className="eyebrow dark">Komposisi</span>
          <h2>Hanya dua bahan. <em>Murni.</em></h2>
          <p className="muted">Setiap botol 50 ml berisi perbandingan satu banding satu. Kadar IPA akhir sekitar 35%, lebih lembut untuk lensa dibanding alkohol murni.</p>
          <ul className="ticks">
            <li>Membersihkan debu, minyak, dan sidik jari</li>
            <li>Hindari lubang, port, dan speaker</li>
            <li>Tidak untuk lensa kamera. Uji di area kecil dulu</li>
            <li>Mudah terbakar, jauhkan dari api dan anak-anak</li>
          </ul>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mix">
            <div className="mix-bar">
              <motion.div className="mix-a" style={{ originX: 0 }} initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}><b>25 ml</b><span>IPA 70%</span></motion.div>
              <motion.div className="mix-b" style={{ originX: 0 }} initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}><b>25 ml</b><span>Aquadest</span></motion.div>
            </div>
            <p className="mix-total">Total <strong>50 ml</strong> per botol</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Pricing() {
  return (
    <section className="section navy">
      <div className="container">
        <Reveal className="head"><span className="eyebrow">Harga & pemesanan</span><h2>Pilih paket, <em>pesan lewat WhatsApp.</em></h2><p className="muted-l">Semua paket termasuk kain microfiber.</p></Reveal>
        <div className="grid3 price">
          {PACKS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <motion.article className={`pack ${p.featured ? "featured" : ""}`} whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                {p.featured && <span className="badge">Terpopuler</span>}
                <h3>{p.name}</h3><div className="price-n">{rupiah(p.price)}</div><p>{p.note}</p>
                <a className={`btn ${p.featured ? "btn-gold" : "btn-ghost"}`} href={waLink(`Paket: ${p.name} (${p.bottles} botol) - ${rupiah(p.price)}`)} target="_blank" rel="noopener noreferrer">Pesan {p.name}</a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  ["Apakah aman untuk kacamata?", "Untuk lensa kacamata biasa. Untuk lensa berlapis khusus, uji dulu di area kecil."],
  ["Bisa untuk lensa kamera?", "Tidak. Glint tidak diperuntukkan untuk lensa kamera."],
  ["Apakah disemprot langsung ke layar?", "Jangan. Semprotkan ke kain microfiber, lalu usap perlahan."],
  ["Bagaimana cara memesan?", "Klik tombol pesan, Anda langsung diarahkan ke WhatsApp dengan pesan otomatis."],
]
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section ivory">
      <div className="container narrow">
        <Reveal className="head"><span className="eyebrow dark">FAQ</span><h2>Pertanyaan <em>umum.</em></h2></Reveal>
        {FAQS.map(([q, a], i) => (
          <div className="faq" key={q}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>{q}</span><b>{open === i ? "−" : "+"}</b></button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} style={{ overflow: "hidden" }}>
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="final">
      <Reveal className="container final-in">
        <h2>Siap membuat layar Anda <em>berkilau?</em></h2>
        <p>Pesan Glint sekarang, kami balas lewat WhatsApp.</p>
        <a className="btn btn-gold" href={waLink()} target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return <footer className="footer"><div className="container">© 2026 Glint · Clean. Clear. Glint</div></footer>
}

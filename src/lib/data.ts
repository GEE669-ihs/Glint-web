export const WA_NUMBER = "6281222422669"
export const WA_MESSAGE = "Halo, saya ingin memesan produk Glint Screen N Lens Cleaner.\n\nNama: \nAlamat: "

export const waLink = (extra?: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(extra ? `${WA_MESSAGE}\n\n${extra}` : WA_MESSAGE)}`

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID")

export interface Pack { id: string; name: string; bottles: number; price: number; note: string; featured?: boolean }
export const PACKS: Pack[] = [
  { id: "satuan", name: "Satuan", bottles: 1, price: 19000, note: "1 botol 50 ml + kain microfiber" },
  { id: "duo", name: "Duo", bottles: 2, price: 35000, note: "Hemat Rp3.000 untuk 2 botol", featured: true },
  { id: "trio", name: "Trio", bottles: 3, price: 50000, note: "Hemat Rp7.000 untuk 3 botol" },
]

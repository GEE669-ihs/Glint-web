export default function Navbar({ dark = false, onHome }: { dark?: boolean; onHome?: () => void }) {
  return (
    <header className={`nav ${dark ? "on-dark" : ""}`}>
      <div className="container nav-in">
        <a
          href="#beranda"
          className="logo"
          aria-label="Glint, ke atas"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault()
              onHome()
            }
          }}
        >
          Glint
          <span className="logo-sub">Screen N Lens Cleaner</span>
        </a>
      </div>
    </header>
  )
}

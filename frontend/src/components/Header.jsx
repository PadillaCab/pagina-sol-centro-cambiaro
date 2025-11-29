import { Phone, MapPin } from "lucide-react"

export default function Header() {
  return (
    <header
      className="site-header"
      style={{
        backgroundColor: "transparent",
        color: "white",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 100,
      }}
    >
      <div className="container mx-auto px-4">
        {/* Top bar con logo y contacto */}
        <div
          className="flex justify-between items-center gap-6 py-3 text-lg"
          style={{ height: "140px", alignItems: "center" }}
        >
          <div className="flex items-center gap-4">
            <div
              style={{ width: "256px", height: "256px", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <img
                src="/logo192.png"
                alt="Del Sol Centro Cambiario"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))",
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2" style={{ opacity: 0.9 }}>
              <Phone className="w-4 h-4" />
              <span>686 568 13 00</span>
            </div>
            <div className="hidden md:flex items-center gap-2" style={{ opacity: 0.9 }}>
              <MapPin className="w-4 h-4" />
              <span>Cuauhtémoc Norte 21200</span>
            </div>
          </div>
        </div>

        <nav className="py-6">
          <div className="flex items-center justify-between" style={{ position: "relative" }}>
            <div />

            {/* Nav centrado */}
            <ul
              className="hidden lg:flex items-center text-lg font-medium nav-center"
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                gap: "28px",
                zIndex: 12,
                whiteSpace: "nowrap",
              }}
            >
              <li className="nav-item">
                <a
                  href="#inicio"
                  className="brand-link"
                >
                  INICIO
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#nosotros"
                  className="brand-link"
                >
                  NOSOTROS
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#contacto"
                  className="brand-link"
                >
                  CONTACTO
                </a>
              </li>
            </ul>

            
          </div>
        </nav>
      </div>
    </header>
  )
}
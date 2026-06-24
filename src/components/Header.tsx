import Icon from './Icon'
import { navLinks } from '../data/site'

export default function Header({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="site-head">
      <div className="container nav">
        <a className="brand magnetic" href="#top" aria-label="Ventaplay inicio">
          <span className="logo">
            <Icon name="chat" />
          </span>
          Ventaplay
        </a>
        <nav className="nav-links" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <a href="#contacto" className="btn btn-dark magnetic">
            Agendar una demo
          </a>
          <button className="menu-btn" aria-label="Abrir menú" onClick={onMenuOpen}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  )
}

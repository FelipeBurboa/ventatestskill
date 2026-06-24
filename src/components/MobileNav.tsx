import Icon from './Icon'
import { navLinks } from '../data/site'

export default function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={open ? 'mnav open' : 'mnav'}>
      <button className="mnav-close" aria-label="Cerrar menú" onClick={onClose}>
        <Icon name="x" />
      </button>
      {navLinks.map((l) => (
        <a key={l.href} href={l.href} onClick={onClose}>
          {l.label}
        </a>
      ))}
      <a href="#contacto" className="btn btn-dark" onClick={onClose}>
        Agendar una demo
      </a>
    </div>
  )
}

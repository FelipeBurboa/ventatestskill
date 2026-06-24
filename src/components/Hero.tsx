import { Fragment } from 'react'
import Icon from './Icon'
import { heroStats } from '../data/site'

// Pre-split so GSAP can stagger each word; `.hl` words get the violet highlight box.
const WORDS: Array<{ t: string; hl?: boolean }> = [
  { t: 'Agenda,' },
  { t: 'Vende', hl: true },
  { t: 'y' },
  { t: 'cobra', hl: true },
  { t: 'por' },
  { t: 'WhatsApp', hl: true },
  { t: 'sin' },
  { t: 'perder' },
  { t: 'leads' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container wide hero-grid">
        <div className="hero-copy">
          <span className="eyebrow" data-reveal>
            <Icon name="wa" /> WhatsApp oficial + IA
          </span>
          <h1>
            {WORDS.map((w, i) => (
              <Fragment key={i}>
                <span className={w.hl ? 'word hl' : 'word'}>{w.t}</span>
                {i < WORDS.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </h1>
          <p className="hero-sub" data-reveal>
            WhatsApp oficial + Agenda + CRM + pagos/POS + automatizaciones con IA. Todo en un solo lugar.
          </p>
          <div className="hero-cta" data-reveal>
            <a href="#contacto" className="btn btn-primary magnetic">
              Contratar Ventaplay <Icon name="arrow-r" />
            </a>
            <a href="#contacto" className="btn btn-ghost magnetic">
              Agendar una demo
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="num" data-count={s.count ?? undefined} data-suffix={s.suffix}>
                  {s.display}
                </div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="float-tag t1">
            <Icon name="calcheck" /> Cita confirmada
          </div>
          <div className="float-tag t2">
            <Icon name="card" /> Pago recibido $45.000
          </div>
          <div className="phone">
            <div className="bar">
              <span className="ava">S</span>
              <span className="who">
                Spa Serenidad <small>en línea · Ventaplay</small>
              </span>
            </div>
            <div className="bubbles">
              <div className="bub in">Hola 👋 quiero agendar un masaje para el viernes</div>
              <div className="bub out">¡Perfecto! Tengo disponible 16:00 y 18:30 🗓️</div>
              <div className="bub in">A las 18:30 porfa</div>
              <div className="bub out">Reserva lista ✅ te envío el link de pago</div>
            </div>
            <div className="chip-card">
              <span className="ci">
                <Icon name="calcheck" />
              </span>
              <div>
                <b>Viernes 18:30</b>
                <br />
                Masaje descontracturante · 60 min
              </div>
            </div>
            <div className="chip-card">
              <span className="ci">
                <Icon name="card" />
              </span>
              <div>
                <b>Link de pago enviado</b>
                <br />
                $45.000 · POS o transferencia
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

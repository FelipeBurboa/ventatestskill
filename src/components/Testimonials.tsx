import { useRef } from 'react'
import Icon from './Icon'
import { outcomeStats, testimonials } from '../data/site'

export default function Testimonials() {
  const carRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: number) => {
    const car = carRef.current
    if (!car) return
    const card = car.querySelector<HTMLElement>('.tcard')
    const step = card ? card.getBoundingClientRect().width + 24 : car.clientWidth
    car.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section className="section tst" id="clientes">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Testimonios
          </span>
          <h2 data-reveal>Lo que dicen nuestros clientes</h2>
          <p data-reveal>Descubre por qué nuestros clientes confían en nosotros para hacer crecer sus negocios.</p>
        </div>
      </div>

      <div className="tcarousel" ref={carRef}>
        {testimonials.map((t) => (
          <article className="tcard" key={t.name}>
            <div className="stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Icon name="star" key={i} />
              ))}
            </div>
            <blockquote>{t.quote}</blockquote>
            <span className="result-chip">
              <Icon name={t.resultIcon} /> {t.result}
            </span>
            <div className="who-row">
              <span className="ava">{t.initials}</span>
              <div>
                <div className="nm">{t.name}</div>
                <div className="rl">{t.role}</div>
              </div>
              <a href="#contacto">
                Ver sitio web <Icon name="arrow-ur" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="container">
        <div className="car-ctrl">
          <button aria-label="Testimonio anterior" onClick={() => scrollByCard(-1)}>
            <Icon name="arrow-l" />
          </button>
          <button aria-label="Testimonio siguiente" onClick={() => scrollByCard(1)}>
            <Icon name="arrow-r" />
          </button>
        </div>
        <div className="tst-stats">
          {outcomeStats.map((s) => (
            <div className="tst-stat" data-reveal key={s.label}>
              <div className="num" data-count={s.count ?? undefined} data-suffix={s.suffix}>
                {s.display}
              </div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

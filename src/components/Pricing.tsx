import Icon from './Icon'
import { aiPlans, plans } from '../data/site'

export default function Pricing() {
  return (
    <section className="section" id="planes">
      <div className="container wide">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Planes
          </span>
          <h2 data-reveal>¿Qué incluye cada plan?</h2>
          <p data-reveal>Elige el plan según el tamaño de tu equipo. Todos con ahorro al pagar anual.</p>
        </div>

        <div className="price-grid">
          {plans.map((p) => (
            <div className={p.popular ? 'plan popular' : 'plan'} data-reveal key={p.name}>
              {p.popular && <span className="badge">Más popular</span>}
              <h3>{p.name}</h3>
              <div className="price">
                {p.price} <small>+ IVA</small>
              </div>
              <div className="per">{p.per}</div>
              <span className="save">{p.save}</span>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" /> {f}
                  </li>
                ))}
              </ul>
              <a href="#contacto" className={`btn magnetic ${p.ctaVariant === 'dark' ? 'btn-dark' : 'btn-outline'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="price-divider">
          <span data-reveal>
            <Icon name="spark" /> Complementa tu plan con agentes IA
          </span>
        </div>

        <div className="ai-grid">
          {aiPlans.map((a) => (
            <div className="ai-plan" data-reveal key={a.name}>
              <h3>
                <Icon name="bolt" /> {a.name}
              </h3>
              <div className="price">
                {a.price} <small>+ IVA</small>
              </div>
              <div className="annual">{a.annual}</div>
              <p>{a.desc}</p>
              <ul>
                {a.points.map((pt) => (
                  <li key={pt}>
                    <Icon name="check" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="price-foot" data-reveal>
          <p>Escríbenos para conocer el valor exacto de cada plan.</p>
          <a href="#contacto" className="btn btn-primary magnetic">
            Contactarme por Ventaplay <Icon name="arrow-r" />
          </a>
        </div>
      </div>
    </section>
  )
}

import Icon from './Icon'
import { steps } from '../data/site'

export default function Process() {
  return (
    <section className="section process">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Cómo funciona
          </span>
          <h2 data-reveal>Tú atiendes, Ventaplay se encarga del resto</h2>
        </div>
        <div className="process-grid">
          {steps.map((s) => (
            <div className="step" data-reveal key={s.title}>
              <span className="si">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

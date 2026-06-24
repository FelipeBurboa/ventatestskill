import Icon from './Icon'
import { valueProps } from '../data/site'

export default function ValueProps() {
  return (
    <section className="section" id="beneficios">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Por qué Ventaplay
          </span>
          <h2 data-reveal>Más ventas, menos fricción</h2>
        </div>
        <div className="values-grid">
          {valueProps.map((v) => (
            <div className="value" data-reveal key={v.title}>
              <span className="vi">
                <Icon name={v.icon} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

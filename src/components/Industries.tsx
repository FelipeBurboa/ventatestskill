import Icon from './Icon'
import { industries } from '../data/site'

export default function Industries() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Para tu rubro
          </span>
          <h2 data-reveal>Diseño para empresas de servicios</h2>
          <p data-reveal>Si agendas, atiendes y cobras, Ventaplay se adapta a cómo trabajas.</p>
        </div>
        <div className="ind-grid">
          {industries.map((ind) => (
            <article className="ind" data-reveal key={ind.title}>
              <span className="ii">
                <Icon name={ind.icon} />
              </span>
              <h3>{ind.title}</h3>
              <p>{ind.text}</p>
              <div className="tags">{ind.tags}</div>
            </article>
          ))}
        </div>
        <div className="ind-cta" data-reveal>
          <h3>¿Tu negocio es distinto?</h3>
          <p>
            Si agendas citas, vendes servicios o atiendes por WhatsApp podemos ayudarte. Cuéntanos tu caso y veremos la
            mejor forma de hacerlo funcionar.
          </p>
          <a href="#contacto" className="btn btn-primary magnetic">
            Contactar a Ventaplay <Icon name="arrow-r" />
          </a>
        </div>
      </div>
    </section>
  )
}

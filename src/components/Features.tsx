import Icon from './Icon'
import { features } from '../data/site'

export default function Features() {
  return (
    <section className="section soft">
      <div className="container wide features-layout">
        <div className="features-aside">
          <span className="eyebrow" data-reveal>
            Plataforma todo en uno
          </span>
          <h2 data-reveal>Tu operación más simple que nunca</h2>
          <p className="lead" data-reveal>
            Comunicación, agenda, CRM, membresías y cobros conectados en una sola herramienta pensada para empresas de
            servicios.
          </p>
          <ul className="aside-mini" data-reveal>
            <li>
              <Icon name="checkc" /> Sin saltar entre apps
            </li>
            <li>
              <Icon name="checkc" /> Todo sincronizado al chat
            </li>
            <li>
              <Icon name="checkc" /> Listo para usar en días
            </li>
          </ul>
        </div>
        <div className="feature-list">
          {features.map((f) => (
            <article className="feature" data-reveal key={f.title}>
              <div className="feature-top">
                <span className="feature-ic">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
              </div>
              <p>{f.intro}</p>
              <ul>
                {f.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" /> {p}
                  </li>
                ))}
              </ul>
              <div className="benefit">
                <Icon name="spark" />
                <span>
                  <b>Beneficio clave:</b> {f.benefit}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import Icon from './Icon'

export default function Contact() {
  return (
    <section className="section contact" id="contacto">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal>
            Contacto
          </span>
          <h2 data-reveal>Contáctanos</h2>
          <p data-reveal>Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-card" data-reveal>
            <span className="ci">
              <Icon name="mail" />
            </span>
            <h3>Email</h3>
            <p>Escríbenos y te responderemos pronto.</p>
            <a href="mailto:contacto@ventaplay.com">contacto@ventaplay.com</a>
          </div>
          <div className="contact-card" data-reveal>
            <span className="ci">
              <Icon name="wa" />
            </span>
            <h3>WhatsApp</h3>
            <p>Escríbenos directo al chat.</p>
            <a href="https://wa.me/56959507128">+56 9 5950 7128</a>
          </div>
          <div className="contact-card" data-reveal>
            <span className="ci">
              <Icon name="phone" />
            </span>
            <h3>Teléfono</h3>
            <p>Atención de Lunes a Sábado.</p>
            <a href="tel:+56994462078">+56 9 9446 2078</a>
          </div>
        </div>
      </div>
    </section>
  )
}

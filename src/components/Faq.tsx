import Icon from './Icon'

/** Native <details name> = single-open accordion, keyboard-accessible, zero JS for the toggle. */
export default function Faq() {
  return (
    <section className="section soft" id="faq">
      <div className="container faq-layout">
        <div className="faq-aside">
          <span className="eyebrow" data-reveal>
            FAQ
          </span>
          <h2 data-reveal>Tal vez te estás preguntando</h2>
          <p className="lead" data-reveal>
            Resolvemos las dudas más frecuentes antes de empezar.
          </p>
          <a href="#contacto" className="btn btn-outline magnetic faq-cta" data-reveal>
            ¿Todavía tienes dudas? Contáctanos
          </a>
        </div>

        <div className="faq-list">
          <details name="faq" open data-reveal>
            <summary>
              ¿Cómo convierto un chat de WhatsApp en una venta?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p>
                Desde la misma conversación puedes crear una cita, enviar el link de pago o, si el cliente está
                presencial, cobrar con nuestra máquina POS. Todo ocurre en un solo flujo: cada mensaje puede
                transformarse en una venta sin cambiar de aplicación ni perder tiempo entre plataformas.
              </p>
            </div>
          </details>

          <details name="faq" data-reveal>
            <summary>
              ¿Qué necesito para empezar hoy mismo?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p>
                No necesitas conocimientos técnicos. Nuestro equipo te guía paso a paso para que puedas comenzar sin
                complicaciones. Solo te pediremos 3 cosas:
              </p>
              <ul>
                <li>
                  <Icon name="check" /> Un número de WhatsApp Business. Si aún no lo tienes, te ayudamos a configurarlo.
                </li>
                <li>
                  <Icon name="check" /> Nuestra máquina POS. Te la enviamos lista para usar.
                </li>
                <li>
                  <Icon name="check" /> Tu cuenta bancaria o sistema de boletas, si necesitas emitir comprobantes.
                </li>
              </ul>
            </div>
          </details>

          <details name="faq" data-reveal>
            <summary>
              ¿Cómo funcionan los cobros con la máquina POS y quién la opera?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p>
                Te entregamos una terminal física de Haulmer lista para usar y nosotros gestionamos toda la
                configuración. Solo debes acercarla al cliente para que deslice o acerque su tarjeta; el pago se procesa
                de inmediato. Los montos se depositan directamente en la cuenta bancaria que definas, sin intermediarios
                ni pasos adicionales.
              </p>
            </div>
          </details>

          <details name="faq" data-reveal>
            <summary>
              ¿Puedo emitir boletas y facturas electrónicas?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p>
                Sí. Ventaplay se integra con tu sistema de facturación o, si prefieres, con Haulmer. Tú eliges desde
                dónde emitir: directamente en Ventaplay o en tu proveedor habitual. Así, tus clientes reciben su boleta o
                factura en el formato legal correspondiente.
              </p>
            </div>
          </details>

          <details name="faq" data-reveal>
            <summary>
              ¿Puedo integrar Ventaplay con otras herramientas que ya uso?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <p>
                Sí. Puedes conectarlo con pasarelas de pago, sistemas de facturación electrónica como Haulmer,
                calendarios externos y otras soluciones que ya formen parte de tu operación. Durante el onboarding
                revisamos tus necesidades y dejamos todas las integraciones listas para funcionar.
              </p>
            </div>
          </details>

          <details name="faq" data-reveal>
            <summary>
              ¿Qué soporte y capacitación ofrece Ventaplay?{' '}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="faq-body">
              <ul>
                <li>
                  <Icon name="check" /> <b>Onboarding personalizado:</b>&nbsp;sesión guiada para aprender cada función,
                  configurar tu POS y migrar tu información.
                </li>
                <li>
                  <Icon name="check" /> <b>Soporte continuo:</b>&nbsp;te acompañamos por WhatsApp, correo o videollamada
                  con respuestas rápidas y sin costos adicionales.
                </li>
                <li>
                  <Icon name="check" /> <b>Actualizaciones automáticas:</b>&nbsp;accedes siempre a las últimas mejoras
                  sin instalar nada ni interrumpir tu operación.
                </li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}

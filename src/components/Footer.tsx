import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a className="brand" href="#top">
              <span className="logo">
                <Icon name="chat" />
              </span>
              Ventaplay
            </a>
            <p>
              Tu flujo de ventas en un solo lugar. Agenda, cobra y gestiona directamente desde WhatsApp. Una plataforma
              simple y completa para hacer crecer tu negocio de servicios.
            </p>
            <div className="footer-contact">
              <b>WhatsApp:</b> +56 9 5950 7128
              <br />
              <b>Correo:</b> contacto@ventaplay.com
              <br />
              Santiago, Chile
            </div>
          </div>

          <div className="footer-col">
            <h4>Menú</h4>
            <ul>
              <li>
                <a href="#top">Ventaplay</a>
              </li>
              <li>
                <a href="#beneficios">Beneficios</a>
              </li>
              <li>
                <a href="#clientes">Nuestros clientes</a>
              </li>
              <li>
                <a href="#faq">Preguntas frecuentes</a>
              </li>
              <li>
                <a href="#contacto">Contactar</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Soporte</h4>
            <ul>
              <li>
                <span>Horario: Lun - Vie 09:00 - 18:00 hrs</span>
              </li>
              <li>
                <a href="#contacto">Soporte técnico</a>
              </li>
              <li>
                <a href="#contacto">Agendar demo</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Síguenos</h4>
            <div className="socials">
              <a href="#" aria-label="Instagram">
                <Icon name="ig" />
              </a>
              <a href="#" aria-label="Facebook">
                <Icon name="fb" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Icon name="li" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ventaplay. Todos los derechos reservados.</span>
          <div className="legal">
            <a href="#">Términos de uso</a>
            <a href="#">Política de privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from "next/link";
import "./../../styles/footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <h2>La Corriente</h2>
          <p>
            Perfiles profesionales para talentos y herramienta digital para
            optimizar el proceso de casting
          </p>
        </div>
        <div className="site-footer__column">
          <h3>Contacto</h3>
          <a href="mailto:hola@lacorriente.com">soporte@lacorriente.com</a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 La Corriente. Todos los derechos reservados</p>

        <div className="site-footer__legal">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
        </div>
      </div>
    </footer>
  );
}

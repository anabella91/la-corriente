import "./../../styles/finalcta.css";
import Button from "../ui/Button";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="final-cta-container">
        <span className="final-cta-eyebrow">Forma parte de La Corriente</span>

        <h2>El talento evoluciona. Las herramientas también</h2>

        <p>Diseñada para agilizar la presentación y selección de talento</p>

        <div className="final-cta-actions">
          <Button href="/registro/talento" variant="primary">
            Quiero un perfil profesional
          </Button>
          <Button href="/registro/casting" variant="secondary">
            Quiero descubrir talentos
          </Button>
        </div>
      </div>
    </section>
  );
}

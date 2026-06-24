import Button from "@/components/ui/Button";
import "../../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__content">
        <p className="hero__eyebrow">La Corriente</p>

        <h1>
          Talento y casting conectados en un mismo
          <span> flujo</span>
        </h1>

        <p className="hero__text">
          Una plataforma para artistas y equipos de casting que necesitan
          presentar, encontrar y organizar talento con mayor claridad
        </p>

        <div className="hero__actions">
          <Button href="#p/registro/talento" variant="primary">
            Crear perfil profesional
          </Button>

          <Button href="/registro/casting" variant="secondary">
            Gestionar castings
          </Button>
        </div>
      </div>
    </section>
  );
}

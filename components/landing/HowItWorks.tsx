import "./../../styles/howitworks.css";

export default function HowItWorks() {
  return (
    <section className="how-it-works-section">
      <div className="how-it-works-container">
        <div className="how-it-works-header" id="como-funciona">
          <span className="section-eyebrow">Cómo funciona La Corriente</span>

          <h2>Pensado para conectar talento y oportunidades</h2>

          <p>
            Desde la creación de un perfil profesional hasta la gestión completa
            de un proyecto de casting
          </p>
        </div>

        <div className="how-it-works-grid">
          <div className="how-it-works-card">
            <span className="card-label">Artistas</span>

            <div className="steps-list">
              <Step
                number="01"
                title="Creá tu perfil"
                description="Reuní fotos, videos, experiencia y datos profesionales en una presentación clara y siempre actualizada"
              />

              <Step
                number="02"
                title="Compartí tu trabajo"
                description="Usá un único enlace para presentarte en castings, convocatorias o nuevas oportunidades"
              />

              <Step
                number="03"
                title="Generá conexiones"
                description="Permití que castineras, productoras y equipos de trabajo conozcan tu recorrido artístico"
              />
            </div>
          </div>

          <div className="how-it-works-card">
            <span className="card-label">Castings</span>

            <div className="steps-list">
              <Step
                number="01"
                title="Creá un proyecto"
                description="Definí búsquedas, reuní perfiles y organizá toda la información relevante desde un solo lugar"
              />

              <Step
                number="02"
                title="Descubrí talento"
                description="Explorá perfiles, guardá favoritos y armá selecciones según las necesidades de cada producción"
              />

              <Step
                number="03"
                title="Gestioná el proceso"
                description="Compartí candidatos, seguí postulaciones y avanzá con mayor claridad hasta la decisión final"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type StepProps = {
  number: string;
  title: string;
  description: string;
};

function Step({ number, title, description }: StepProps) {
  return (
    <article className="step-item">
      <div className="step-number">{number}</div>

      <div className="step-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

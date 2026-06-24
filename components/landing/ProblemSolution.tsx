import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import "./../../styles/problemsolution.css";

type ProductCardType = {
  tag: string;
  title: string;
  features: string[];
  image: string;
  imageAlt: string;
  buttonLabel: string;
  href: string;
  variant: "primary" | "secondary";
};

const productCards: ProductCardType[] = [
  {
    tag: "Para talentos",
    title: "Perfil profesional online",
    features: [
      "Presentá tu trabajo con una ficha clara y profesional",
      "Reuní fotos, videos, experiencia y datos actualizados",
      "Compartí tu perfil con un enlace listo para enviar",
      "Conocé el alcance de tu perfil con estadísticas de visualización",
    ],
    image: "/images/perfil.jpg",
    imageAlt: "Perfil profesional de talento en La Corriente",
    buttonLabel: "Potenciar mi perfil",
    href: "/registro/talento",
    variant: "primary",
  },
  {
    tag: "Para casting",
    title: "Gestión de proyectos",
    features: [
      "Organizá proyectos de casting desde un único lugar",
      "Encontrá perfiles adecuados con búsquedas más ágiles",
      "Guardá favoritos y armá selecciones por proyecto",
      "Hacé seguimiento de postulaciones y etapas del proceso",
      "Creá shortlist claros para presentar",
    ],
    image: "/images/casting.jpg",
    imageAlt: "Dashboard de gestión de casting en La Corriente",
    buttonLabel: "Optimizar mi trabajo",
    href: "/registro/casting",
    variant: "secondary",
  },
];

export default function ProblemSolution() {
  return (
    <section className="section problem-solution" id="solucion">
      <div className="problem-solution__panel">
        <div className="problem-solution__content">
          <span className="problem-solution__eyebrow">Problema y solución</span>

          <h2>
            Cuando la información se dispersa, las oportunidades se
            <span> pierden</span>
          </h2>

          <p>
            Los talentos necesitan mostrar su trabajo de forma profesional. Los
            equipos de casting necesitan encontrar, evaluar y organizar perfiles
            rápidamente. Sin una estructura común, el proceso se vuelve más
            lento, menos visible y más difícil de gestionar
          </p>

          <h3>
            Una plataforma pensada para ambos lados del <span>casting</span>
          </h3>

          <p>
            La Corriente centraliza perfiles profesionales y herramientas de
            gestión para que talentos, directores de casting y productores
            trabajen sobre la misma información, con mayor claridad, seguimiento
            y organización
          </p>
        </div>

        <div className="problem-solution__grid">
          {productCards.map((card) => (
            <ProductCard key={card.href} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ card }: { card: ProductCardType }) {
  const { tag, title, features, image, imageAlt, buttonLabel, href, variant } =
    card;

  return (
    <article className={`product-card product-card--${variant}`}>
      <div className="product-card__media">
        <Image
          src={image}
          alt={imageAlt}
          width={640}
          height={480}
          className="product-card__image"
          priority
        />
      </div>

      <div className="product-card__body">
        <span className="product-card__tag">{tag}</span>

        <h4>{title}</h4>

        <ul className="product-card__features">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <Button href={href} variant={variant}>
          {buttonLabel}
        </Button>
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import "./../../styles/productfeatures.css";

const artistFeatures = [
  "Perfil profesional online",
  "Fotos, videos y experiencia actualizados",
  "Un enlace listo para compartir",
  "Estadísticas de visualización y alcance",
  "Mayor visibilidad frente a producciones y castings",
];

const castingFeatures = [
  "Proyectos de casting centralizados para una gestión eficiente",
  "Motor de búsqueda que filtra y encuentra el talento adecuado en menos tiempo",
  "Datos y archivos multimedia de los talentos",
  "Control y seguimiento de cada etapa del proceso de selección",
  "Asistencia para migrar bases de datos",
];

export default function ProductFeatures() {
  return (
    <section className="section product-features" id="talentos">
      <FeatureBlock
        eyebrow="Talento"
        title="Tu trabajo presentado como merece"
        description="Creá una presentación profesional con tu experiencia, material audiovisual y habilidades"
        features={artistFeatures}
        visual={
          <ScreenshotStack
            images={["/images/talento1.png", "/images/talento2.png"]}
          />
        }
      />

      <div id="casting" className="section-anchor">
        <FeatureBlock
          eyebrow="Casting"
          title="Del primer perfil a la selección final"
          description="Ordená búsquedas, evaluá perfiles y mantené cada decisión del proceso en un mismo flujo de trabajo"
          features={castingFeatures}
          visual={
            <ScreenshotStack
              images={["/images/casting-a.png", "/images/casting-b.png"]}
            />
          }
          reverse
        />
      </div>
    </section>
  );
}

type FeatureBlockProps = {
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  visual: React.ReactNode;
  reverse?: boolean;
};

function FeatureBlock({
  eyebrow,
  title,
  description,
  features,
  visual,
  reverse = false,
}: FeatureBlockProps) {
  return (
    <article
      className={`feature-block ${reverse ? "feature-block--reverse" : ""}`}
    >
      <div className="feature-block__content">
        <span className="feature-block__eyebrow">{eyebrow}</span>

        <h2>{title}</h2>

        <p>{description}</p>

        <ul className="feature-list">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="feature-block__visual">{visual}</div>
    </article>
  );
}

type ScreenshotStackProps = {
  images: string[];
};

function ScreenshotStack({ images }: ScreenshotStackProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <div className="screenshot-stack">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`screenshot-card ${
              index === 0
                ? "screenshot-card--primary"
                : "screenshot-card--secondary"
            }`}
            onClick={() => setSelectedImage(image)}
            aria-label="Ampliar captura"
          >
            <Image
              src={image}
              alt=""
              width={1920}
              height={1080}
              className="screenshot-image"
            />
          </button>
        ))}
      </div>

      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </>
  );
}

type LightboxProps = {
  image: string | null;
  onClose: () => void;
};

function Lightbox({ image, onClose }: LightboxProps) {
  if (!image) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Cerrar imagen ampliada"
        >
          ×
        </button>

        <Image
          src={image}
          alt=""
          width={1920}
          height={1080}
          className="lightbox__image"
          priority
        />
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import { ArrowUp, BookOpen, Heart, MessageCircle, Music, Sun } from "lucide-react";
import { Button, ButtonLink, Container, SectionHeading } from "../../components/garden/controls";
import { AngelIllustration, CloudDivider, CloudFrame, StarDecoration } from "../../components/garden/illustrations";
import fishing from "../../components/garden/art/fishing.webp";
import { MotionExample, SceneControls, VacancyExample } from "./examples";
import "../../components/garden/theme.css";
import "./preview.css";

export const metadata = { title: "Guía de estilos · Ángel de la Guarda", robots: { index: false } };

const palette = [
  ["Azul Francia", "blue", "#064BA8"],
  ["Turquesa", "turquoise", "#009BB3"],
  ["Azul profundo", "ink", "#17365D"],
  ["Celeste claro", "sky", "#EFFBFF"],
  ["Amarillo pastel", "sun", "#FFD966"],
  ["Blanco", "white", "#FFFFFF"],
  ["Turquesa oscuro", "teal", "#007283"],
];

export default function DesignPreview() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="garden preview" id="inicio">
      <div className="sky-scene">
        <Container>
          <header className="guide-bar">
            <span><StarDecoration /> Guía de estilos</span>
            <nav aria-label="Secciones de la guía">
              <a href="#colores">Colores</a>
              <a href="#tipografia">Tipografía</a>
              <a href="#botones">Botones</a>
              <a href="#movimiento">Movimiento</a>
            </nav>
            <SceneControls />
          </header>
          <div className="scene">
            <div className="angel-flight"><AngelIllustration /></div>
            <div className="introduction">
              <h1 className="garden-title"><span>Jardín Maternal</span>{" "}Ángel de la Guarda</h1>
              <svg viewBox="0 0 260 22" aria-hidden="true">
                <path fill="var(--sun)" d="M3 17Q85-11 251 11Q266 16 253 18Q103 6 6 22Q-2 22 3 17"/>
              </svg>
              <p>Crecer, jugar y descubrir juntos cada día.</p>
              <VacancyExample />
            </div>
            <CloudFrame src={fishing} alt="Juego de pesca con peces de papel de colores y una caña de madera" />
            <StarDecoration className="star first" />
            <StarDecoration className="star second" />
            <StarDecoration className="star third" />
            <StarDecoration className="star fourth" />
          </div>
        </Container>
        <CloudDivider />
      </div>
      <Container className="samples">
        <section id="colores">
          <SectionHeading>Paleta de colores</SectionHeading>
          <ul className="swatches">
            {palette.map(([label, token, hex]) => (
              <li key={token}>
                <span style={{ backgroundColor: `var(--${token})` }} />
                <strong>{label}</strong><code>{hex}</code>
              </li>
            ))}
          </ul>
        </section>
        <section id="tipografia">
          <SectionHeading>Tipografía</SectionHeading>
          <div className="type-samples">
            <div>
              <p className="garden-subtitle">Fredoka</p>
              <p className="garden-heading">Un cielo de colores</p>
              <p>Títulos y subtítulos · Pesos 500, 600 y 700</p>
            </div>
            <div>
              <p className="garden-subtitle">Nunito Sans</p>
              <p>Entre canciones y cuentos, cada día encontramos una nueva forma de jugar.</p>
              <p>Lectura y botones · Pesos 400 y 800</p>
            </div>
          </div>
        </section>
        <section id="botones">
          <SectionHeading>Botones e iconos</SectionHeading>
          <div className="actions">
            <ButtonLink href="#inicio" variant="primary"><ArrowUp aria-hidden="true" /> Volver al inicio</ButtonLink>
            <ButtonLink href="#movimiento">Ver movimiento</ButtonLink>
            <Button disabled>Deshabilitado</Button>
          </div>
          <div className="icons" aria-hidden="true">
            <Heart /><BookOpen /><Sun /><Music /><MessageCircle />
          </div>
        </section>
        <section id="movimiento">
          <SectionHeading>Movimiento</SectionHeading>
          <MotionExample />
        </section>
      </Container>
    </main>
  );
}

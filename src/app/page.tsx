import { Rooms } from "../components/home/rooms";
import { About } from "../components/home/about";
import { getHomeContent, type HomeContent } from "../content/home";
import { Container } from "../components/garden/controls";
import { AngelIllustration } from "../components/garden/illustrations";
import { GardenScene } from "../components/garden/scene";
import { SiteHeader } from "../components/home/header";
import { PreviewArt } from "../components/home/preview-art";
import { VacancyButton, VacancyDialog } from "../components/home/vacancy";
import "../components/garden/theme.css";
import "./home.css";

function GardenLogo({ category, name }: Pick<HomeContent, "category" | "name">) {
  return (
    <a className="garden-logo" href="#inicio" aria-label={`${category} ${name}, inicio`}>
      <AngelIllustration />
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="upper" d="M10 50a40 40 0 0 1 80 0" />
          <path id="lower" d="M3 50a47 47 0 0 0 94 0" />
        </defs>
        <text textAnchor="middle"><textPath href="#upper" startOffset="50%">{category}</textPath></text>
        <text textAnchor="middle"><textPath href="#lower" startOffset="50%">{name}</textPath></text>
      </svg>
    </a>
  );
}

function SectionPreviews({ previews }: Pick<HomeContent, "previews">) {
  return (
    <section className="section-previews">
      <Container>
        <div className="preview-list">
          {previews.map(({ id, title, description }) => (
            <article key={id}>
              <PreviewArt id={id} />
              <h2 className="garden-subtitle" id={id} tabIndex={-1}>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="preview-note">Contenido de ejemplo</p>
      </Container>
    </section>
  );
}

export default function Home() {
  const content = getHomeContent();
  const destinations = [{ id: "inicio", title: "Inicio" },
    { id: "nosotros", title: content.about.title },
    { id: "salas", title: "Salas" },
    ...content.previews.map(({ id, title }) => ({ id, title }))];

  return (
    <div className="garden home">
      <VacancyDialog message={content.message}>
        <SiteHeader destinations={destinations}
          logo={<GardenLogo category={content.category} name={content.name} />} />
        <main id="inicio" tabIndex={-1}>
          <GardenScene content={content} action={<VacancyButton />} />
          <About about={content.about} />
          <Rooms rooms={content.rooms} />
          <SectionPreviews previews={content.previews} />
        </main>
      </VacancyDialog>
    </div>
  );
}

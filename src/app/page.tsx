import { Rooms } from "../components/home/rooms";
import { About } from "../components/home/about";
import { getHomeContent } from "../content/home";
import { Albums } from "../components/gallery/albums";
import { GardenScene } from "../components/garden/scene";
import { SiteHeader } from "../components/home/header";
import { VacancyButton, VacancyDialog } from "../components/home/vacancy";
import "../components/garden/theme.css";
import "./home.css";

export default function Home() {
  const content = getHomeContent();

  return (
    <div className="garden home">
      <VacancyDialog message={content.message}>
        <SiteHeader category={content.category} name={content.name} about={content.about.title} />
        <main id="inicio" tabIndex={-1}>
          <GardenScene content={content} action={<VacancyButton />} />
          <About about={content.about} />
          <Rooms rooms={content.rooms} />
          <Albums preview />
        </main>
      </VacancyDialog>
    </div>
  );
}

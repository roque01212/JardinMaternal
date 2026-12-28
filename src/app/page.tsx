import { SiteFooter } from "../components/home/footer";
import { About } from "../components/home/about";
import { getHomeContent } from "../content/home";
import { GardenScene } from "../components/garden/scene";
import { SiteHeader } from "../components/home/header";
import { VacancyButton, VacancyDialog } from "../components/home/vacancy";
import "../components/garden/theme.css";
import "./home.css";

export default function Home() {
  const content = getHomeContent();

  return (
    <div className="garden home">
      <VacancyDialog>
        <SiteHeader category={content.category} name={content.name} />
        <main id="inicio" tabIndex={-1}>
          <GardenScene content={content} action={<VacancyButton />} />
          <About about={content.about} />
        </main>
        <SiteFooter />
      </VacancyDialog>
    </div>
  );
}

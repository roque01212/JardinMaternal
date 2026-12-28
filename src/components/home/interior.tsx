import { SiteFooter } from "./footer";
import { VacancyDialog } from "./vacancy";
import type { ReactNode } from "react";
import { getHomeContent } from "../../content/home";
import { Container } from "../garden/controls";
import { AngelIllustration, CloudDivider, StarDecoration } from "../garden/illustrations";
import { SiteHeader } from "./header";
import "../garden/theme.css";
import "../../app/home.css";

type InteriorProps = {
  page: "/salas" | "/galeria" | "/novedades" | "/inscripciones";
  children: ReactNode;
};

export function Interior({ page, children }: InteriorProps) {
  const { category, name } = getHomeContent();
  return (
    <div className="garden home interior">
      <VacancyDialog enrollment={page === "/inscripciones"}>
        <SiteHeader category={category} name={name} page={page} />
        <main>{children}</main>
        <SiteFooter />
      </VacancyDialog>
    </div>
  );
}

type IntroProps = {
  title: string;
  description: string;
  note?: string;
  art?: ReactNode;
};

export function PageIntro({ title, description, note, art }: IntroProps) {
  return (
    <div className="page-sky">
      <Container>
        <div className="page-masthead">
          {art ?? <StarDecoration />}
          <h1 className="garden-title">{title}</h1>
          <AngelIllustration />
        </div>
        <p>{description}</p>
        {note && <p className="page-note">{note}</p>}
      </Container>
      <CloudDivider />
    </div>
  );
}

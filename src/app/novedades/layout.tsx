import type { ReactNode } from "react";
import { SiteHeader } from "../../components/home/header";
import { getHomeContent } from "../../content/home";
import "../../components/garden/theme.css";
import "../home.css";
import "./news.css";

export const metadata = { title: "Novedades | Jardín Maternal Ángel de la Guarda" };

export default function NewsLayout({ children }: { children: ReactNode }) {
  const { category, name, about } = getHomeContent();
  return (
    <div className="garden home news">
      <SiteHeader category={category} name={name} about={about.title} news />
      <main>{children}</main>
    </div>
  );
}

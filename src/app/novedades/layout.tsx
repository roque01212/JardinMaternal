import type { ReactNode } from "react";
import { Interior } from "../../components/home/interior";
import "./news.css";

export const metadata = { title: "Novedades | Jardín Maternal Ángel de la Guarda" };

export default function NewsLayout({ children }: { children: ReactNode }) {
  return <Interior page="/novedades"><div className="news">{children}</div></Interior>;
}

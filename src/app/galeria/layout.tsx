import type { ReactNode } from "react";
import { Interior } from "../../components/home/interior";
import "../../components/gallery/gallery.css";

export const metadata = { title: "Galería | Jardín Maternal Ángel de la Guarda" };

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return (
    <Interior page="/galeria">
      <div className="gallery-page">{children}</div>
    </Interior>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "../../components/garden/controls";
import "../../components/garden/theme.css";
import "../../components/gallery/gallery.css";

export const metadata = { title: "Galería | Jardín Maternal Ángel de la Guarda" };

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return (
    <main className="garden gallery-page">
      <Container>
        <Link className="gallery-back" href="/#galeria"><ArrowLeft aria-hidden /> Volver a Inicio</Link>
        {children}
      </Container>
    </main>
  );
}

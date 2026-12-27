import { ButtonLink } from "../../components/garden/controls";

export default function MissingAlbum() {
  return (
    <section className="album-detail">
      <h1 className="garden-heading">Este álbum no está disponible</h1>
      <ButtonLink href="/galeria">Volver a la galería</ButtonLink>
    </section>
  );
}

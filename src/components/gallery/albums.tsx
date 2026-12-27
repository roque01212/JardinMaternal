import { ArrowRight } from "lucide-react";
import { getPublicAlbums } from "../../content/gallery";
import { ButtonLink } from "../garden/controls";
import { GalleryArt } from "../home/preview-art";
import { Picture } from "./viewer";
import "./gallery.css";

export function AlbumDate({ date }: { date: string }) {
  return <time dateTime={date}>{new Date(date).toLocaleDateString("es-AR", {
    dateStyle: "long", timeZone: "UTC",
  })}</time>;
}

export function Albums({ preview = false }: { preview?: boolean }) {
  const albums = getPublicAlbums();
  const Heading = preview ? "h2" : "h1";
  const Title = preview ? "h3" : "h2";
  return (
    <section className="albums">
      <Heading className="garden-heading" id="galeria" tabIndex={-1}>
        <GalleryArt />Galería
      </Heading>
      <p className="example-note">Álbumes de ejemplo con imágenes generadas</p>
      {!albums.length ? <p>Todavía no hay álbumes para mostrar</p> : (
        <div className="album-grid">
          {albums.slice(0, preview ? 3 : albums.length).map(album => (
            <a key={album.slug} href={"/galeria/" + album.slug} className="album-cover">
              <span className="album-print"><Picture photo={album.cover} /></span>
              <Title className="garden-subtitle">{album.title}</Title>
              <p><AlbumDate date={album.date} /> · {album.count} {album.count === 1 ? "foto" : "fotos"}</p>
            </a>
          ))}
        </div>
      )}
      {preview && albums.length > 0 && (
        <ButtonLink variant="primary" href="/galeria">Ver toda la galería <ArrowRight aria-hidden /></ButtonLink>
      )}
    </section>
  );
}

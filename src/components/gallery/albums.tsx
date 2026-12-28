import { getPublicAlbums } from "../../content/gallery";
import { PageIntro } from "../home/interior";
import { GalleryArt } from "../home/preview-art";
import { Picture } from "./viewer";
import "./gallery.css";

export function AlbumDate({ date }: { date: string }) {
  return <time dateTime={date}>{new Date(date).toLocaleDateString("es-AR", {
    dateStyle: "long", timeZone: "UTC",
  })}</time>;
}

export function Albums() {
  const albums = getPublicAlbums();
  return (
    <div className="albums">
      <PageIntro title="Galería" art={<GalleryArt />}
        description="Recorré en fotos los paseos, festejos y juegos del jardín."
        note="Álbumes de ejemplo con imágenes generadas" />
      {!albums.length ? <p>Todavía no hay álbumes para mostrar</p> : (
        <div className="album-grid">
          {albums.map(album => (
            <a key={album.slug} href={"/galeria/" + album.slug} className="album-cover">
              <span className="album-print"><Picture photo={album.cover} /></span>
              <h2 className="garden-subtitle">{album.title}</h2>
              <p><AlbumDate date={album.date} /> · {album.count} {album.count === 1 ? "foto" : "fotos"}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

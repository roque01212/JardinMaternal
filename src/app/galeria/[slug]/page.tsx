import { notFound } from "next/navigation";
import { AlbumDate } from "../../../components/gallery/albums";
import { Viewer } from "../../../components/gallery/viewer";
import { ButtonLink } from "../../../components/garden/controls";
import { getPublicAlbum } from "../../../content/gallery";

export default async function AlbumPage({ params }: PageProps<"/galeria/[slug]">) {
  const album = getPublicAlbum((await params).slug);
  if (!album) notFound();
  return (
    <article className="album-detail">
      <AlbumDate date={album.date} />
      <h1 className="garden-heading">{album.title}</h1>
      <p>{album.description}</p>
      <p className="example-note">Álbum de ejemplo con imágenes generadas</p>
      <Viewer photos={album.photos} />
      <ButtonLink href="/galeria">Ver todos los álbumes</ButtonLink>
    </article>
  );
}

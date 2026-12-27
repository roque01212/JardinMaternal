import { existsSync } from "node:fs";
import { join } from "node:path";

export type Photo = { id: string; src: string; alt: string };
type Album = {
  slug: string;
  title: string;
  date: string;
  description: string;
  coverId: string;
  photos: (Photo & { isPublic: boolean })[];
};

function pictures(name: string, descriptions: string[]) {
  return descriptions.map((alt, index) => {
    const id = name + "-" + (index + 1);
    return { id, src: "/gallery/" + id + ".webp", alt, isPublic: true };
  });
}

const examples: Album[] = [
  {
    slug: "manos-de-colores", title: "Manos de colores", date: "2026-12-10",
    description: "Mezclamos témperas y dejamos nuestras huellas en un mural compartido.",
    coverId: "paint-1", photos: pictures("paint", [
      "Un sol pintado con los dedos junto a potes de témpera",
      "Pinceles en pintura roja, amarilla y azul",
      "Huellas de manos de tres colores sobre papel blanco",
    ]),
  },
  {
    slug: "la-huerta", title: "Nuestra huerta", date: "2026-11-24",
    description: "Sembramos, regamos y seguimos los cambios de las plantas hasta la cosecha.",
    coverId: "garden-1", photos: pictures("garden", [
      "Brotes en macetas de barro junto a una regadera",
      "Semillas en una pala naranja sobre la tierra",
      "Tomates de distintos colores madurando en la planta",
    ]),
  },
  {
    slug: "musica", title: "A puro ritmo", date: "2026-11-12",
    description: "Probamos cómo suena cada instrumento y jugamos a repetir ritmos en ronda.",
    coverId: "music-1", photos: pictures("music", [
      "Xilofón y dos maracas de colores", "Tambor con dos baquetas de madera",
      "Pandereta con cintas de colores",
    ]),
  },
  {
    slug: "cuentos", title: "Hora del cuento", date: "2026-10-20",
    description: "Elegimos un cuento y les damos voz a sus personajes con títeres.",
    coverId: "books-1", photos: pictures("books", [
      "Libro ilustrado abierto entre almohadones", "Títeres de zorro, conejo, oso y erizo",
      "Canasta con libros de cuentos ilustrados",
    ]),
  },
  {
    slug: "construcciones", title: "Pequeños constructores", date: "2026-10-05",
    description: "Armamos torres y caminos con piezas de madera de distintas formas.",
    coverId: "blocks-1", photos: pictures("blocks", [
      "Castillo de bloques de madera", "Tren de juguete con dos vagones",
      "Arcos de madera apilados formando un arcoíris",
    ]),
  },
  {
    slug: "patio", title: "Juegos en el patio", date: "2026-09-21",
    description: "Recibimos la primavera con pelotas, recorridos y burbujas al aire libre.",
    coverId: "play-1", photos: pictures("play", [
      "Pelotas sobre un paracaídas multicolor", "Circuito de aros en el pasto",
      "Burbujas de jabón flotando en el patio",
    ]),
  },
];

export function getPublicAlbums(source = examples) {
  return source.flatMap(({ slug, title, date, coverId, photos }) => {
    const visible = photos.filter(isVisible);
    const cover = visible.find(photo => photo.id === coverId) ?? visible[0];
    return cover ? [{ slug, title, date, cover, count: visible.length }] : [];
  }).sort((a, b) => b.date.localeCompare(a.date));
}

function isVisible(photo: Album["photos"][number]) {
  return photo.isPublic && photo.alt.trim() && photo.src &&
    existsSync(join(process.cwd(), "public", photo.src));
}

export function getPublicAlbum(slug: string, source = examples) {
  const album = source.find(item => item.slug === slug);
  const photos = album?.photos.filter(isVisible);
  if (!album || !photos?.length) return;
  return { title: album.title, date: album.date, description: album.description, photos };
}

export function getPublicPhoto(id: string) {
  return examples.flatMap(album => album.photos).find(photo => photo.id === id && isVisible(photo));
}

import { getPublicPhoto } from "./gallery";

type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
  coverId?: string;
  status: "draft" | "published";
};

const examples: Post[] = [
  {
    slug: "inscripciones-2027", title: "Inscripciones abiertas para el ciclo 2027",
    date: "2026-12-15", status: "published", coverId: "blocks-1",
    summary: "¿Están pensando en el jardín para el año que viene? Les contamos cómo conocer las salas de 1 a 4 años.",
    paragraphs: [
      "El primer paso es una charla con la dirección. Nos gusta saber qué le interesa a cada chico, cómo son sus días y qué esperan las familias de este primer encuentro con el jardín.",
      "Durante la visita recorremos las salas y el patio. También conversamos sobre los horarios, el período de adaptación y las dudas que suelen aparecer antes de empezar.",
      "Para consultar por una sala, pueden preparar un mensaje desde «Consultar vacantes» en Inicio. La disponibilidad y la inscripción se confirman con la dirección.",
    ],
  },
  {
    slug: "una-manana-en-la-huerta", title: "Una mañana en nuestra huerta",
    date: "2026-11-24", status: "published", coverId: "garden-1",
    summary: "En las macetas aparecieron los primeros brotes. ¿Cómo sabemos cuándo necesitan agua?",
    paragraphs: [
      "Antes de buscar la regadera, tocamos la tierra con la punta de los dedos. En algunas macetas estaba fresca y húmeda. En otras se deshacía como arena.",
      "Regamos las que estaban secas y dibujamos las hojitas nuevas. Dejamos los dibujos cerca de la ventana para compararlos con lo que encontremos la semana que viene.",
    ],
  },
  {
    slug: "musica-en-familia", title: "Taller de música en familia",
    date: "2026-11-12", status: "published", coverId: "music-1",
    summary: "Con palmas, tambores y maracas inventamos un juego de ecos para repetir en casa.",
    paragraphs: [
      "Una familia abrió la ronda con dos palmadas. Del otro lado, un tambor le contestó con dos golpes. Después fue el turno de las maracas y hasta de los pies.",
      "Para jugar en casa alcanza con elegir un sonido y esperar la respuesta. Prueben hacerlo muy despacio o dejar una pausa larga. A veces lo más divertido es adivinar cuándo vuelve a empezar.",
    ],
  },
  {
    slug: "dia-de-los-jardines", title: "Celebramos el Día de los Jardines",
    date: "2026-05-28", status: "published", coverId: "paint-3",
    summary: "Las cuatro salas se encontraron frente a un papel enorme para pintar un mural entre todos.",
    paragraphs: [
      "Desenrollamos el papel en el patio y repartimos bandejas de témpera. Los más chicos dejaron huellas con las manos y los más grandes las convirtieron en flores, pájaros y soles.",
      "Cuando la pintura se secó, llevamos el mural a la entrada. A la salida, cada familia buscó entre los colores las marcas de su sala.",
    ],
  },
];

export function getPublishedNews(source = examples) {
  return source.filter(post => post.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(post => ({ ...post, cover: post.coverId ? getPublicPhoto(post.coverId) : undefined }));
}

export function getNewsPost(slug: string, source = examples) {
  return getPublishedNews(source).find(post => post.slug === slug);
}

export type NewsPost = ReturnType<typeof getPublishedNews>[number];

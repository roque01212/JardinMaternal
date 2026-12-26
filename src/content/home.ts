import type { StaticImageData } from "next/image";
import care from "../components/home/art/care.webp";
import play from "../components/home/art/play.webp";
import art from "../components/home/art/art.webp";
import growth from "../components/home/art/growth.webp";
import family from "../components/home/art/family.webp";
import rest from "../components/home/art/rest.webp";
import room from "../components/home/art/room.webp";

type AboutContent = {
  title: string;
  paragraphs: string[];
  image?: { src: StaticImageData; alt: string };
  heading: string;
  pillars: { id: string; title: string; description: string; art?: StaticImageData }[];
};

const about: AboutContent = {
  title: "Nosotros",
  paragraphs: [
    "En Jardín Maternal Ángel de la Guarda creemos que los primeros años son el comienzo de grandes descubrimientos.",
    "Somos un espacio pensado para acompañar a cada niño y niña en su crecimiento, respetando sus tiempos, su individualidad y sus emociones.",
    "Trabajamos junto a las familias para construir un entorno de confianza, donde aprender, jugar y crecer sea una experiencia llena de alegría.",
  ],
  image: { src: room, alt: "Sala de ejemplo con mesas de madera, juguetes y dibujos en las paredes" },
  heading: "¿Por qué elegirnos?",
  pillars: [
    { id: "care", art: care, title: "Crecer con cariño",
      description: "Acompañamos la adaptación respetando los tiempos de cada chico." },
    { id: "play", art: play, title: "Aprender jugando",
      description: "Exploramos colores, sonidos, texturas y movimiento a través del juego." },
    { id: "art", art: art, title: "Creatividad y expresión",
      description: "Pintamos, cantamos y exploramos distintas formas de movernos." },
    { id: "growth", art: growth, title: "Autonomía y desarrollo",
      description: "Acompañamos pequeños logros como elegir un juego o guardar los materiales." },
    { id: "family", art: family, title: "Familia y jardín",
      description: "Compartimos los pequeños descubrimientos de cada día con las familias." },
    { id: "rest", art: rest, title: "Cuidado y bienestar",
      description: "Alternamos momentos de juego y descanso según las necesidades de cada chico." },
  ],
};

const previews = [
  { id: "salas", title: "Salas", description: "Descubrí los espacios para jugar y aprender." },
  { id: "galeria", title: "Galería", description: "Explorá una muestra ilustrada de las actividades." },
] as const;

export function getHomeContent() {
  return {
    category: "Jardín Maternal",
    name: "Ángel de la Guarda",
    tagline: "Crecer, jugar y descubrir juntos cada día.",
    fishingAlt: "Juego de pesca con peces de papel de colores y una caña de madera",
    message: "Hola, quisiera consultar por la disponibilidad de vacantes en el Jardín Maternal Ángel de la Guarda. ¡Muchas gracias!",
    about,
    previews,
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;

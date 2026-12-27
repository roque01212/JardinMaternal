import type { StaticImageData } from "next/image";
import care from "../components/home/art/care.webp";
import play from "../components/home/art/play.webp";
import art from "../components/home/art/art.webp";
import growth from "../components/home/art/growth.webp";
import family from "../components/home/art/family.webp";
import rest from "../components/home/art/rest.webp";
import room from "../components/home/art/room.webp";

import movement from "../components/home/art/room-1.webp";
import kitchen from "../components/home/art/room-2.webp";
import painting from "../components/home/art/room-3.webp";
import blocks from "../components/home/art/room-4.webp";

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

type Room = {
  id: string;
  title: string;
  description?: string;
  image?: { src: StaticImageData; alt: string };
};

const rooms: Room[] = [
  {
    id: "one",
    title: "Sala de 1 año",
    description: "Una pelota que rueda invita a ir detrás de ella. Entre rampas blandas y juegos con distintas texturas, acompañamos a cada chico a explorar el espacio a su ritmo.",
    image: { src: movement, alt: "Rampa y escalones acolchados junto a pelotas de distintas texturas" },
  },
  {
    id: "two",
    title: "Sala de 2 años",
    description: "¿Qué cocinamos hoy? Jugamos a preparar la comida, poner la mesa e invitar a los amigos. Al recrear escenas de todos los días, practicamos nuevas palabras y aprendemos a compartir.",
    image: { src: kitchen, alt: "Cocinita de madera con utensilios y alimentos de juguete" },
  },
  {
    id: "three",
    title: "Sala de 3 años",
    description: "Mezclamos témperas para descubrir nuevos colores. Cada chico elige qué pintar y después nos cuenta la historia de su dibujo.",
    image: { src: painting, alt: "Arcoíris en un caballete junto a pinceles y témperas" },
  },
  {
    id: "four",
    title: "Sala de 4 años",
    description: "Construimos una ciudad entre todos. Decidimos por dónde pasan las calles, probamos cómo sostener un puente y buscamos otras maneras de armarlo si se cae.",
    image: { src: blocks, alt: "Ciudad con un puente construido con bloques de madera de colores" },
  },
];

const previews = [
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
    rooms,
    previews,
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;

const previews = [
  { id: "nosotros", title: "Nosotros", description: "Conocé la propuesta educativa del jardín." },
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
    previews,
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;

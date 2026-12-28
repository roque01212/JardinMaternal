import { Interior, PageIntro } from "../../components/home/interior";
import { Rooms } from "../../components/home/rooms";
import { getHomeContent } from "../../content/home";

export const metadata = { title: "Salas | Jardín Maternal Ángel de la Guarda" };

export default function RoomsPage() {
  const { rooms } = getHomeContent();
  return (
    <Interior page="/salas">
      <PageIntro title="Nuestras salas"
        description={rooms.length ? "Conocé cómo jugamos y aprendemos de 1 a 4 años." : "Estamos preparando la información de las salas."}
        note={rooms.length ? "Imágenes ilustrativas y textos de ejemplo" : undefined} />
      <Rooms rooms={rooms} />
    </Interior>
  );
}

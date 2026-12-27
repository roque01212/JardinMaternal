import Image from "next/image";
import type { HomeContent } from "../../content/home";
import { Container } from "../garden/controls";
import { VacancyButton } from "./vacancy";

export function Rooms({ rooms }: Pick<HomeContent, "rooms">) {
  return (
    <section className="rooms" aria-labelledby="salas">
      <Container>
        <h2 className="garden-heading" id="salas" tabIndex={-1}>Nuestras salas</h2>
        <p className="rooms-note">
          {rooms.length ? "Imágenes ilustrativas y textos de ejemplo" : "Estamos preparando la información de las salas"}
        </p>
        {rooms.map(({ id, title, image, description }) => (
          <article key={id} className="room-row">
            {image && (
              <div className="room-frame">
                <Image src={image.src} alt={image.alt} sizes="(min-width: 768px) 42vw, 84vw" />
              </div>
            )}
            <div className="room-copy">
              <h3 className="garden-subtitle">{title}</h3>
              {description && <p>{description}</p>}
            </div>
          </article>
        ))}
        <VacancyButton />
      </Container>
    </section>
  );
}

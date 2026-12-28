import Image from "next/image";
import type { HomeContent } from "../../content/home";
import { Container } from "../garden/controls";
import { VacancyButton } from "./vacancy";

export function Rooms({ rooms }: Pick<HomeContent, "rooms">) {
  return (
    <div className="rooms">
      <Container>
        {rooms.map(({ id, title, image, description }) => (
          <article key={id} className="room-row">
            {image && (
              <div className="room-frame">
                <Image src={image.src} alt={image.alt} sizes="(min-width: 768px) 42vw, 84vw" />
              </div>
            )}
            <div className="room-copy">
              <h2 className="garden-subtitle">{title}</h2>
              {description && <p>{description}</p>}
            </div>
          </article>
        ))}
        <VacancyButton />
      </Container>
    </div>
  );
}

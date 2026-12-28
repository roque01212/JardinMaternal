import Image from "next/image";
import type { HomeContent } from "../../content/home";
import { Container } from "../garden/controls";
import { PillarArt } from "./pillar-art";
import "./about.css";

export function About({ about }: Pick<HomeContent, "about">) {
  const paragraphs = about.paragraphs.filter((text) => text.trim());
  const pillars = about.pillars.filter(({ title, description }) => title.trim() && description.trim());
  const empty = !paragraphs.length && !pillars.length;

  return (
    <section className="about" aria-labelledby="nosotros">
      <Container>
        <div className="about-intro">
          <div>
            <h2 className="garden-heading" id="nosotros" tabIndex={-1}>{about.title}</h2>
            {empty ? <p>Pronto vamos a compartir nuestra propuesta educativa.</p> : (
              <>
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
                <p className="preview-note">Contenido de ejemplo</p>
              </>
            )}
          </div>
          {about.image && paragraphs.length > 0 && (
            <div className="room-frame">
              <Image src={about.image.src} alt={about.image.alt} sizes="(min-width: 1024px) 44vw, 90vw" />
            </div>
          )}
        </div>
        {pillars.length > 0 && (
          <div className="proposal">
            <h3 className="garden-heading">{about.heading}</h3>
            <ul className="pillars">
              {pillars.map(({ id, title, description, art }) => (
                <li key={id}>
                  {art && <PillarArt image={art} />}
                  <h4 className="garden-subtitle">{title}</h4>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}

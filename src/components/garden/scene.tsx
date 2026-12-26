import type { ReactNode } from "react";
import type { HomeContent } from "../../content/home";
import { Container } from "./controls";
import { AngelIllustration, CloudDivider, CloudFrame, StarDecoration } from "./illustrations";
import fishing from "./art/fishing.webp";
import "./scene.css";

type SceneProps = {
  content: HomeContent;
  action: ReactNode;
  children?: ReactNode;
};

export function GardenScene({ content, action, children }: SceneProps) {
  return (
    <div className="sky-scene">
      {children}
      <Container>
        <div className="scene">
          <div className="angel-flight"><AngelIllustration /></div>
          <div className="introduction">
            <h1 className="garden-title"><span>{content.category}</span>{" "}{content.name}</h1>
            <svg viewBox="0 0 260 22" aria-hidden="true">
              <path fill="var(--sun)" d="M3 17Q85-11 251 11Q266 16 253 18Q103 6 6 22Q-2 22 3 17"/>
            </svg>
            <p>{content.tagline}</p>
            {action}
          </div>
          <CloudFrame src={fishing} alt={content.fishingAlt} />
          <StarDecoration className="star first" />
          <StarDecoration className="star second" />
          <StarDecoration className="star third" />
          <StarDecoration className="star fourth" />
        </div>
      </Container>
      <CloudDivider />
    </div>
  );
}

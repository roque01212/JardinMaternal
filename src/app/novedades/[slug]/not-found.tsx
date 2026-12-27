import { ButtonLink } from "../../../components/garden/controls";

export default function MissingNews() {
  return (
    <div className="news-detail">
      <h1 className="garden-heading">Esta novedad no está disponible</h1>
      <ButtonLink href="/novedades">Volver a Novedades</ButtonLink>
    </div>
  );
}

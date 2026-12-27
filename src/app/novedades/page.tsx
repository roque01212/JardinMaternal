import { getPublishedNews } from "../../content/news";
import { AngelIllustration, CloudDivider, StarDecoration } from "../../components/garden/illustrations";
import { Container, SectionHeading } from "../../components/garden/controls";
import { Story } from "./story";

export default function NewsPage() {
  const [featured, ...others] = getPublishedNews();
  return (
    <>
      <div className="news-sky">
        <Container>
          <div className="news-masthead">
            <StarDecoration />
            <h1 className="garden-title">Novedades del jardín</h1>
            <AngelIllustration />
          </div>
          <p>Compartimos con vos momentos, actividades y noticias de nuestro jardín.</p>
          {featured && <p className="news-note">Publicaciones de ejemplo. Las fechas de inscripción son ficticias.</p>}
        </Container>
        <CloudDivider />
      </div>
      <Container className="news-list">
        {featured ? <Story post={featured} featured /> : <p>Todavía no hay novedades publicadas.</p>}
        {others.length > 0 && (
          <section>
            <SectionHeading>Últimas novedades</SectionHeading>
            <div className="news-grid">
              {others.map(post => <Story key={post.slug} post={post} />)}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}

import { getPublishedNews } from "../../content/news";
import { PageIntro } from "../../components/home/interior";
import { Container, SectionHeading } from "../../components/garden/controls";
import { Story } from "./story";

export default function NewsPage() {
  const [featured, ...others] = getPublishedNews();
  return (
    <>
      <PageIntro title="Novedades del jardín"
        description="Compartimos con vos momentos, actividades y noticias de nuestro jardín."
        note={featured ? "Publicaciones de ejemplo. Las fechas de inscripción son ficticias." : undefined} />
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

import Image from "next/image";
import { CalendarDays, ArrowRight } from "lucide-react";
import type { NewsPost } from "../../content/news";
import { ButtonLink } from "../../components/garden/controls";

export function StoryDate({ date }: { date: string }) {
  return (
    <time dateTime={date}>
      <CalendarDays aria-hidden size={18} />
      {new Date(date).toLocaleDateString("es-AR", { dateStyle: "long", timeZone: "UTC" })}
    </time>
  );
}

export function StoryPhoto({ cover, large }: { cover: NewsPost["cover"]; large: boolean }) {
  if (!cover) return null;
  return (
    <div className="news-photo">
      <Image fill src={cover.src} alt={cover.alt} loading={large ? "eager" : "lazy"}
        sizes={large ? "(max-width: 767px) 90vw, 800px" : "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 380px"} />
    </div>
  );
}

export function Story({ post, featured = false }: { post: NewsPost; featured?: boolean }) {
  const Heading = featured ? "h2" : "h3";
  return (
    <article className={featured ? "news-card featured" : "news-card"}>
      <StoryPhoto cover={post.cover} large={featured} />
      <div className="news-copy">
        <StoryDate date={post.date} />
        <Heading className={featured ? "garden-heading" : "garden-subtitle"}>{post.title}</Heading>
        <p>{post.summary}</p>
        <ButtonLink href={`/novedades/${post.slug}`} variant={featured ? "primary" : "secondary"}
          aria-label={`Leer más sobre ${post.title}`}>Leer más <ArrowRight aria-hidden size={19} /></ButtonLink>
      </div>
    </article>
  );
}

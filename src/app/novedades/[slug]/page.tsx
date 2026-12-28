import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getNewsPost } from "../../../content/news";
import { ButtonLink } from "../../../components/garden/controls";
import { StoryDate, StoryPhoto } from "../story";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const post = getNewsPost((await params).slug);
  return { title: post ? post.title + " | Ángel de la Guarda" : "Novedad no encontrada" };
}

export default async function NewsDetail({ params }: Props) {
  const post = getNewsPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="news-detail">
      <ButtonLink href="/novedades"><ArrowLeft aria-hidden size={18} /> Volver a Novedades</ButtonLink>
      <p className="page-note">Publicación de ejemplo con información ficticia.</p>
      <StoryDate date={post.date} />
      <h1 className="garden-heading">{post.title}</h1>
      <p><strong>{post.summary}</strong></p>
      <StoryPhoto cover={post.cover} large />
      {post.paragraphs.map(text => <p key={text}>{text}</p>)}
    </article>
  );
}

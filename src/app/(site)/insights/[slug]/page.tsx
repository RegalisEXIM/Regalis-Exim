import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/site/Markdown";
import { PostCard, fmtDate } from "@/components/site/sections/PostCard";
import PageHeader from "@/components/site/sections/PageHeader";
import { getPost, getPosts } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt || undefined, openGraph: { type: "article", images: p.cover_url ? [p.cover_url] : undefined } } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getPosts()).filter((x) => x.id !== post.id).slice(0, 3);
  return (
    <>
      <div className="post-hero">
      <PageHeader
        d={{ eyebrow: `${post.category ? post.category + " · " : ""}${fmtDate(post.published_at)}`, title: post.title, text: post.excerpt, image: "/images/banner-cumin-texture.jpg" }}
        crumbs={[{ label: "Insights", href: "/insights" }]}
      />
      </div>
      <section className="section bg-white">
        <div className="container">
          <article className="article">
            {post.cover_url ? <div className="article-cover"><img src={post.cover_url} alt={post.title} /></div> : null}
            <Markdown>{post.content}</Markdown>
            <div style={{ marginTop: 48, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/insights" className="btn btn-outline-dark">All insights</Link>
              <Link href="/contact" className="btn btn-gold">Request a Quote</Link>
            </div>
          </article>
        </div>
      </section>
      {more.length ? (
        <section className="section bg-mint">
          <div className="container">
            <div className="section-head center"><div className="eyebrow">Keep reading</div><h2 className="h-lg">More Insights</h2></div>
            <div className="igrid">{more.map((p) => <PostCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      ) : null}
    </>
  );
}

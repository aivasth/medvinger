import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Reveal from "@/components/Reveal"
import { POSTS, getPost, getAdjacentPosts } from "@/lib/posts"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} — medvinger`,
    description: post.ingress,
  }
}

export default async function TankerPost({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const { prev, next } = getAdjacentPosts(slug)

  return (
    <main>
      <article className="tanker-article">
        <div className="shell shell-narrow">
          <Reveal>
            <p className="article-back">
              <Link href="/tanker">← Mine tanker</Link>
            </p>
            <div className="post-meta">
              <span>{post.date}</span>
              <span className="post-tag">{post.tag}</span>
            </div>
            <h1 className="article-title">{post.title}</h1>
            <p className="article-ingress">{post.ingress}</p>
            <div className="article-divider" />
          </Reveal>

          <Reveal delay={80}>
            <div className="article-body">
              {post.body.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i}>{block}</p>
                ) : (
                  <h2 key={i}>{block.h}</h2>
                )
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="article-nav">
              {prev ? (
                <Link href={`/tanker/${prev.id}`} className="article-nav-item article-nav-prev">
                  <span className="article-nav-label">← Forrige</span>
                  <span className="article-nav-title">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/tanker/${next.id}`} className="article-nav-item article-nav-next">
                  <span className="article-nav-label">Neste →</span>
                  <span className="article-nav-title">{next.title}</span>
                </Link>
              ) : (
                <span />
              )}
            </div>
          </Reveal>
        </div>
      </article>
    </main>
  )
}

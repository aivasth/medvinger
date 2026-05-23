"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { POSTS, TABS, type Post } from "@/lib/posts"

export default function PostList() {
  const [activeTab, setActiveTab] = useState("Alle")

  const filtered = useMemo<Post[]>(() => {
    if (activeTab === "Alle") return POSTS
    return POSTS.filter((p) => p.tag === activeTab)
  }, [activeTab])

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Filtrer innlegg">
        {TABS.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={`tab${activeTab === tab ? " active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="posts">
        {filtered.length === 0 ? (
          <div className="posts-empty">Ingen innlegg her enda. Kom tilbake snart.</div>
        ) : (
          filtered.map((post) => (
            <article key={post.id} className="post">
              <div className="post-meta">
                <span>{post.date}</span>
                <span className="post-tag">{post.tag}</span>
              </div>
              <h2 className="post-title">
                <Link href={`/tanker/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="post-ingress">{post.ingress}</p>
              <Link href={`/tanker/${post.id}`} className="post-read">
                Les videre →
              </Link>
            </article>
          ))
        )}
      </div>
    </>
  )
}

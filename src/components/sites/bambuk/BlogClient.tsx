"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BambukPageShell } from "./BambukPageShell";
import { BLOG_LIST_ITEMS } from "./subpageData";

const CATEGORY_FILTERS = [
  { slug: "all", name: "All" },
  { slug: "slow-travel", name: "Slow Travel" },
  { slug: "destinations", name: "Destinations" },
  { slug: "eco-tourism", name: "Eco-Tourism" },
  { slug: "culture", name: "Culture" },
  { slug: "wellness", name: "Wellness" },
  { slug: "packing-tips", name: "Packing & Tips" },
];

export function BlogClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") ?? "all";
  const [activeCat, setActiveCat] = useState(initialCat);

  const visiblePosts =
    activeCat === "all"
      ? BLOG_LIST_ITEMS
      : BLOG_LIST_ITEMS.filter((post) =>
          post.categories.some(
            (c) =>
              c.slug.toLowerCase() === activeCat.toLowerCase() ||
              c.name.toLowerCase().replace(/[^a-z]/g, "") === activeCat.toLowerCase().replace(/[^a-z]/g, "")
          )
        );

  const displayPosts = visiblePosts.length > 0 ? visiblePosts : BLOG_LIST_ITEMS;

  return (
    <BambukPageShell mainClass="page_thinking">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Stories from the trail · {displayPosts.length} Articles</p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Exploring destinations, slow travel, and responsible journeys</h1>
            <div className="subpage-filters" style={{ marginTop: "8px" }}>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  className={`subpage-chip${activeCat === cat.slug ? " active" : ""}`}
                  onClick={() => setActiveCat(cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-size-1 subpage-grid-2">
            {displayPosts.map((post) => (
              <article key={post.slug} className="post-item" data-scroll-reveal="">
                <Link href={`/blog/${post.slug}`} className="post-item-thumb fit-cover">
                  <img src={post.image} alt={post.alt} loading="lazy" decoding="async" />
                </Link>
                <div className="post-item-col">
                  <div className="post-item-data">
                    <Link href={`/blog/${post.slug}`} className="post-item-title font-7">
                      {post.title}
                    </Link>
                    {post.categories.length > 0 && (
                      <div className="post-item-subtitle font-7">
                        {post.categories.map((c, idx) => (
                          <span key={c.slug}>
                            {idx > 0 ? ", " : ""}
                            <button
                              type="button"
                              className="with-text"
                              style={{ cursor: "pointer" }}
                              onClick={() => setActiveCat(c.slug)}
                            >
                              <span data-text={c.name} className="with-text-col">
                                {c.name}
                              </span>
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {post.date && <p className="post-item-date">{post.date}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}

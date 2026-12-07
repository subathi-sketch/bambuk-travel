import Link from "next/link";
import { Fragment } from "react";
import { BLOG_POSTS } from "./data";

export function BlogSection() {
  return (
    <section className="blog" data-theme="light">
      <div className="container">
        <div className="content grid col-size-1">
          <div className="nav flex-v col-span-6" data-scroll-reveal="">
            <p className="description font-7">
              Read our travel <br />
              journal here
            </p>
            <Link
              aria-label="Explore more stories"
              className="cta with-text light"
              href="/blog"
            >
              <span className="with-text">
                <span className="with-text-col" data-text="Explore more stories">
                  Explore more stories
                </span>
              </span>
            </Link>
          </div>
          <div className="title col-span-6" data-scroll-reveal="">
            <h2 className="font-3">Exploring destinations, slow travel, and responsible tourism</h2>
          </div>
        </div>

        <div className="posts grid col-size-1">
          {BLOG_POSTS.map((post) => (
            <div key={post.href} className="post-item">
              <Link
                className="post-item-thumb fit-cover"
                tabIndex={-1}
                aria-hidden="true"
                data-link="true"
                href={post.href}
              >
                <img
                  alt={post.imageAlt}
                  src={post.imageSrc}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="post-item-col">
                <div className="post-item-data">
                  <Link className="post-item-title font-7" data-link="true" href={post.href}>
                    {post.title}
                  </Link>
                  <div className="post-item-subtitle font-7">
                    {post.categories.map((cat, idx) => (
                      <Fragment key={cat.href}>
                        {idx > 0 && <span>, </span>}
                        <Link className="with-text" data-tag="true" data-link="true" href={cat.href}>
                          <span data-text={cat.name} className="with-text-col">
                            {cat.name}
                          </span>
                        </Link>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <p className="post-item-date">{post.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

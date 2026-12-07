import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { BLOG_DETAILS, BLOG_LIST_ITEMS } from "@/components/sites/bambuk/subpageData";

export function generateStaticParams() {
  return BLOG_LIST_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_LIST_ITEMS.find((b) => b.slug === slug);
  return {
    title: article ? `${article.title} | Bambuk Travel Journal` : "Travel Story | Bambuk Travel",
    description: article ? `Read ${article.title} in the Bambuk Travel Journal.` : "Field notes from Bambuk Travel.",
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const card = BLOG_LIST_ITEMS.find((b) => b.slug === slug);
  const sections = BLOG_DETAILS[slug] ?? [];

  const title =
    sections[0]?.blocks.find((b) => b.tag === "h1")?.text ??
    card?.title ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

  const dateText = card?.date || "Bambuk Travel";
  const heroImage = card?.image ?? "/sites/bambuk/images/blog-palace.webp";

  const bodyBlocks = sections
    .flatMap((s) => s.blocks)
    .filter(
      (b) =>
        (b.tag === "h2" || b.tag === "p" || b.tag === "li") &&
        b.text.length > 18 &&
        !b.text.includes("Build your ideal workspace") &&
        !b.text.includes("Exploring the craft, thinking")
    )
    .slice(0, 18);

  const otherArticles = BLOG_LIST_ITEMS.filter((b) => b.slug !== slug).slice(0, 2);

  return (
    <BambukPageShell mainClass="page_blog_post">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <Link href="/blog" className="subpage-kicker font-8" style={{ textDecoration: "underline" }}>
              ← Back to Travel Journal
            </Link>
            <p className="font-8" style={{ color: "var(--color-grey-100)", marginTop: "8px" }}>
              {dateText}
            </p>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-3">{title}</h1>
            {card?.categories && card.categories.length > 0 && (
              <div className="subpage-filters">
                {card.categories.map((cat) => (
                  <Link key={cat.slug} href={`/blog?cat=${cat.slug}`} className="subpage-chip">
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="col-size-1 case-hero-media">
            <img src={heroImage} alt={card?.alt ?? title} loading="eager" />
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-start-4 col-span-6 legal-prose">
            {bodyBlocks.length > 0 ? (
              bodyBlocks.map((block, idx) =>
                block.tag === "h2" ? (
                  <h2 key={idx} className="font-4">
                    {block.text}
                  </h2>
                ) : (
                  <p key={idx} className="font-7">
                    {block.text}
                  </p>
                )
              )
            ) : (
              <>
                <h2 className="font-4">Presence before checklists</h2>
                <p className="font-7">
                  Memorable journeys never treat destinations as items to tick off a list. Whether planning a slow
                  Carpathian ridge retreat or a multi-region rail expedition, every route begins with curiosity,
                  seasonal timing, and genuine respect for local culture.
                </p>
                <p className="font-7">
                  At Bambuk Travel, regional scouts, mountain guides, and boutique lodge hosts collaborate so your
                  entire trip unfolds effortlessly—leaving you free to soak in every horizon.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="subpage-section subpage-section--border-top" data-theme="light">
        <div className="container">
          <div className="col-span-4">
            <p className="subpage-kicker font-8">More stories</p>
            <h2 className="font-4">Explore related field notes</h2>
          </div>
          <div className="col-start-6 col-span-7 subpage-grid-2">
            {otherArticles.map((art) => (
              <Link key={art.slug} href={`/blog/${art.slug}`} className="portfolio-card">
                <div className="portfolio-card-media">
                  <img src={art.image} alt={art.alt} loading="lazy" />
                </div>
                <h3 className="font-6">{art.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}

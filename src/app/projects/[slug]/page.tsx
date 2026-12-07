import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { FEATURED_PROJECTS } from "@/components/sites/bambuk/data";
import { PORTFOLIO_ITEMS, PROJECT_DETAILS } from "@/components/sites/bambuk/subpageData";

export function generateStaticParams() {
  const slugs = new Set<string>([
    ...FEATURED_PROJECTS.map((p) => p.href.replace("/projects/", "")),
    ...PORTFOLIO_ITEMS.map((p) => p.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const portfolioItem = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  const featured = FEATURED_PROJECTS.find((p) => p.href.endsWith(`/${slug}`));
  const title = featured?.title ?? portfolioItem?.title ?? "Destination Itinerary";
  return {
    title: `${title} | Bambuk Travel`,
    description: `Curated itinerary and travel dossier for ${title} by Bambuk Travel.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const portfolioItem = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  const featured = FEATURED_PROJECTS.find((p) => p.href.endsWith(`/${slug}`));
  const sections = PROJECT_DETAILS[slug] ?? [];

  const title =
    featured?.title ??
    portfolioItem?.title ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

  const heroImage =
    featured?.desktopImage ??
    portfolioItem?.image ??
    sections[0]?.images[0] ??
    "/sites/bambuk/projects/kv_case_ambiq_desktop_001.webp";

  const tags = featured?.tags.map((t) => t.name) ?? portfolioItem?.terms ?? ["Eco Expeditions", "Cultural Immersion"];

  const storyHeadings = sections
    .flatMap((s) => s.blocks)
    .filter((b) => b.tag === "h2" && !b.text.toLowerCase().includes("other work"))
    .slice(0, 6);

  const storyParagraphs = sections
    .flatMap((s) => s.blocks)
    .filter((b) => b.tag === "p" && b.text.length > 45)
    .slice(0, 8);

  const galleryImages = sections
    .flatMap((s) => s.images)
    .filter((img, idx, arr) => arr.indexOf(img) === idx && !img.includes("-300x") && !img.includes("-150x"))
    .slice(0, 6);

  const nextProjects = PORTFOLIO_ITEMS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <BambukPageShell mainClass="page_project">
      <section className="subpage-hero" data-theme="dark">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <Link href="/portfolio" className="subpage-kicker font-8" style={{ textDecoration: "underline" }}>
              ← Back to Destinations
            </Link>
            <div className="subpage-filters" style={{ marginTop: "12px" }}>
              {tags.map((tag) => (
                <span key={tag} className="subpage-chip active">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-3" style={{ color: "var(--color-light1-100)" }}>
              {title}
            </h1>
            {featured && featured.awards.length > 0 && (
              <div className="flex-h y-center" style={{ gap: "20px", flexWrap: "wrap", marginTop: "8px" }}>
                {featured.awards.map((award) => (
                  <img
                    key={award.src}
                    src={award.src}
                    alt={award.alt}
                    height={36}
                    style={{ height: "36px", width: "auto", filter: "brightness(0) invert(1)" }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="col-size-1 case-hero-media">
            <img src={heroImage} alt={featured?.imageAlt ?? portfolioItem?.alt ?? title} loading="eager" />
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Journey Overview</p>
            <h2 className="font-4">
              {storyHeadings[0]?.text ?? "Turning open landscapes into deeply memorable days"}
            </h2>
          </div>

          <div className="col-start-6 col-span-7 flex-v" style={{ gap: "20px" }} data-scroll-reveal="">
            {storyParagraphs.length > 0 ? (
              storyParagraphs.map((p, i) => (
                <p key={i} className="font-7" style={{ color: "var(--color-dark2-100)", lineHeight: 1.65 }}>
                  {p.text}
                </p>
              ))
            ) : (
              <>
                <p className="font-7" style={{ color: "var(--color-dark2-100)", lineHeight: 1.65 }}>
                  Bambuk Travel curates every stage of this route in partnership with regional guides, family-owned
                  eco-lodges, and local conservation stewards—balancing active exploration with restorative rest.
                </p>
                <p className="font-7" style={{ color: "var(--color-dark2-100)", lineHeight: 1.65 }}>
                  From private transfers and scenic rail connections to seasonal dining and sunrise trail access, every
                  detail is arranged so you experience the destination with complete ease.
                </p>
              </>
            )}
          </div>

          {galleryImages.length > 0 && (
            <div className="col-size-1 subpage-grid-2" style={{ marginTop: "16px" }}>
              {galleryImages.map((img) => (
                <div key={img} className="portfolio-card-media">
                  <img src={img} alt={`${title} visual showcase`} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="subpage-section subpage-section--border-top" data-theme="light">
        <div className="container">
          <div className="col-span-4">
            <p className="subpage-kicker font-8">Next journey</p>
            <h2 className="font-4">Have a look at more curated destinations</h2>
          </div>
          <div className="col-start-6 col-span-7 subpage-grid-2">
            {nextProjects.map((next) => (
              <Link key={next.slug} href={`/projects/${next.slug}`} className="portfolio-card">
                <div className="portfolio-card-media">
                  <img src={next.image} alt={next.alt} loading="lazy" />
                </div>
                <h3 className="font-6">{next.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";

export const metadata: Metadata = {
  title: "Bambuk Travel — авторські подорожі та еко-туризм",
  description:
    "Живі маршрути для справжніх вражень. Відкриваємо Карпати, Альпи, Кіото та Патагонію через повільні та відповідальні подорожі.",
};

const UK_PROJECTS = [
  {
    title: "Карпатський хмарний ліс | 7-денна гірська експедиція та еко-шале",
    tags: ["Еко-експедиції", "Гори", "Велнес"],
    image: "/sites/bambuk/projects/kv_case_ambiq_desktop_001.webp",
    href: "/projects/carpathian-ridge-expedition",
  },
  {
    title: "Кіото без натовпів | Приховані бамбукові гаї та чайні садиби",
    tags: ["Культурне занурення", "Еко-експедиції"],
    image: "/sites/bambuk/projects/kv_case_ricker_desktop_01.webp",
    href: "/projects/kyoto-bamboo-sanctuaries",
  },
  {
    title: "Патагонія | Льодовики, фіорди та ночі під південними зорями",
    tags: ["Еко-експедиції", "Індивідуальні маршрути"],
    image: "/sites/bambuk/projects/kv_case_ev2_desktop_.webp",
    href: "/projects/patagonia-fjord-odyssey",
  },
];

export default function UkrainianPage() {
  return (
    <BambukPageShell mainClass="page_uk">
      <section className="subpage-hero" data-theme="dark">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Bambuk Travel · авторські подорожі та еко-туризм</p>
            <div style={{ marginTop: "12px" }}>
              <Link href="/" className="subpage-chip">
                ← Switch to EN
              </Link>
            </div>
          </div>
          <div className="col-start-6 col-span-7 flex-v" data-scroll-reveal="">
            <h1 className="font-2">Живі маршрути для справжніх вражень</h1>
            <p className="font-6" style={{ color: "var(--color-active-green-20)", maxWidth: "52ch" }}>
              Допомагаємо мандрівникам зійти з туристичних натовпів, відчути характер місцевості та відкрити світ у
              комфортному ритмі.
            </p>
            <div style={{ marginTop: "8px" }}>
              <Link href="/contacts" className="cta with-text toxic">
                <span className="with-text">
                  <span className="with-text-col" data-text="Спланувати подорож">
                    Спланувати подорож
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section" data-theme="light">
        <div className="container">
          <div className="col-span-5" data-scroll-reveal="">
            <p className="subpage-kicker font-8">360° відкриттів</p>
            <h2 className="font-3">Продумані маршрути, локальні гіди й трохи магії</h2>
          </div>
          <div className="col-start-7 col-span-6" data-scroll-reveal="">
            <p className="font-7" style={{ color: "var(--color-dark2-100)" }}>
              Ми досліджуємо гірські стежки, сімейні еко-садиби, культурну спадщину та природні заповідники. Кожна
              подорож поєднує автентичність, турботу про природу та бездоганну логістику.
            </p>
          </div>
          <div className="col-size-1 subpage-grid-3">
            {UK_PROJECTS.map((proj) => (
              <Link key={proj.title} href={proj.href} className="portfolio-card" data-scroll-reveal="">
                <div className="portfolio-card-media">
                  <img src={proj.image} alt={proj.title} loading="lazy" />
                </div>
                <h3 className="font-6">{proj.title}</h3>
                <div className="portfolio-card-meta">
                  {proj.tags.map((t, i) => (
                    <span key={t}>
                      {i > 0 ? " · " : ""}
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}

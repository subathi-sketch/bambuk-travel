import type { Metadata } from "next";
import { BambukPageShell } from "@/components/sites/bambuk/BambukPageShell";
import { TERMS_ITEMS } from "@/components/sites/bambuk/subpageData";

export const metadata: Metadata = {
  title: "Terms of Use | Bambuk Travel",
  description: "Terms of Use governing the Bambuk Travel website and expedition planning services.",
};

export default function TermsOfUsePage() {
  return (
    <BambukPageShell mainClass="page_privacy">
      <section className="subpage-hero" data-theme="light">
        <div className="container">
          <div className="col-span-4 flex-v" data-scroll-reveal="">
            <p className="subpage-kicker font-8">Legal · Bambuk Travel</p>
          </div>
          <div className="col-start-6 col-span-7 legal-prose" data-scroll-reveal="">
            {TERMS_ITEMS.map((item, idx) =>
              item.tag === "h1" ? (
                <h1 key={idx} className="font-2">
                  {item.text}
                </h1>
              ) : item.tag === "h2" || item.tag === "h3" ? (
                <h2 key={idx} className="font-5">
                  {item.text}
                </h2>
              ) : (
                <p key={idx} className="font-8">
                  {item.text}
                </p>
              )
            )}
          </div>
        </div>
      </section>
    </BambukPageShell>
  );
}

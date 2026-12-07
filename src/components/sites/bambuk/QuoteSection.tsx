export function QuoteSection() {
  return (
    <section className="quote" data-theme="light">
      <div className="container">
        <div className="container-more col-start-1 col-span-6" data-scroll-reveal="">
          <p className="font-7">A word from our Lead Expedition Curator</p>
        </div>
        <div className="container-about flex-v col-start-7 col-span-4" data-scroll-reveal="">
          <div className="thumb flex-v">
            <div className="stamp flex fit-cover">
              <img
                src="/sites/bambuk/images/stamp.svg"
                width={413}
                height={414}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="autor flex fit-cover">
              <img
                alt="Oles Kucherenko, co-founder and lead expedition curator of Bambuk Travel"
                width={180}
                height={180}
                src="/sites/bambuk/images/ceo-portrait.webp"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="description flex-v">
            <h2 className="title font-5">
              “Since 2006, crafting journeys across Ukraine and worldwide
            </h2>
            <p className="subtitle">
              When travelers slow down and truly connect with a place, everything else falls into place.
              Curiosity, care for nature, and authentic local hospitality come together through thoughtful
              exploration, resonating as one unforgettable story.&quot;
            </p>
          </div>
          <div className="font-medium">
            <p>Oles Kucherenko, Co-founder &amp; Lead Expedition Curator</p>
          </div>
        </div>
      </div>
    </section>
  );
}

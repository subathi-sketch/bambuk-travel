import { CLIENT_LOGOS } from "./data";

export function ClientsSection() {
  return (
    <section className="clients" data-theme="light">
      <div className="container">
        <div className="col-size-1" data-scroll-reveal="">
          <h2 className="title font-4">Trusted by eco-lodges and hospitality partners worldwide</h2>
        </div>
        <div className="grid col-size-1">
          {CLIENT_LOGOS.map((client) => (
            <div key={client.src} className="grid-item fit-cover">
              <img
                src={client.src}
                width={client.width}
                height={client.height}
                alt={client.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

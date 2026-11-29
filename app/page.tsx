import { apps, site, type App } from "@/lib/site";
import { ArrowUpRightIcon } from "@/components/icons";

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description },
      { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url },
      {
        "@type": "ItemList",
        name: "Apps by Zoto",
        itemListElement: apps.map((app, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareApplication",
            name: app.name,
            url: app.url,
            description: app.description,
            applicationCategory: "BusinessApplication",
            applicationSubCategory: app.category,
            operatingSystem: "Web",
            publisher: { "@id": `${site.url}/#org` },
            ...(app.price && {
              offers: { "@type": "Offer", price: app.price.amount, priceCurrency: app.price.currency },
            }),
          },
        })),
      },
    ],
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

function AppCard({ app, index }: { app: App; index: number }) {
  return (
    <article className="card">
      <span className="corner corner--tl" aria-hidden="true" />
      <span className="corner corner--tr" aria-hidden="true" />
      <span className="corner corner--bl" aria-hidden="true" />
      <span className="corner corner--br" aria-hidden="true" />

      <div className="card__top">
        <span className="card__index">{pad(index + 1)}</span>
        <span className="status">
          <span className="status__dot" aria-hidden="true" />
          {app.status}
        </span>
      </div>

      <div>
        {/* The one real link: plain, followable, and stretched over the whole card in CSS. */}
        <h3 className="card__name">
          <a href={app.url}>{app.name}</a>
        </h3>
        <p className="card__domain">{app.domain}</p>
      </div>

      <p className="card__desc">{app.summary}</p>

      <div className="card__bottom">
        <span className="card__category">{app.category}</span>
        <span className="card__arrow" aria-hidden="true">
          <ArrowUpRightIcon />
        </span>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />

      <section className="wrap hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero__title">A home for all Zoto Products</h1>
      </section>

      <section id="apps" className="wrap apps" aria-labelledby="apps-title">
        <div className="apps__head">
          <h2 id="apps-title" className="apps__title">Apps</h2>
          <span className="count">{apps.length}</span>
        </div>

        <div className="grid">
          {apps.map((app, i) => (
            <AppCard key={app.slug} app={app} index={i} />
          ))}

          <div className="soon">
            <span className="soon__index">{pad(apps.length + 1)}</span>
            <div>
              <p className="soon__title">More products on the way</p>
              <p className="soon__sub">new zoto products will appear here</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import { apps, site, type App } from "@/lib/site";
import { ArrowUpRightIcon, BookIcon, PlusIcon } from "@/components/icons";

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

function AppCard({ app }: { app: App }) {
  return (
    <article className="card" aria-labelledby={`${app.slug}-name`}>
      <div className="card__head">
        <span className="tile">
          <BookIcon className="ico ico--lg" />
        </span>
        <div className="card__titles">
          <h3 id={`${app.slug}-name`} className="card__title">{app.name}</h3>
          <p className="card__sub">{app.domain}</p>
        </div>
        <span className="pill">
          <span className="pill__dot" aria-hidden="true" />
          {app.status}
        </span>
      </div>
      <div className="card__body">
        <p className="card__desc">{app.summary}</p>
      </div>
      <div className="card__foot">
        <a className="btn btn--accent btn--block" href={app.url} target="_blank" rel="noopener">
          Open {app.name}
          <ArrowUpRightIcon />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />

      <section className="wrap hero" aria-labelledby="hero-title">
        <p className="overline">zoto.dev</p>
        <h1 id="hero-title" className="hero__title">A home for everything Zoto builds.</h1>
      </section>

      <section id="apps" className="wrap apps" aria-labelledby="apps-title">
        <div className="apps__head">
          <h2 id="apps-title" className="apps__title">Apps</h2>
          <span className="count">{apps.length}</span>
        </div>

        <div className="grid">
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}

          <div className="soon">
            <span className="tile tile--sm">
              <PlusIcon />
            </span>
            <div>
              <p className="soon__title">More apps on the way</p>
              <p className="soon__sub">New Zoto apps will appear here.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

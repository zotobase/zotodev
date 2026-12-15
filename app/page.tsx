import { apps, site, type App } from "@/lib/site";
import { ArrowRight, ArrowUpRight, BookOpen, Plus } from "lucide-react";

/** Icons an app card can show; keys are `App["icon"]` in lib/site.ts. */
const appIcons = { book: BookOpen } as const;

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
  const Icon = appIcons[app.icon];
  return (
    <article className="card">
      <div className="card__top">
        <span className="tile" aria-hidden="true">
          <Icon className="ico" aria-hidden="true" />
        </span>
        <span className="card__index">{pad(index + 1)}</span>
      </div>

      {/* The one real link: plain, followable, and stretched over the whole card in CSS. */}
      <h3 className="card__name">
        <a href={app.url}>{app.name}</a>
      </h3>
      <p className="card__domain">{app.domain}</p>
      <p className="card__desc">{app.summary}</p>

      <div className="card__bottom">
        <span className="badge">{app.category}</span>
        <ArrowUpRight className="ico card__arrow" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />

      <section className="hero gutter" aria-labelledby="hero-title">
        <div className="hero__grid" aria-hidden="true" />
        <div className="wrap hero__inner">
          <h1 id="hero-title" className="hero__title rise">
            A home for all Zoto Products
          </h1>
          <div className="hero__actions rise rise--1">
            <a className="btn btn--primary" href="#apps">
              View apps <ArrowRight className="ico" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="apps" className="apps gutter" aria-labelledby="apps-title">
        <div className="wrap">
          <h2 id="apps-title" className="eyebrow">
            <span className="dot" />
            Apps
          </h2>

          <div className="grid">
            {apps.map((app, i) => (
              <AppCard key={app.slug} app={app} index={i} />
            ))}

            <div className="card card--soon">
              <div className="card__top">
                <span className="tile" aria-hidden="true">
                  <Plus className="ico" aria-hidden="true" />
                </span>
                <span className="card__index">{pad(apps.length + 1)}</span>
              </div>
              <h3 className="card__name">More on the way</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import { apps, site, type App } from "@/lib/site";
import { ArrowUpRightIcon, BookIcon, PlusIcon } from "@/components/icons";

const pad = (n: number) => String(n).padStart(2, "0");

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

function AppEntry({ app, index }: { app: App; index: number }) {
  return (
    <article className="app line-bottom" aria-labelledby={`${app.slug}-name`}>
      <div className="app__index" aria-hidden="true">{pad(index + 1)}</div>
      <div className="app__body">
        <div className="app__top">
          <span className="tile">
            <BookIcon className="ico ico--lg" />
          </span>
          <div className="app__titles">
            <h3 id={`${app.slug}-name`} className="app__name">{app.name}</h3>
            <span className="app__category">{app.category}</span>
          </div>
          <span className="pill">
            <span className="pill__dot" aria-hidden="true" />
            {app.status}
          </span>
        </div>

        <div>
          <p className="app__tagline">{app.tagline}</p>
          <p className="app__desc">{app.description}</p>
        </div>

        <ul className="tags" aria-label={`${app.name} modules`}>
          {app.modules.map((m) => (
            <li key={m} className="tag">{m}</li>
          ))}
        </ul>

        <dl className="facts">
          {app.facts.map((f) => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="app__actions">
          <a className="btn btn--accent" href={app.url} target="_blank" rel="noopener">
            Open {app.name}
            <ArrowUpRightIcon />
          </a>
          <a className="link-mono" href={app.url} target="_blank" rel="noopener">
            {app.domain}
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />

      <main className="col">
        <div className="ruler" aria-hidden="true">
          <span className="ruler__tick ruler__tick--l" />
          <span className="ruler__tick ruler__tick--r" />
          <div className="ruler__line">
            <span />
            <span className="ruler__label">zoto.dev</span>
            <span />
          </div>
        </div>

        <section className="line-top" aria-labelledby="hero-title">
          <div className="hero__canvas line-bottom">
            <span className="hero__tag">
              <span className="brand__dot" aria-hidden="true" />
              apps by zoto
            </span>
          </div>
          <h1 id="hero-title" className="hero__title line-bottom">A home for everything Zoto builds.</h1>
          <p className="hero__meta">
            {pad(apps.length)} {apps.length === 1 ? "app" : "apps"} live · more on the way
          </p>
        </section>

        <div className="stripes line-bottom" aria-hidden="true" />

        <section id="apps" aria-labelledby="apps-title">
          <div className="panel__head line-bottom">
            <h2 id="apps-title" className="panel__title">Apps</h2>
            <span className="panel__count">{pad(apps.length)}</span>
          </div>

          {apps.map((app, i) => (
            <AppEntry key={app.slug} app={app} index={i} />
          ))}

          <div className="app app--soon">
            <div className="app__index" aria-hidden="true">{pad(apps.length + 1)}</div>
            <div className="app__body">
              <span className="tile"><PlusIcon /></span>
              <div>
                <p className="soon__title">More apps on the way</p>
                <p className="soon__sub">new zoto apps will appear here</p>
              </div>
            </div>
          </div>
        </section>

        <div className="stripes line-bottom" aria-hidden="true" />

        <footer className="footer">
          <span>© {new Date().getFullYear()} Zoto</span>
          <nav aria-label="Footer">
            {apps.map((app) => (
              <a key={app.slug} href={app.url}>{app.domain}</a>
            ))}
            <a href="https://blog.zoto.dev">blog.zoto.dev</a>
          </nav>
        </footer>
        <div className="tail line-top" />
      </main>
    </div>
  );
}

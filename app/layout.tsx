import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/600.css";
import "./globals.css";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

// Runs before paint: a saved choice wins, otherwise CSS follows the system setting.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="topnav">
          <nav aria-label="Primary" className="wrap topnav__bar">
            <a className="brand" href="/" aria-label="Zoto home">
              <Image className="brand__logo" src="/zoto.jpeg" alt="" width={24} height={24} priority />
              <span>
                zoto<span className="brand__muted">.dev</span>
              </span>
            </a>
            <ul className="nav">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a className="nav__link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="topnav__end">
              <ThemeToggle />
            </div>
          </nav>
        </header>
        {children}
        <footer className="footer gutter">
          <div className="wrap">
            <p className="footer__mark" aria-hidden="true">
              Zoto
            </p>
            <div className="footer__row">
              <p>© {new Date().getFullYear()} Zoto</p>
              <nav aria-label="Footer" className="footer__nav">
                {site.nav.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/jetbrains-mono";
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
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
    { media: "(prefers-color-scheme: light)", color: "#f9f9f9" },
  ],
};

// Runs before paint so a saved light theme never flashes dark.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header className="header">
          <div className="col line-bottom">
            <div className="header__bar">
              <a className="brand" href="/" aria-label="Zoto home">
                <span className="brand__dot" aria-hidden="true" />
                zoto
              </a>
              <nav className="nav" aria-label="Main">
                {site.nav.map((item) => (
                  <a key={item.href} className="nav__link" href={item.href}>
                    {item.label}
                  </a>
                ))}
                <span className="nav__sep" aria-hidden="true" />
                <ThemeToggle />
              </nav>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

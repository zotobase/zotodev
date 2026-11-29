import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoMark } from "@/components/logo";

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
        <header className="wrap header">
          <a className="brand" href="/" aria-label="Zoto home">
            <LogoMark size={22} className="brand__mark" />
            zoto
          </a>
          <nav className="nav" aria-label="Main">
            {site.nav.map((item) => (
              <a key={item.href} className="nav__link" href={item.href}>
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </nav>
        </header>
        {children}
        <footer className="footer">
          <div className="wrap footer__inner">
            <span>© {new Date().getFullYear()} Zoto</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

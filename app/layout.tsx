import "./globals.css";
import localFont from "next/font/local";
import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  business as b,
  location,
  links,
  demo,
  domain,
} from "../config/business";
import Nav from "../components/Nav";
import { WA } from "../components/Contact";
import { Brand, Channels, Place } from "../components/Common";
const serif = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
    },
    {
      path: "./fonts/cormorant-garamond-latin-wght-italic.woff2",
      style: "italic",
      weight: "300 700",
    },
  ],
  variable: "--serif",
});
const sans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  variable: "--sans",
});
export const metadata = { robots: { index: !demo, follow: !demo } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={serif.variable + " " + sans.variable}>
      <body>
        {!demo && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Florist",
                name: b.name,
                url: domain,
                telephone: "+" + b.number,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: b.street,
                  addressLocality: b.city,
                  addressRegion: b.state,
                  postalCode: b.zip,
                  addressCountry: "BR",
                },
                sameAs: [b.facebook],
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <a className="sr-only focus:not-sr-only" href="#principal">
          Ir para o conteúdo
        </a>
        <div className="bar">
          <MapPin size={15} />
          Flores e presentes em {location}
        </div>
        <header>
          <div className="wrap flex items-center justify-between">
            <Brand />
            <Nav />
            <WA className="btn headerBtn">WhatsApp</WA>
          </div>
        </header>
        <main id="principal">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footgrid">
              <div>
                <Brand />
                <p>Flores naturais e presentes em {location}.</p>
              </div>
              <div className="flex flex-col">
                {links.map(([href, label]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </div>
              <Channels />
              <Place />
            </div>
            <div className="sign">
              © {new Date().getFullYear()} {b.name}. Todos os direitos
              reservados.{" "}
              {demo &&
                "Proposta demonstrativa não oficial. Imagens ilustrativas."}
            </div>
          </div>
        </footer>
        <WA className="float">{null}</WA>
      </body>
    </html>
  );
}

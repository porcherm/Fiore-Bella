import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flower2, MessagesSquare, Gift, Leaf } from "lucide-react";
import { demo, business as b } from "../config/business";
import { seo } from "../lib/seo";
import { categories, occasions, products } from "../data/products";
import { WA } from "../components/Contact";
import {
  Cards,
  Photo,
  CatalogLink,
  Place,
  Reviews,
} from "../components/Common";
export const metadata = seo(
  "/",
  "Fiore Bella Floricultura | Flores e Presentes em Cachoeirinha RS",
  "Conheça a Fiore Bella Floricultura em Cachoeirinha/RS. Explore buquês, arranjos, flores e presentes e consulte pedidos e entregas pelo WhatsApp.",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width:700px)" srcSet={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-mobile.webp`} />
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero.webp`}
            alt="Buquê de rosas rosadas e brancas com ramos de eucalipto"
            fill
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="wrap relative">
          <div className="eyebrow">
            <Leaf size={19} /> Fiore Bella Floricultura
          </div>
          <h1>
            Flores que expressam
            <br />
            <em>sentimentos.</em>
          </h1>
          <p>
            Transforme momentos especiais em lembranças inesquecíveis com
            flores, arranjos e presentes.
          </p>
          <div className="actions">
            <CatalogLink />
            <WA className="btn outlineBtn" />
          </div>
        </div>
        <span className="notice">
          {demo
            ? "Proposta demonstrativa não oficial · Imagens ilustrativas"
            : "Imagem ilustrativa"}
        </span>
      </section>
      <section className="wrap categories">
        <h2 className="ornament">Explore por categoria</h2>
        <div className="cats">
          {categories.slice(0, 5).map((c, i) => (
            <Link key={c} href={"/catalogo?categoria=" + encodeURIComponent(c)}>
              <div className="frame">
                <Photo id={i} />
              </div>
              {c}
            </Link>
          ))}
        </div>
      </section>
      <section className="soft">
        <div className="wrap">
          <div className="heading">
            <h2>Em destaque</h2>
            <Link className="more" href="/catalogo">
              Ver catálogo completo <ArrowRight />
            </Link>
          </div>
          <Cards list={products.filter((p) => p.featured)} />
        </div>
      </section>
      <section className="wrap center">
        <h2>Presentes por ocasião</h2>
        <div className="chips">
          {occasions.map((o) => (
            <Link
              className="btn outlineBtn"
              key={o}
              href={"/catalogo?ocasiao=" + encodeURIComponent(o)}
            >
              {o}
            </Link>
          ))}
        </div>
      </section>
      <section className="sage">
        <div className="wrap split">
          <Photo id={5} />
          <div>
            <h2>Sobre a Fiore Bella</h2>
            <p>{b.intro}</p>
            <Link href="/sobre" className="more">
              Conheça a Fiore Bella <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap center">
        <h2>Como fazer seu pedido</h2>
        <ol className="steps grid gap-8 md:grid-cols-3">
          <li>
            <Flower2 />
            Escolha seu presente.
          </li>
          <li>
            <MessagesSquare />
            Consulte disponibilidade, valores e entrega pelo WhatsApp.
          </li>
          <li>
            <Gift />
            Combine os detalhes do pedido com a floricultura.
          </li>
        </ol>
      </section>
      <section className="soft">
        <div className="wrap split">
          <div>
            <h2>Entregas</h2>
            <p>{b.delivery}</p>
            <WA delivery>Consultar entrega</WA>
          </div>
          <Place />
        </div>
      </section>
      <Reviews />
    </>
  );
}

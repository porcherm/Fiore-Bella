import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, Clock, Globe } from "lucide-react";
import { business as b, location, mapUrl } from "../config/business";
import { External, WA } from "./Contact";
import { Product, alt } from "../data/products";
export function Brand() {
  return (
    <Link href="/" className="brand">
      <Image alt="" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width={45} height={55} />
      <span>
        Fiore Bella<small>Floricultura</small>
      </span>
    </Link>
  );
}
export function Photo({ id }: { id: number }) {
  return (
    <Image
      src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/" + id + ".webp"}
      alt={alt[id]}
      width={412}
      height={412}
    />
  );
}
export function CatalogLink() {
  return (
    <Link className="btn" href="/catalogo">
      Conheça nosso catálogo <ArrowRight size={19} />
    </Link>
  );
}
export function Cards({ list }: { list: Product[] }) {
  return (
    <div className="cards grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <article key={p.id}>
          <Link href={"/produto/" + p.slug}>
            <div className="frame">
              <Photo id={p.image} />
            </div>
            <small>{p.category}</small>
            <h3>{p.name}</h3>
          </Link>
          <p>{p.shortDescription}</p>
          <strong>{price(p)}</strong>
          <Link className="more" href={"/produto/" + p.slug}>
            Ver detalhes <ArrowRight size={17} />
          </Link>
          <WA className="btn outlineBtn" product={p.name}>
            Consultar disponibilidade
          </WA>
        </article>
      ))}
    </div>
  );
}
export const price = (p: Product) =>
  p.price && p.price > 0
    ? p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "Consulte o valor";
export function Place() {
  return (
    <div>
      <h2>Onde estamos</h2>
      <p>
        {b.name}
        <br />
        {b.street} · {b.area}
        <br />
        {location} · CEP {b.zip}
      </p>
      <a className="more" href={mapUrl} target="_blank" rel="noreferrer">
        <MapPin size={19} />
        Como chegar
      </a>
    </div>
  );
}
export function Channels() {
  return (
    <div className="channels">
      <External href={"tel:+" + b.number}>
        <Phone />
        {b.phone}
      </External>
      <WA className="">WhatsApp</WA>
      <External href={b.facebook}>
        <Globe />
        Facebook
      </External>
      <p>
        <Clock />
        {b.hours}
      </p>
    </div>
  );
}
export function Reviews({
  items = [],
}: {
  items?: { name: string; text: string }[];
}) {
  return items.length ? (
    <section>
      <h2>Avaliações</h2>
      {items.map((r) => (
        <blockquote key={r.name}>
          {r.text}
          <cite>{r.name}</cite>
        </blockquote>
      ))}
    </section>
  ) : null;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";
import { Cards, Photo, price } from "../../../components/Common";
import { WA } from "../../../components/Contact";
import { seo } from "../../../lib/seo";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));
async function get({ params }: Props) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return seo(
    "/produto/" + p.slug,
    p.name + " | Fiore Bella",
    p.shortDescription,
    String(p.image),
  );
}
export default async function Product(props: Props) {
  const p = await get(props);
  const related = products
    .filter((x) => x.id !== p.id)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 3);
  return (
    <section className="wrap">
      <nav aria-label="Caminho" className="crumb">
        <Link href="/">Início</Link> / <Link href="/catalogo">Catálogo</Link> /{" "}
        {p.name}
      </nav>
      <div className="split detail">
        <figure>
          <Photo id={p.image} />
          {p.isIllustrativeImage && <figcaption>Imagem ilustrativa</figcaption>}
          {p.gallery.map((id) => (
            <Photo key={id} id={id} />
          ))}
        </figure>
        <div>
          <small>{p.category}</small>
          <h1>{p.name}</h1>
          <p>
            {p.shortDescription} {p.description}
          </p>
          <strong>{price(p)}</strong>
          <p>{p.availability}</p>
          <WA product={p.name}>Consultar disponibilidade</WA>
          <p className="text-sm">
            A composição, as cores e a disponibilidade das flores podem variar.
            Consulte a floricultura para confirmar os detalhes.
          </p>
        </div>
      </div>
      <h2>Produtos relacionados</h2>
      <Cards list={related} />
    </section>
  );
}

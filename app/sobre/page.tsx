import { business as b } from "../../config/business";
import { Photo, CatalogLink, Place } from "../../components/Common";
import { WA } from "../../components/Contact";
import { seo } from "../../lib/seo";
export const metadata = seo(
  "/sobre",
  "Sobre a Fiore Bella | Floricultura em Cachoeirinha",
  "Conheça a Fiore Bella e suas opções de flores naturais, plantas, cestas e presentes.",
);
export default function About() {
  return (
    <section className="wrap split">
      <figure>
        <Photo id={1} />
        <figcaption>Imagem ilustrativa</figcaption>
      </figure>
      <div>
        <h1>Sobre a Fiore Bella</h1>
        <p>{b.intro}</p>
        <p>
          De um buquê de rosas a uma planta para a casa, encontre uma forma de
          expressar carinho, celebrar momentos especiais e surpreender quem você
          ama.
        </p>
        <Place />
        <div className="actions">
          <CatalogLink />
          <WA className="btn outlineBtn" />
        </div>
      </div>
    </section>
  );
}

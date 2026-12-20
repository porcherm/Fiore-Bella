import { Suspense } from "react";
import Filters from "./Filters";
import { seo } from "../../lib/seo";
export const metadata = seo(
  "/catalogo",
  "Catálogo de flores e presentes | Fiore Bella",
  "Explore buquês de rosas, arranjos de flores e presentes em Cachoeirinha. Consulte valores e disponibilidade.",
);
export default function Catalog() {
  return (
    <section className="wrap">
      <h1>Catálogo</h1>
      <p>
        Imagens ilustrativas. Consulte a disponibilidade com a floricultura.
      </p>
      <Suspense fallback={<p>Carregando catálogo…</p>}>
        <Filters />
      </Suspense>
    </section>
  );
}

import { Channels, Place, Photo } from "../../components/Common";
import { WA } from "../../components/Contact";
import { seo } from "../../lib/seo";
export const metadata = seo(
  "/contato",
  "Contato | Fiore Bella Floricultura",
  "Consulte o telefone, WhatsApp e endereço da Fiore Bella em Cachoeirinha, RS.",
);
export default function Contact() {
  return (
    <section className="wrap split">
      <div>
        <h1>Contato</h1>
        <Channels />
        <WA />
        <Place />
      </div>
      <figure>
        <Photo id={2} />
        <figcaption>Imagem ilustrativa</figcaption>
      </figure>
    </section>
  );
}

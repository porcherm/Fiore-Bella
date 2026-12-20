import { business as b } from "../../config/business";
import { Photo } from "../../components/Common";
import { WA } from "../../components/Contact";
import { seo } from "../../lib/seo";
export const metadata = seo(
  "/entregas",
  "Entrega de flores em Cachoeirinha | Fiore Bella",
  "Saiba como consultar regiões atendidas, prazos e valores de entrega de flores com a Fiore Bella.",
);
const faq = [
  [
    "Qual é o valor da entrega?",
    "Consulte a floricultura. O valor depende do endereço e das condições do pedido.",
  ],
  [
    "Quais regiões são atendidas?",
    "Informe a cidade e o bairro pelo WhatsApp para verificar se a equipe atende o destino.",
  ],
  [
    "Posso escolher a data?",
    "Indique a data desejada e aguarde a confirmação do prazo pela equipe antes de fechar o pedido.",
  ],
  [
    "Como presentear alguém à distância?",
    "Escolha o presente, confirme a entrega na região e combine com a equipe os dados necessários para identificar quem vai receber o pedido.",
  ],
];
export default function Delivery() {
  return (
    <section className="wrap">
      <div className="split">
        <div>
          <h1>Entrega de flores</h1>
          <p>A Fiore Bella realiza entregas. {b.delivery}</p>
          <p>
            Na conversa, indique o produto, a data desejada e o bairro de
            destino.
          </p>
          <WA delivery>Consultar entrega</WA>
        </div>
        <figure>
          <Photo id={6} />
          <figcaption>Imagem ilustrativa</figcaption>
        </figure>
      </div>
      <h2>Perguntas frequentes</h2>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

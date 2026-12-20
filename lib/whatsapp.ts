import { business } from "../config/business";
export function whatsapp(product?: string, delivery = false) {
  const message = product
    ? "Olá! Encontrei o catálogo da Fiore Bella e gostaria de consultar o valor e a disponibilidade do produto " +
      product +
      ". Poderiam me informar também as opções de entrega?"
    : delivery
      ? "Olá! Gostaria de consultar as regiões atendidas, valores e disponibilidade de entrega."
      : "Olá! Gostaria de conhecer as opções de flores e presentes da Fiore Bella.";
  return (
    "https://wa.me/" + business.number + "?text=" + encodeURIComponent(message)
  );
}

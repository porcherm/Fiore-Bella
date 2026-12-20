export const domain = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Fiore Bella Floricultura",
  number: "5551997219014",
  phone: "(51) 99721-9014",
  street: "Rua do Parque, 204",
  area: "Vila Parque Brasília",
  city: "Cachoeirinha",
  state: "RS",
  zip: "94935-480",
  facebook: "https://www.facebook.com/FioreBellaFloriculturaCachoeirinha",
  hours: "Consulte nosso horário de atendimento pelo WhatsApp",
  intro:
    "A Fiore Bella Floricultura, localizada em Cachoeirinha, oferece flores naturais, buquês, arranjos, cestas e presentes para diferentes ocasiões.",
  delivery:
    "Quer surpreender alguém? Consulte nossa equipe para verificar disponibilidade, regiões atendidas, valores e prazos de entrega.",
};
export const location = business.city + "/" + business.state;
export const address = [
  business.street,
  business.area,
  location,
  business.zip,
].join(", ");
export const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address);
export const links = [
  ["/", "Início"],
  ["/catalogo", "Catálogo"],
  ["/sobre", "Sobre nós"],
  ["/entregas", "Entregas"],
  ["/contato", "Contato"],
];

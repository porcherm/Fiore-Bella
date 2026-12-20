# Fiore Bella Floricultura

Proposta comercial não oficial para Cachoeirinha, RS. A vitrine apresenta sete referências e permite iniciar uma conversa pelo WhatsApp. Não registra pedidos, não coleta dados em formulários, não envia mensagens automaticamente e não oferece pagamento ou cálculo de frete. Não há banco de dados, rastreadores ou serviços de terceiros carregados pela página. Ao abrir um canal externo, aplicam-se as políticas do respectivo serviço.

## Instalação e uso

Use Node.js 24 LTS e npm 11. Extraia o ZIP, entre em fiore e execute:

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para simular hospedagem, pare o servidor de desenvolvimento e rode:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Para os testes funcionais, mantenha a versão de produção em execução no modo demonstração e abra outro terminal na mesma pasta:

```sh
npx playwright install chromium
npm test
```

O teste usa /usr/bin/chromium se disponível. CHROME_PATH e BASE_URL permitem definir outro executável e endereço de teste.

## Manutenção

- app contém as rotas, estilos, metadados e fontes. A marca provisória usa app/icon.svg e Brand em components/Common.tsx. Substitua ambos com a arte aprovada. As fontes locais Cormorant Garamond e DM Sans incluem licenças em app/fonts.
- config/business.ts contém os contatos, endereço, textos comerciais e navegação. Atualize o número com DDI e DDD, apenas dígitos, e a versão formatada. lib/whatsapp.ts gera as mensagens. components/Contact.tsx controla a confirmação.
- Em data/products.ts, edite a lista products. Para adicionar um item, copie uma chamada item e altere, na ordem, ID exclusivo, slug único sem acentos, nome, índice de categoria, número da imagem, resumo, descrição, índices de ocasiões e destaque. Os índices começam em zero. As primeiras cinco categorias aparecem na capa e correspondem às imagens 0 a 4. Preserve a ordem ou ajuste as referências. A ocasião é sugestão editorial. Plantas ainda não possui item confirmado.
- Para personalizar os campos adicionais de um produto, use um objeto como `{ ...item(...), price: null, gallery: [], requiresConfirmation: true }` com os argumentos reais. Preço é em reais, sempre positivo quando confirmado. Mantenha null para consulta. Revise availability, source e isIllustrativeImage individualmente. A galeria aceita números de imagens extras.
- As imagens foram geradas especificamente para esta proposta e convertidas em WebP. Troque public/images/0.webp até 8.webp por fotos quadradas autorizadas e atualize alt em data/products.ts. Para novas fotos use o próximo número e texto alternativo correspondente. Troque hero.webp (panorama 2,5:1, flores à direita) e hero-mobile.webp (aproximadamente 10:7) e revise o alt em app/page.tsx. Confira as legendas de imagem ilustrativa também nas páginas institucionais e no catálogo. Não presuma que cores, quantidades visíveis ou embalagens da ilustração correspondam ao produto.
- Reviews fica vazio por padrão. Forneça apenas depoimentos autorizados e verificados. Não há Instagram ou e-mail publicado.
- Refaça a compilação e os testes após alterações.

## Hospedagem e autorização

A demonstração é o padrão. Ela usa noindex e nofollow, robots.txt com bloqueio geral e sitemap vazio. Os canais comerciais exigem confirmação. O link de localização abre o Google Maps. O bloqueio de indexação não restringe acesso. Para uma apresentação remota privada, proteja o acesso na hospedagem.

Só após aprovação da empresa e revisão dos dados, importe a pasta fiore em um projeto Next.js na Vercel, use npm ci e npm run build, associe o domínio autorizado e configure as duas variáveis no ambiente de produção:

```ini
NEXT_PUBLIC_DEMO=false
NEXT_PUBLIC_SITE_URL=https://dominio-aprovado.example
```

Substitua o endereço de exemplo pela origem HTTPS definitiva, sem caminho. Em servidor Node compatível, defina as mesmas variáveis antes do build e execute npm start atrás de HTTPS. Não use essas variáveis para segredos. Recompile. A combinação ativa links diretos, indexação, canonical, imagens Open Graph, sitemap e dados Florist. Revise os metadados e o JSON-LD antes da liberação. Remova as variáveis e recompile para voltar à demonstração. O WhatsApp sempre depende do envio manual. Nenhuma publicação foi feita.

## Verificação comercial

O briefing é a referência para a seleção de produtos. As fontes não comprovam o estoque atual.
- https://www.facebook.com/FioreBellaFloriculturaCachoeirinha
- https://www.evepla.com/BR/Cachoeirinha/372384866506206/Fiore-Bella-Floricultura
- https://www.solutudo.com.br/empresas/rs/cachoeirinha/floriculturas/fiore-bella-floricultura-22691776
- https://www.locaisdobrasil.com.br/encontre/floricultura/cachoeirinha-rs/fiore-bella-floricultura/65082fdc831a9c92fa85872a
- https://floriculturaspertodemim.com/e/floricultura-fiore-bella-baspiw/

A página do Facebook identificou a empresa e a cidade. Evepla mostrou endereço, telefone, entrega e menção a tulipas. Solutudo corroborou o telefone. Locais do Brasil exibiu uma proteção do Cloudflare e Floriculturas Perto de Mim retornou HTTP 403. Não foi possível verificar essas duas fontes. Horários divergentes ficaram de fora. Não foram usados CNPJ ou data de abertura como argumento institucional.

## Aprovações pendentes

- Logotipo, paleta oficial e fotos autorizadas.
- Horários atualizados, Instagram e e-mail comercial.
- Catálogo completo, descrições, preços, disponibilidade e composição dos produtos.
- Regiões atendidas, valores e prazos de entrega.
- Formas de pagamento, políticas comerciais e revisão de privacidade para a hospedagem definitiva.
- Reprodução de avaliações, domínio, dados cadastrais e autorização para publicação.

## Resultados da demonstração

Lint, verificação TypeScript e build de produção concluídos com sucesso. O teste Playwright em Chromium passou em duas execuções consecutivas. Foram verificadas 12 páginas em 320, 375, 768, 1024 e 1440 px, sem transbordamento horizontal, e 23 destinos internos com resposta HTTP 200. O teste cobre menu e Escape, busca sem acentos, filtros combinados, limpeza e estado vazio, detalhe, mensagens por produto, cancelamento da confirmação, categoria Plantas, FAQ e bloqueio de indexação. Nenhuma mensagem foi enviada. Não houve teste em aparelhos físicos ou outros navegadores.

Lighthouse móvel na página inicial local em build de produção, uma execução: desempenho 94, acessibilidade 100, boas práticas 100, SEO 66. A falha de rastreamento é esperada no modo demonstração. A versão pública não foi medida. Os testes automatizados não constituem certificação WCAG.

# Caltack Construção — modernização do portfólio

## Etapa 6

Revisão técnica concluída na branch `feat/modernizacao-portfolio-v2`, a partir de `f52b41f`, com a árvore de trabalho limpa no início. Aguardando aprovação.

- O build padrão gera HTML com título, descrição, canônica e Open Graph por rota. O build GitHub Pages compartilha a página inicial e usa navegação por hash. Ambos geram sitemap, robots.txt e favicon da Caltack.
- Imagens WebP responsivas, dimensões definidas e carregamento sob demanda nas seções secundárias. A imagem principal ficou 48% menor na versão desktop e 77% menor na versão móvel, em relação ao JPEG original. As rotas com HTML próprio antecipam a imagem principal. O rodapé das páginas internas é renderizado junto com a rota, evitando deslocamento durante o carregamento.
- Adicionado um link para pular ao conteúdo. O contraste do selo do banner móvel e do item ativo do menu foi ajustado. A abertura da galeria manteve o movimento e passou a preservar a opacidade do texto.
- Dependências atualizadas dentro das versões principais existentes. Removida a cópia legada e sem uso do Lenis.

### Validação da Etapa 6

- Lint e builds padrão e GitHub Pages passaram. Verificados em servidor local o HTML inicial, Open Graph, canônicas, favicon, sitemaps, robots.txt e o arquivo de fallback do Netlify.
- Cinco rotas dos dois builds testadas em oito larguras de 320 a 1440 px sem rolagem horizontal. Verificados links, imagens, filtros, galeria, formulário, FAQ, WhatsApp demonstrativo, retorno ao topo e movimento reduzido.
- Axe sem violações nas cinco páginas em 360, 768 e 1440 px e nos estados testados de menu e modais. O contraste sobre as imagens dos banners foi verificado por amostragem de pixels. Testados também foco, Escape e navegação por teclado.
- `npm audit` passou de 36 ocorrências para zero. A varredura por padrões de chaves e tokens no histórico Git local não encontrou correspondências. O formulário não enviou os dados de teste nem alterou cookies ou armazenamento local e de sessão.
- Lighthouse móvel 13.6.0 no build padrão local. Desempenho de 92/100 na inicial e 93/100 na galeria, com LCP de 3,3 s e 3,0 s, respectivamente. CLS de 0 e 0. Acessibilidade, boas práticas e SEO receberam 100/100 nas duas páginas.

A validação de hospedagem ocorreu nos builds locais. A configuração e os endereços públicos devem ser conferidos no ambiente implantado quando houver autorização para publicar.

## Etapa 5

Concluída localmente no commit `f52b41f`, a partir de `74f331f`.

- Os elementos abaixo da primeira tela recebem uma entrada discreta ao aparecer na área visível. O efeito ocorre uma vez por visita à página.
- Cards, links e botões receberam ajustes de sombras e estados de interação. As imagens de projetos ganham uma ampliação discreta ao passar o mouse, dentro dos limites dos cards.
- A galeria tem uma transição de abertura. Em navegadores com suporte à animação de altura do elemento `details`, o FAQ também expande e recolhe suavemente.
- O botão “Voltar ao topo” aparece após rolar a página, fica acima do WhatsApp demonstrativo e devolve o foco à marca no cabeçalho.
- Com movimento reduzido, as animações, o zoom e a suavização da rolagem ficam desativados. Os layouts, os fluxos aprovados e as dependências foram preservados.

### Validação da Etapa 5

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` passaram.
- No Chromium, as cinco rotas dos dois builds foram verificadas em oito larguras de 320 a 1440 px, sem rolagem horizontal. Orçamento, FAQ, WhatsApp demonstrativo e galeria passaram nos testes de regressão em 360, 768 e 1440 px.
- Em 360, 768 e 1440 px, foram testados os efeitos de entrada, a abertura da galeria, o FAQ e o retorno ao topo com e sem movimento reduzido. Também foram conferidos o foco ao retornar ao topo e ao fechar a galeria, e a desativação do zoom por mouse com movimento reduzido.

## Etapa 4

Implementada a partir de `8fd526a` e enviada à branch `feat/modernizacao-portfolio-v2` no commit `74f331f`. Aprovada no PC Cooper.

- O botão “Solicitar orçamento” do banner leva ao formulário demonstrativo na página inicial. A validação acontece no navegador, e a confirmação limpa os seis campos sem envio ou persistência das informações.
- O botão flutuante “WhatsApp demo” explica que o atendimento comercial está indisponível. Os ícones do cabeçalho foram destacados e identificados como ilustrativos.
- A galeria permite ampliar as fotos da categoria selecionada, navegar pelas setas ou pelos botões e fechar com Escape ou pelo botão de fechar. O foco retorna à foto de origem.
- O FAQ reúne quatro respostas expansíveis sobre construção, reformas, planejamento e orçamento. A identidade visual e os layouts aprovados foram preservados.

### Validação da Etapa 4

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` passaram.
- As cinco rotas de ambos os builds locais foram testadas no Chromium em oito larguras de 320 a 1440 px, sem rolagem horizontal.
- Em 360, 768 e 1440 px, foram verificados o foco ao acessar o formulário, os campos obrigatórios e inválidos, a confirmação, a limpeza dos campos, os quatro itens do FAQ, a abertura e o fechamento do WhatsApp demonstrativo e a navegação da galeria por teclado e pelos controles.
- Durante a simulação do orçamento no navegador, não houve envio dos dados de teste nem alteração em cookies, armazenamento local ou armazenamento de sessão.

## Etapa 3

Implementada a partir de `eb1e7b4` e enviada à branch `feat/modernizacao-portfolio-v2` no commit `8fd526a`. Aprovada visualmente no PC Cooper.

- Serviços apresenta três categorias com imagens e descrições. Quem Somos ganhou apresentação institucional, missão, visão e valores. Nosso Diferencial detalha qualidade, segurança, planejamento e compromisso.
- Trabalhos mantém as seis imagens do acervo ilustrativo. Os filtros usam categorias definidas pelo conteúdo visível das imagens e atualizam a contagem de resultados.
- O rodapé aprovado na Etapa 2 passou a ser compartilhado por todas as rotas. A apresentação da página inicial e o cabeçalho foram preservados.
- O formulário de orçamento ficou para a Etapa 4. As dependências e as configurações de publicação foram preservadas.

### Validação da Etapa 3

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` passaram.
- As cinco rotas foram verificadas no Chromium em ambos os builds locais, nas larguras de 320, 360, 430, 600, 768, 850, 1024 e 1440 px. As imagens carregaram, o rodapé apareceu uma vez por rota e não houve rolagem horizontal.
- Em 360 e 1440 px, foram verificados os links do menu, o retorno ao início, a navegação pelo rodapé e os filtros da galeria, incluindo acionamento por teclado, estado selecionado, contagem e retorno a “Todos”.

## Etapa 2

Implementada a partir de `01f4880` e enviada à branch `feat/modernizacao-portfolio-v2` no commit `eb1e7b4`. Aprovada visualmente no PC Cooper.

- A página inicial ganhou apresentação institucional, três cards com as imagens originais e links para as páginas internas, uma seção reformulada de Projetos e Obras e uma chamada para a galeria.
- Os quatro pilares são qualidade, segurança, planejamento e compromisso. O novo rodapé da página inicial usa azul-escuro e dourado, com marca, navegação e identificação de projeto demonstrativo.
- Cabeçalho, marca, banner, páginas internas e dependências preservados. O formulário de orçamento ficou para a Etapa 4.

### Validação da Etapa 2

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` passaram.
- Chromium com o build do GitHub Pages servido localmente, nas larguras de 320, 360, 430, 650, 700, 768, 1024 e 1440 px. Confirmados o carregamento das quatro imagens, a altura uniforme dos cards e a ausência de rolagem horizontal.
- Testados foco visível e acionamento por Enter nos três cards, nas duas chamadas para a galeria e no link da galeria no rodapé. As rotas esperadas abriram no topo.

## Etapa 1

Aprovada visualmente após testes locais em desktop e celular.

- Branch local `feat/modernizacao-portfolio-v2`, criada a partir de `00100ed`, o commit da versão restaurada em `origin/main`.
- A paleta grafite, azul aço, dourado e marfim está centralizada em `src/theme.css`, junto com a tipografia, os espaçamentos e os estilos compartilhados pelo cabeçalho e pelo banner.
- O cabeçalho acompanha a rolagem. O menu destaca a rota atual e, em telas menores, abre e fecha com transição, respeita a preferência por movimento reduzido e devolve o foco ao botão quando fechado com Escape.
- Os ícones originais de WhatsApp, Instagram e Facebook aparecem no cabeçalho como imagens sem links. O site continua identificado como projeto demonstrativo.
- O banner usa a imagem original `predio.jpg` com degradê e enquadramento responsivo. O botão “Conhecer projetos” abre `/trabalhos`.
- A estrutura das demais seções foi preservada. Nenhuma dependência foi adicionada.

### Validação da Etapa 1

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` concluídos com sucesso.
- Chromium com a compilação do GitHub Pages servida localmente. A largura rolável coincidiu com a largura útil em todas as rotas, nas cinco larguras testadas.

| Largura testada | Menu | Rolagem horizontal |
| --- | --- | --- |
| 360 px | Recolhível | Ausente |
| 400 px | Recolhível | Ausente |
| 768 px | Recolhível | Ausente |
| 1024 px | Horizontal | Ausente |
| 1440 px | Horizontal | Ausente |

- Confirmados o carregamento da imagem do edifício e dos três ícones, o cabeçalho visível durante a rolagem, a navegação para a galeria e a abertura e o fechamento por Escape no menu móvel.

### Orçamento na Etapa 1

- Nesta etapa, “Solicitar orçamento” ficou desabilitado com uma mensagem visível. O fluxo demonstrativo entrou na Etapa 4.

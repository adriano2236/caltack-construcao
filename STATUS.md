# Caltack Construção — modernização do portfólio

## Etapa 3

Implementada na branch `feat/modernizacao-portfolio-v2` a partir de `eb1e7b4`. Aguardando aprovação visual e autorização para push.

- Serviços apresenta três categorias com imagens e descrições. Quem Somos ganhou apresentação institucional, missão, visão e valores. Nosso Diferencial detalha qualidade, segurança, planejamento e compromisso.
- Trabalhos mantém as seis imagens do acervo ilustrativo. Os filtros usam categorias definidas pelo conteúdo visível das imagens e atualizam a contagem de resultados.
- O rodapé aprovado na Etapa 2 passou a ser compartilhado por todas as rotas. A apresentação da página inicial e o cabeçalho foram preservados.
- O formulário de orçamento segue pendente. As dependências e as configurações de publicação foram preservadas.

### Validação da Etapa 3

- `npm run lint`, `npm run build` e `npm run build -- --mode github-pages` passaram.
- As cinco rotas foram verificadas no Chromium em ambos os builds locais, nas larguras de 320, 360, 430, 600, 768, 850, 1024 e 1440 px. As imagens carregaram, o rodapé apareceu uma vez por rota e não houve rolagem horizontal.
- Em 360 e 1440 px, foram verificados os links do menu, o retorno ao início, a navegação pelo rodapé e os filtros da galeria, incluindo acionamento por teclado, estado selecionado, contagem e retorno a “Todos”.

## Etapa 2

Implementada a partir de `01f4880` e enviada à branch `feat/modernizacao-portfolio-v2` no commit `eb1e7b4`. Aprovada visualmente no PC Cooper.

- A página inicial ganhou apresentação institucional, três cards com as imagens originais e links para as páginas internas, uma seção reformulada de Projetos e Obras e uma chamada para a galeria.
- Os quatro pilares são qualidade, segurança, planejamento e compromisso. O novo rodapé da página inicial usa azul-escuro e dourado, com marca, navegação e identificação de projeto demonstrativo.
- Cabeçalho, marca, banner, páginas internas e dependências preservados. O formulário de orçamento segue pendente.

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

### Pendências da Etapa 1

- O site atual não possui uma área de orçamento. “Solicitar orçamento” está desabilitado com uma mensagem visível. Para ativá-lo, é necessário definir um destino aprovado.

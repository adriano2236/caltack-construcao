# Caltack Construção — modernização do portfólio

Etapa 1 concluída em 29/11/2026, aguardando aprovação.

- Branch local `feat/modernizacao-portfolio-v2`, criada a partir de `00100ed`, o commit da versão restaurada em `origin/main`.
- A paleta grafite, azul aço, dourado e marfim está centralizada em `src/theme.css`, junto com a tipografia, os espaçamentos e os estilos compartilhados pelo cabeçalho e pelo banner.
- O cabeçalho acompanha a rolagem. O menu destaca a rota atual e, em telas menores, abre e fecha com transição, respeita a preferência por movimento reduzido e devolve o foco ao botão quando fechado com Escape.
- Os ícones originais de WhatsApp, Instagram e Facebook aparecem no cabeçalho como imagens sem links. O site continua identificado como projeto demonstrativo.
- O banner usa a imagem original `predio.jpg` com degradê e enquadramento responsivo. O botão “Conhecer projetos” abre `/trabalhos`.
- A estrutura das demais seções foi preservada. Nenhuma dependência foi adicionada.

## Validação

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

## Pendências

- O site atual não possui uma área de orçamento. “Solicitar orçamento” está desabilitado com uma mensagem visível. Para ativá-lo, é necessário definir um destino aprovado.
- Aprovar a direção visual e o comportamento do menu. Esta etapa ficou na branch local, sem push, merge ou publicação.

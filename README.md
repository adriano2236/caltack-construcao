# Caltack Construção 2.0

Portfólio demonstrativo de um site institucional de construção civil. A marca é fictícia e a galeria reúne referências ilustrativas de arquitetura, interiores e obras.

## Funcionalidades

- Página inicial responsiva, catálogo de serviços, apresentação institucional e páginas de diferenciais e projetos.
- Galeria com filtros por categoria, ampliação das imagens, navegação por setas e fechamento com Escape.
- Simulação de orçamento com seis campos, validação no navegador e limpeza após a confirmação. O site não transmite nem persiste os dados.
- Perguntas frequentes expansíveis, botão de retorno ao topo e WhatsApp demonstrativo. Os ícones das redes sociais são ilustrativos.
- Navegação por teclado, link para pular ao conteúdo e suporte à preferência de movimento reduzido.

## Tecnologias

React, React Router, Vite, CSS, React Icons e Lenis. O site é distribuído como arquivos estáticos e usa imagens WebP com versões responsivas.

## Execução local

Use Node.js 22.12 ou superior e npm.

```sh
npm ci
npm run dev
```

Abra a URL indicada pelo Vite. Para validar a compilação de produção, execute:

```sh
npm run lint
npm audit
npm run build
npm run preview
```

## Builds por plataforma

| Plataforma | Compilação | Rotas |
| --- | --- | --- |
| Netlify | `npm run build` | `BrowserRouter`, com URLs como `/servicos/` |
| GitHub Pages | `npm run build -- --mode github-pages` | `HashRouter`, com URLs como `/caltack-construcao/#/servicos` |

Ambos os comandos geram arquivos em `dist/`. Para conferir a versão GitHub Pages localmente, execute `npm run preview -- --mode github-pages` após gerar esse build. O arquivo `public/_redirects` fornece o fallback do Netlify para rotas servidas pela SPA. O workflow do GitHub Pages publica somente a partir da `main`.

### Metadados e indexação

O build padrão gera um HTML inicial para cada rota com título, descrição, URL canônica e Open Graph próprios. O React também atualiza o título e a descrição ao navegar. O conteúdo das páginas é renderizado no navegador.

No GitHub Pages, os fragmentos da URL são resolvidos pelo navegador, portanto o sitemap e os metadados de compartilhamento usam a página inicial. O `robots.txt` gerado fica na raiz do artefato. Em um site de projeto do GitHub Pages, as regras de rastreamento do domínio são lidas no `/robots.txt` da origem, acima do caminho do projeto.

As URLs de referência ficam em `src/seo.js`. Se o domínio ou o caminho público mudar, atualize essas URLs antes de gerar o build correspondente.

Veja [STATUS.md](STATUS.md) para o histórico das etapas e os resultados de validação.

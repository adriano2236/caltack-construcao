# Caltack Construção

Site institucional desenvolvido em React.

## 🚀 Tecnologias
- React
- Vite
- CSS
- GitHub
- Netlify

## 🌐 Site online
https://caltack-construcao.netlify.app

## GitHub Pages

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**
como fonte. O workflow valida pull requests e publica o conteúdo de `dist`
somente a partir da branch `main`.

Para gerar o mesmo build localmente, execute
`npm run build -- --mode github-pages`. No Pages, as rotas usam o formato
`/caltack-construcao/#/servicos`, que permite abrir ou recarregar páginas
internas em um servidor estático. O build padrão continua usando rotas sem
hash e a base `/`.

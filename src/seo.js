export const siteName = "Caltack Construção";
export const netlifyUrl = "https://caltack-construcao.netlify.app/";
export const pagesUrl = "https://adriano2236.github.io/caltack-construcao/";

export const metadata = {
  "/": {
    title: "Caltack Construção | Portfólio demonstrativo",
    description: "Portfólio demonstrativo de construção civil com serviços de construção, reforma e acabamento, galeria de projetos e simulação de orçamento.",
  },
  "/servicos": {
    title: "Serviços | Caltack Construção",
    description: "Conheça o catálogo demonstrativo de construção, reformas e acabamento para espaços residenciais e comerciais.",
  },
  "/quem-somos": {
    title: "Quem Somos | Caltack Construção",
    description: "Conheça a proposta institucional, a missão, a visão e os valores da Caltack, marca fictícia criada para um portfólio de construção civil.",
  },
  "/diferencial": {
    title: "Nosso Diferencial | Caltack Construção",
    description: "Veja como qualidade, segurança, planejamento e compromisso orientam a proposta demonstrativa da Caltack Construção.",
  },
  "/trabalhos": {
    title: "Galeria de Projetos | Caltack Construção",
    description: "Explore o acervo ilustrativo da Caltack com referências de arquitetura, interiores, planejamento e canteiros de obras.",
  },
};

export function routeUrl(path, base) {
  return new URL(path === "/" ? "" : path.slice(1) + "/", base).href;
}

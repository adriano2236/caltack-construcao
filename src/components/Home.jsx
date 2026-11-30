import { createElement } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiClipboard, FiShield, FiTarget } from "react-icons/fi";
import Hero from "./Hero";
import Cards from "./Cards";
import "./home.css";

const pillars = [
  { title: "Qualidade", description: "Atenção aos materiais, à execução e aos acabamentos.", Icon: FiAward },
  { title: "Segurança", description: "Prevenção de riscos e cuidado com as pessoas no canteiro.", Icon: FiShield },
  { title: "Planejamento", description: "Organização das etapas, dos prazos e dos recursos da obra.", Icon: FiClipboard },
  { title: "Compromisso", description: "Clareza na comunicação e responsabilidade com o que foi combinado.", Icon: FiTarget },
];

function GalleryLink({ children }) {
  return (
    <Link className="home-gallery-link" to="/trabalhos">
      {children} <FiArrowRight aria-hidden="true" />
    </Link>
  );
}

function HomeFooter() {
  return (
    <footer className="home-footer">
      <div className="home-container">
        <div className="home-footer__content">
          <div>
            <Link className="site-brand" to="/">
              <span className="site-brand__mark" aria-hidden="true">C</span>
              <span>
                <strong>Caltack</strong>
                <span className="site-brand__subtitle">Construção</span>
              </span>
            </Link>
            <p>Projeto fictício de demonstração para portfólio.</p>
          </div>
          <nav aria-label="Rodapé">
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/servicos">Serviços</Link></li>
              <li><Link to="/quem-somos">Quem Somos</Link></li>
              <li><Link to="/diferencial">Diferencial</Link></li>
              <li><Link to="/trabalhos">Galeria de projetos</Link></li>
            </ul>
          </nav>
        </div>
        <small>© {new Date().getFullYear()} Caltack Construção</small>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="home">
      <main>
        <Hero />
        <section className="home-container home-section" aria-labelledby="home-intro">
          <div className="home-intro">
            <h2 id="home-intro">Construção civil do planejamento ao acabamento</h2>
            <p>
              A Caltack Construção é uma construtora fictícia que apresenta soluções
              de construção, reforma e acabamento para projetos residenciais e comerciais.
            </p>
          </div>
          <Cards />
        </section>

        <section className="home-container" aria-labelledby="home-projects">
          <div className="home-project">
            <div className="home-project__image">
              <img src={import.meta.env.BASE_URL + "obra2.jpg"} alt="" loading="lazy" />
            </div>
            <div className="home-project__body">
              <h2 id="home-projects">Projetos e Obras</h2>
              <p>
                Veja exemplos ilustrativos de edificações residenciais e comerciais
                na galeria de projetos.
              </p>
              <GalleryLink>Ver galeria de projetos</GalleryLink>
            </div>
          </div>
        </section>

        <section className="home-container home-section" aria-labelledby="home-pillars">
          <h2 id="home-pillars">Pilares da Caltack</h2>
          <ul className="home-pillars">
            {pillars.map(({ title, description, Icon }) => (
              <li key={title}>
                {createElement(Icon, { "aria-hidden": true })}
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-cta" aria-labelledby="home-cta">
          <div className="home-container home-cta__inner">
            <h2 id="home-cta">Explore o portfólio da Caltack</h2>
            <GalleryLink>Acessar a galeria</GalleryLink>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

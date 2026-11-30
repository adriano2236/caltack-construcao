import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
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

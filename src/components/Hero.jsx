import { Link } from "react-router-dom";
import "./hero.css";

function goToQuote() {
  const heading = document.getElementById("orcamento");
  heading.scrollIntoView({ block: "start" });
  heading.focus({ preventScroll: true });
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <p className="hero__label">Projeto demonstrativo</p>
        <h1 id="hero-title">Construindo o futuro com qualidade</h1>
        <p className="hero__subtitle">Engenharia, planejamento e excelência em cada detalhe</p>

        <div className="hero__actions">
          <button
            className="hero__button hero__button--quote"
            type="button"
            aria-describedby="quote-status"
            onClick={goToQuote}
          >
            Solicitar orçamento
          </button>
          <Link className="hero__button" to="/trabalhos">
            Conhecer projetos
          </Link>
        </div>
        <p className="hero__note" id="quote-status">Formulário demonstrativo para simular uma solicitação de orçamento.</p>
      </div>
    </section>
  );
}

export default Hero;

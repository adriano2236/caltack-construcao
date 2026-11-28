import { Link } from "react-router-dom";
import "./cards.css";

function Cards() {
  return (
    <section className="cards">
      <Link className="card" to="/servicos">
        <img src={`${import.meta.env.BASE_URL}obra4.jpg`} alt="Serviços" loading="lazy" />
        <h3>Nossos Serviços</h3>
      </Link>

      <Link className="card" to="/quem-somos">
        <img src={`${import.meta.env.BASE_URL}obra5.jpg`} alt="Quem Somos" loading="lazy" />
        <h3>Quem Somos</h3>
      </Link>

      <Link className="card" to="/diferencial">
        <img src={`${import.meta.env.BASE_URL}obra6.jpg`} alt="Diferencial" loading="lazy" />
        <h3>Nosso Diferencial</h3>
      </Link>
      <Link className="card destaque" to="/trabalhos">
        <img src={`${import.meta.env.BASE_URL}obra2.jpg`} alt="Trabalhos" loading="lazy" />

        <div className="card-text">
          <h3>Projetos e Obras</h3>

          <p>
            Explore nossos projetos concluídos, obras em andamento e imóveis
            prontos para venda. Cada trabalho representa nossa evolução,
            qualidade de execução e compromisso com resultados reais.
          </p>

          <ul className="mini-lista">
            <li>✔ Obras já finalizadas</li>
            <li>✔ Projetos em andamento</li>
            <li>✔ Imóveis disponíveis para venda</li>
            <li>✔ Evolução dos nossos trabalhos</li>
          </ul>

          <span className="ver-mais">Ver projetos →</span>
        </div>
      </Link>
    </section>
  );
}

export default Cards;

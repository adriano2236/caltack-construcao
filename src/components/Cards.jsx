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
            Veja uma galeria ilustrativa de projetos residenciais e comerciais.
          </p>

          <ul className="mini-lista">
            <li>✔ Construções residenciais</li>
            <li>✔ Edificações comerciais</li>
            <li>✔ Reformas e acabamentos</li>
          </ul>

          <span className="ver-mais">Ver projetos →</span>
        </div>
      </Link>
    </section>
  );
}

export default Cards;

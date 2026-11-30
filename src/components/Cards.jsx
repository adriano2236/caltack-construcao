import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const cards = [
  {
    title: "Nossos Serviços",
    description: "Construção, reforma e acabamento para ambientes residenciais e comerciais.",
    image: "obra4.jpg",
    path: "/servicos",
    action: "Ver serviços",
  },
  {
    title: "Quem Somos",
    description: "Conheça a proposta da Caltack e a identidade por trás deste projeto institucional.",
    image: "obra5.jpg",
    path: "/quem-somos",
    action: "Conhecer a Caltack",
  },
  {
    title: "Nosso Diferencial",
    description: "Planejamento, comunicação clara e atenção à qualidade em cada etapa da obra.",
    image: "obra6.jpg",
    path: "/diferencial",
    action: "Ver o diferencial",
  },
];

export default function Cards() {
  return (
    <ul className="home-card-grid">
      {cards.map(({ title, description, image, path, action }) => (
        <li key={path}>
          <Link className="home-card" to={path}>
            <img src={import.meta.env.BASE_URL + image} alt="" loading="lazy" />
            <div className="home-card__body">
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="home-card__action">
                {action} <FiArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

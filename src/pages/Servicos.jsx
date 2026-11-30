import ProjectImage from "../components/ProjectImage";
import InternalPage from "./InternalPage";

const services = [
  {
    category: "Construção",
    title: "Obras residenciais e comerciais",
    description: "Execução organizada em etapas, da preparação do canteiro à conclusão da obra.",
    image: "obra2",
  },
  {
    category: "Reforma",
    title: "Adequação de espaços",
    description: "Intervenções em ambientes existentes para melhorar sua distribuição, circulação e condições de uso.",
    image: "obra6",
  },
  {
    category: "Acabamento",
    title: "Finalização de ambientes",
    description: "Aplicação de revestimentos, pintura e arremates com atenção à combinação de materiais e ao uso de cada espaço.",
    image: "obra3",
  },
];

export default function Servicos() {
  return (
    <InternalPage
      title="Nossos Serviços"
      description="Conheça o catálogo demonstrativo de construção, reforma e acabamento para projetos residenciais e comerciais."
      image="obra4"
    >
      <section className="internal-wrap internal-section" aria-labelledby="service-categories">
        <h2 id="service-categories">Serviços por categoria</h2>
        <ul className="internal-grid">
          {services.map(({ category, title, description, image }) => (
            <li className="internal-card" key={category}>
              <ProjectImage image={image} />
              <div className="internal-card__body">
                <p className="internal-category">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </InternalPage>
  );
}

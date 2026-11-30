import { useState } from "react";
import InternalPage from "./InternalPage";

const projects = [
  { image: "obra1.jpg", category: "Arquitetura e interiores", title: "Fachada contemporânea", alt: "Edifício com brises de madeira, marquise e térreo envidraçado" },
  { image: "obra2.jpg", category: "Canteiro de obras", title: "Execução de estrutura", alt: "Dois profissionais observam as armaduras em uma obra" },
  { image: "obra3.jpg", category: "Arquitetura e interiores", title: "Ambiente residencial", alt: "Sala de estar com grandes janelas e estante embutida" },
  { image: "obra4.jpg", category: "Planejamento", title: "Análise de plantas", alt: "Plantas, calculadora e capacete sobre uma mesa de trabalho" },
  { image: "obra5.jpg", category: "História da construção", title: "Registro histórico", alt: "Fotografia em preto e branco de trabalhadores sentados em uma viga acima da cidade" },
  { image: "obra6.jpg", category: "Canteiro de obras", title: "Organização do canteiro", alt: "Profissional com colete refletivo observa caminhão e escoramento no canteiro" },
];

const all = "Todos";
const categories = [all, ...new Set(projects.map(({ category }) => category))];

export default function Trabalhos() {
  const [category, setCategory] = useState(all);
  const visibleProjects = category === all ? projects : projects.filter(project => project.category === category);
  const count = visibleProjects.length;

  return (
    <InternalPage
      title="Galeria de projetos"
      description="Acervo ilustrativo com referências de arquitetura, interiores, planejamento e construção."
      image="obra2.jpg"
    >
      <section className="internal-wrap internal-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Referências visuais</h2>
        <div className="internal-filters" role="group" aria-label="Filtrar referências por categoria">
          {categories.map(option => (
            <button type="button" key={option} aria-pressed={option === category} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
        <p className="internal-result" role="status">{count} {count === 1 ? "imagem exibida" : "imagens exibidas"}</p>
        <ul className="internal-grid" aria-label="Imagens da galeria">
          {visibleProjects.map(({ image, category, title, alt }) => (
            <li className="internal-card" key={image}>
              <img src={import.meta.env.BASE_URL + image} alt={alt} loading="lazy" />
              <div className="internal-card__body">
                <p className="internal-category">{category}</p>
                <h3>{title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </InternalPage>
  );
}

import ProjectImage from "../components/ProjectImage";
import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import InternalPage from "./InternalPage";

const projects = [
  { image: "obra1", category: "Arquitetura e interiores", title: "Fachada contemporânea", alt: "Edifício com brises de madeira, marquise e térreo envidraçado" },
  { image: "obra2", category: "Canteiro de obras", title: "Execução de estrutura", alt: "Dois profissionais observam as armaduras em uma obra" },
  { image: "obra3", category: "Arquitetura e interiores", title: "Ambiente residencial", alt: "Sala de estar com grandes janelas e estante embutida" },
  { image: "obra4", category: "Planejamento", title: "Análise de plantas", alt: "Plantas, calculadora e capacete sobre uma mesa de trabalho" },
  { image: "obra5", category: "História da construção", title: "Registro histórico", alt: "Fotografia em preto e branco de trabalhadores sentados em uma viga acima da cidade" },
  { image: "obra6", category: "Canteiro de obras", title: "Organização do canteiro", alt: "Profissional com colete refletivo observa caminhão e escoramento no canteiro" },
];

const all = "Todos";
const categories = [all, ...new Set(projects.map(({ category }) => category))];

export default function Trabalhos() {
  const [category, setCategory] = useState(all);
  const visibleProjects = category === all ? projects : projects.filter(project => project.category === category);
  const count = visibleProjects.length;
  const dialog = useRef(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photo = visibleProjects[photoIndex] ?? visibleProjects[0];

  function openPhoto(index) {
    setPhotoIndex(index);
    dialog.current.showModal();
  }

  function movePhoto(direction) {
    setPhotoIndex(index => (index + direction + count) % count);
  }

  function handlePhotoKey(event) {
    if (count < 2) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      movePhoto(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <InternalPage
      title="Galeria de projetos"
      description="Acervo ilustrativo com referências de arquitetura, interiores, planejamento e construção."
      image="obra2"
    >
      <section className="internal-wrap internal-section" aria-labelledby="gallery-title">
        <h2 id="gallery-title">Referências visuais</h2>
        <div className="internal-filters" role="group" aria-label="Filtrar referências por categoria">
          {categories.map(option => (
            <button type="button" key={option} aria-pressed={option === category} onClick={() => { setCategory(option); setPhotoIndex(0); }}>
              {option}
            </button>
          ))}
        </div>
        <p className="internal-result" role="status">{count} {count === 1 ? "imagem exibida" : "imagens exibidas"}</p>
        <ul className="internal-grid" aria-label="Imagens da galeria">
          {visibleProjects.map(({ image, category, title, alt }, index) => (
            <li className="internal-card" key={image}>
              <button className="gallery-image-button" type="button" aria-haspopup="dialog" aria-label={`Ampliar foto: ${title}`} onClick={() => openPhoto(index)}>
                <ProjectImage image={image} alt={alt} />
                <span><FiMaximize2 aria-hidden="true" /></span>
              </button>
              <div className="internal-card__body">
                <p className="internal-category">{category}</p>
                <h3>{title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <dialog className="interaction-dialog gallery-dialog" ref={dialog} aria-labelledby="gallery-dialog-title" onKeyDown={handlePhotoKey} data-lenis-prevent>
        <div className="gallery-dialog__header">
          <h2 id="gallery-dialog-title">Foto ampliada</h2>
          <button type="button" className="gallery-control" aria-label="Fechar foto ampliada" onClick={() => dialog.current.close()}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <ProjectImage image={photo.image} alt={photo.alt} sizes="(max-width: 900px) 90vw, 850px" />
        <div className="gallery-dialog__navigation">
          <button type="button" className="gallery-control" aria-label="Foto anterior" onClick={() => movePhoto(-1)} disabled={count < 2}>
            <FiChevronLeft aria-hidden="true" />
          </button>
          <p role="status">{photo.title} · {photoIndex + 1} de {count}</p>
          <button type="button" className="gallery-control" aria-label="Próxima foto" onClick={() => movePhoto(1)} disabled={count < 2}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </InternalPage>
  );
}

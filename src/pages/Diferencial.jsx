import ProjectImage from "../components/ProjectImage";
import { createElement } from "react";
import { FiAward, FiClipboard, FiShield, FiTarget } from "react-icons/fi";
import InternalPage from "./InternalPage";

const pillars = [
  { title: "Qualidade", description: "Escolher materiais adequados ao uso e conferir a execução antes de avançar para os acabamentos.", Icon: FiAward },
  { title: "Segurança", description: "Identificar riscos, organizar o canteiro e orientar a equipe para proteger as pessoas durante a obra.", Icon: FiShield },
  { title: "Planejamento", description: "Definir a sequência das etapas, os recursos e os prazos, acompanhando os ajustes conforme a obra avança.", Icon: FiClipboard },
  { title: "Compromisso", description: "Comunicar decisões e mudanças com clareza e acompanhar o que foi combinado até a entrega.", Icon: FiTarget },
];

export default function Diferencial() {
  return (
    <InternalPage
      title="Nosso Diferencial"
      description="Quatro princípios orientam a proposta da Caltack para organizar o trabalho e conduzir cada etapa de uma obra."
      image="obra6"
    >
      <section className="internal-wrap internal-section internal-split internal-split--pillars" aria-labelledby="approach-title">
        <ProjectImage image="obra4" alt="Mãos analisam plantas ao lado de um capacete de segurança" sizes="(max-width: 700px) 90vw, 600px" />
        <div>
          <h2 id="approach-title">Do canteiro à entrega</h2>
          <ul className="internal-pillars">
            {pillars.map(({ title, description, Icon }) => (
              <li className="internal-panel" key={title}>
                {createElement(Icon, { "aria-hidden": true })}
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </InternalPage>
  );
}

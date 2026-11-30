import ProjectImage from "../components/ProjectImage";
import InternalPage from "./InternalPage";

export default function QuemSomos() {
  return (
    <InternalPage
      title="Quem Somos"
      description="Conheça a proposta institucional da Caltack Construção, marca fictícia criada para um portfólio de construção civil."
      image="obra1"
    >
      <section className="internal-wrap internal-section internal-split" aria-labelledby="about-title">
        <ProjectImage image="obra2" alt="Profissionais com capacetes acompanham uma obra em andamento" sizes="(max-width: 700px) 90vw, 600px" />
        <div>
          <h2 id="about-title">Uma proposta para a construção civil</h2>
          <p>O projeto apresenta uma construtora voltada a obras residenciais e comerciais, com serviços que vão da construção à reforma e ao acabamento.</p>
          <p>A proposta reúne planejamento, cuidado com as pessoas no canteiro e comunicação clara ao longo de cada etapa.</p>
        </div>
      </section>
      <section className="internal-band" aria-labelledby="company-principles">
        <div className="internal-wrap internal-section">
          <h2 id="company-principles">Missão, visão e valores</h2>
          <div className="internal-grid">
            <article className="internal-panel">
              <h3>Missão</h3>
              <p>Construir e transformar espaços para atender ao uso previsto, com atenção à segurança e à qualidade da execução.</p>
            </article>
            <article className="internal-panel">
              <h3>Visão</h3>
              <p>Promover uma forma de construir em que as etapas da obra sejam bem planejadas e compreendidas por todos os envolvidos.</p>
            </article>
            <article className="internal-panel">
              <h3>Valores</h3>
              <p>Qualidade nos detalhes, cuidado com as pessoas, organização e responsabilidade com os compromissos assumidos.</p>
            </article>
          </div>
        </div>
      </section>
    </InternalPage>
  );
}

import { useNavigate } from "react-router-dom";
import "./pages.css";

function Trabalhos() {
  const navigate = useNavigate();

  return (
    <div
      className="page-bg trabalhos-section"
      style={{
        backgroundImage:
          `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${import.meta.env.BASE_URL}obra2.jpg')`,
      }}
    >
      <div className="page-content">
        <button onClick={() => navigate("/")}>← Voltar</button>

        <h1>Nossos Trabalhos</h1>

        <div className="obras">
          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra1.jpg`} alt="" loading="lazy" />
          </div>

          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra2.jpg`} alt="" loading="lazy" />
          </div>

          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra3.jpg`} alt="" loading="lazy" />
          </div>

          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra4.jpg`} alt="" loading="lazy" />
          </div>

          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra5.jpg`} alt="" loading="lazy" />
          </div>

          <div className="obra">
            <img src={`${import.meta.env.BASE_URL}obra6.jpg`} alt="" loading="lazy" />
          </div>
        </div>

        <h2>Imóveis para Venda</h2>
        <p>Em breve novos projetos disponíveis para comercialização.</p>
      </div>
    </div>
  );
}

export default Trabalhos;


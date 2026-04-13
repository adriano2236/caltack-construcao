import { useNavigate } from "react-router-dom";
import "./pages.css";

function Trabalhos() {
  const navigate = useNavigate();

  return (
    <div
      className="page-bg trabalhos-section"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/obra2.jpg')",
      }}
    >
      <div className="page-content">
        <button onClick={() => navigate("/")}>← Voltar</button>

        <h1>Nossos Trabalhos</h1>

        <div className="obras">
          <div className="obra">
            <img src="/obra1.jpg" alt="Obra 1" loading="lazy" />
          </div>

          <div className="obra">
            <img src="/obra2.jpg" alt="Obra 2" loading="lazy" />
          </div>

          <div className="obra">
            <img src="/obra3.jpg" alt="Obra 3" loading="lazy" />
          </div>

          <div className="obra">
            <img src="/obra4.jpg" alt="Obra 4" loading="lazy" />
          </div>

          <div className="obra">
            <img src="/obra5.jpg" alt="Obra 5" loading="lazy" />
          </div>

          <div className="obra">
            <img src="/obra6.jpg" alt="Obra 6" loading="lazy" />
          </div>
        </div>

        <h2>Imóveis para Venda</h2>
        <p>Em breve novos projetos disponíveis para comercialização.</p>
      </div>
    </div>
  );
}

export default Trabalhos;


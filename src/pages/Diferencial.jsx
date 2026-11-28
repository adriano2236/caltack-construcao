import { useNavigate } from "react-router-dom";
import "./pages.css";

function Diferencial() {
  const navigate = useNavigate();

  return (
    <div
      className="page-bg"
      style={{
        backgroundImage:
          `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${import.meta.env.BASE_URL}obra6.jpg')`,
      }}
    >
      <div className="page-content">
        <button onClick={() => navigate("/")}>← Voltar</button>

        <h1>Nosso Diferencial</h1>

        <p>
          A proposta da construtora fictícia destaca planejamento, comunicação
          clara e atenção à qualidade em cada etapa de uma obra.
        </p>
      </div>
    </div>
  );
}

export default Diferencial;

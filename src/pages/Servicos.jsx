import { useNavigate } from "react-router-dom";
import "./pages.css";

function Servicos() {
  const navigate = useNavigate();

  return (
    <div className="page-bg" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}obra4.jpg')` }}>
      <div className="page-content">
        <button onClick={() => navigate("/")}>← Voltar</button>

        <h1>Nossos Serviços</h1>

        <p>
          O catálogo fictício reúne exemplos de serviços de construção, reforma
          e acabamento para projetos residenciais e comerciais.
        </p>
      </div>
    </div>
  );
}

export default Servicos;

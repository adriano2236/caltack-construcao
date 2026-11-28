import { useNavigate } from "react-router-dom";
import "./pages.css";

function QuemSomos() {
  const navigate = useNavigate();

  return (
    <div className="page-bg" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}obra5.jpg')` }}>
      <div className="page-content">
        <button onClick={() => navigate("/")}>← Voltar</button>

        <h1>Quem Somos</h1>

        <p>
          Caltack Construção é uma marca fictícia criada para demonstrar um site
          institucional de construção civil em um portfólio de desenvolvimento web.
        </p>
      </div>
    </div>
  );
}

export default QuemSomos;

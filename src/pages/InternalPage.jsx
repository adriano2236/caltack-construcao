import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import useScrollEntrance from "../components/useScrollEntrance";
import "./pages.css";

export default function InternalPage({ title, description, image, children }) {
  const mainRef = useScrollEntrance();

  return (
    <main className="internal" ref={mainRef}>
      <div className="internal-hero">
        {image && (
          <img className="internal-hero__image" src={import.meta.env.BASE_URL + image} alt="" />
        )}
        <div className="internal-wrap internal-hero__body">
          <Link className="internal-back" to="/">
            <FiArrowLeft aria-hidden="true" /> Voltar ao início
          </Link>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </main>
  );
}

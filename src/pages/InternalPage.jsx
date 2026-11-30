import ProjectImage from "../components/ProjectImage";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import useScrollEntrance from "../components/useScrollEntrance";
import "./pages.css";

export default function InternalPage({ title, description, image, children }) {
  const mainRef = useScrollEntrance();

  return (
    <main id="conteudo" className="internal" tabIndex={-1} ref={mainRef}>
      <div className="internal-hero">
        {image && (
          <ProjectImage className="internal-hero__image" image={image} sizes="100vw" loading="eager" fetchPriority="high" />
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

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let wasVisible;
    function update() {
      const show = window.scrollY > 480;
      if (show !== wasVisible) {
        wasVisible = show;
        setVisible(show);
      }
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function goToTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(".site-header .site-brand")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <button type="button" className="back-to-top" aria-label="Voltar ao topo" title="Voltar ao topo" hidden={!visible} onClick={goToTop}>
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}

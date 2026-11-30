import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import WhatsAppDemo from "./components/WhatsAppDemo";
import BackToTop from "./components/BackToTop";
import PageMetadata from "./components/PageMetadata";
import "./polish.css";
const Trabalhos = lazy(() => import("./pages/Trabalhos"));
const Servicos = lazy(() => import("./pages/Servicos"));
const QuemSomos = lazy(() => import("./pages/QuemSomos"));
const Diferencial = lazy(() => import("./pages/Diferencial"));
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;

    function update() {
      lenis?.destroy();
      lenis = motion.matches ? undefined : new Lenis({
        autoRaf: true,
        duration: 1.1,
        smoothWheel: true,
        touchMultiplier: 1.2,
        wheelMultiplier: 0.9,
        lerp: 0.08,
      });
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      lenis?.destroy();
    };
  }, []);

  return null;
}

function skipToContent(event) {
  const main = document.getElementById("conteudo");
  if (!main) return;
  event.preventDefault();
  main.scrollIntoView({ block: "start" });
  main.focus({ preventScroll: true });
}

function App() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousLocation = useRef(location);

  useLayoutEffect(() => {
    if (
      previousLocation.current !== location &&
      (previousLocation.current.pathname !== location.pathname || location.pathname === "/") &&
      navigationType !== "POP"
    ) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    previousLocation.current = location;
  }, [location, navigationType]);

  return (
    <>
      <PageMetadata />
      <SmoothScroll />
      <a className="skip-link" href="#conteudo" onClick={skipToContent}>Ir para o conteúdo</a>
      <Header />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/diferencial" element={<Diferencial />} />
          <Route path="/trabalhos" element={<Trabalhos />} />
        </Routes>
        {location.pathname !== "/" && <Footer />}
      </Suspense>
      <div className="floating-actions">
        <BackToTop />
        <WhatsAppDemo />
      </div>
    </>
  );
}

export default App;

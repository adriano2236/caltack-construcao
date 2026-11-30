import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import WhatsAppDemo from "./components/WhatsAppDemo";
const Trabalhos = lazy(() => import("./pages/Trabalhos"));
const Servicos = lazy(() => import("./pages/Servicos"));
const QuemSomos = lazy(() => import("./pages/QuemSomos"));
const Diferencial = lazy(() => import("./pages/Diferencial"));
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      // 👈 AQUI
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: true,
      touchMultiplier: 1.2,
      wheelMultiplier: 0.9,
      lerp: 0.08,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return null;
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
      <SmoothScroll />
      <Header />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/diferencial" element={<Diferencial />} />
          <Route path="/trabalhos" element={<Trabalhos />} />
        </Routes>
      </Suspense>
      {location.pathname !== "/" && <Footer />}
      <WhatsAppDemo />
    </>
  );
}

export default App;

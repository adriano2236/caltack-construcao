import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./header.css";

const routes = [
  ["/", "Início"],
  ["/servicos", "Serviços"],
  ["/quem-somos", "Quem Somos"],
  ["/diferencial", "Diferencial"],
  ["/trabalhos", "Trabalhos"],
];

const socialIcons = [
  ["whatsapp", "WhatsApp"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
];

function Header() {
  const [openLocation, setOpenLocation] = useState(null);
  const location = useLocation();
  const open = openLocation === location;
  const menuButton = useRef(null);

  function closeMenu() {
    setOpenLocation(null);
  }

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 900px)");

    function handleKeyDown(event) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        closeMenu();
        if (!desktop.matches) menuButton.current?.focus();
      }
    }

    function handleResize(event) {
      if (event.matches) closeMenu();
    }

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" to="/" onClick={closeMenu}>
          <span className="site-brand__mark" aria-hidden="true">C</span>
          <span>
            <strong>Caltack</strong>
            <span className="site-brand__subtitle">Construção</span>
          </span>
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="site-menu-button"
          aria-label="Menu de navegação"
          aria-expanded={open}
          aria-controls="header-navigation"
          onClick={() => setOpenLocation(open ? null : location)}
        >
          <span aria-hidden="true" />
        </button>

        <nav
          id="header-navigation"
          className="site-nav"
          aria-label="Principal"
          data-open={open}
          data-lenis-prevent
        >
          <ul className="site-nav__links">
            {routes.map(([path, label]) => (
              <li key={path}>
                <NavLink end to={path} onClick={closeMenu}>{label}</NavLink>
              </li>
            ))}
          </ul>
          <ul className="site-nav__social" aria-label="Redes sociais ilustrativas">
            {socialIcons.map(([name, label]) => (
              <li key={name}>
                <img
                  src={`${import.meta.env.BASE_URL}icon-${name}.png`}
                  alt={`${label} (ilustrativo)`}
                  title={`${label} · Ícone ilustrativo`}
                  width="19"
                  height="19"
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./header.css";

function Header() {
  const [open, setOpen] = useState(false);

  const menuButton = useRef(null);

  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setOpen(false);
        menuButton.current.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="header">
      <h2 className="logo">Caltack Construção</h2>

      <button
        ref={menuButton}
        type="button"
        className="menuIcon"
        aria-label="Menu de navegação"
        aria-expanded={open}
        aria-controls="header-navigation"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <span aria-hidden="true">☰</span>
      </button>

      <nav id="header-navigation" className="menu" aria-label="Principal" hidden={!open}>
        <Link to="/" onClick={closeMenu}>Início</Link>
        <Link to="/servicos" onClick={closeMenu}>Serviços</Link>
        <Link to="/quem-somos" onClick={closeMenu}>Quem Somos</Link>
        <Link to="/diferencial" onClick={closeMenu}>Diferencial</Link>
        <Link to="/trabalhos" onClick={closeMenu}>Trabalhos</Link>
      </nav>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";
import { useState } from "react";
import "./header.css";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="logo">Empresa</h2>

      <button
        className="menuIcon"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
      >
        ☰
      </button>

      <nav className={`menu ${open ? "menu-open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Início</Link>
        <Link to="/servicos" onClick={() => setOpen(false)}>Serviços</Link>
        <Link to="/quem-somos" onClick={() => setOpen(false)}>Quem Somos</Link>
        <Link to="/diferencial" onClick={() => setOpen(false)}>Diferencial</Link>
        <Link to="/trabalhos" onClick={() => setOpen(false)}>Trabalhos</Link>
      </nav>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";
import { useState } from "react";
import "./header.css";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="logo">Empresa</h2>

      <div className="menuIcon" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {open && (
        <nav className="menu">
          <Link to="/" onClick={() => setOpen(false)}>Início</Link>
          <Link to="/servicos" onClick={() => setOpen(false)}>Serviços</Link>
          <Link to="/quem-somos" onClick={() => setOpen(false)}>Quem Somos</Link>
          <Link to="/diferencial" onClick={() => setOpen(false)}>Diferencial</Link>
          <Link to="/trabalhos" onClick={() => setOpen(false)}>Trabalhos</Link>
        </nav>
      )}
    </header>
  );
}

export default Header;

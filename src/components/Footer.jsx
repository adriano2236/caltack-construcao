import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3>Caltack Construção</h3>
      <p className="footer-desc">Projeto fictício de demonstração para portfólio.</p>

      <p className="copy">© {new Date().getFullYear()} Caltack Construção</p>
    </footer>
  );
}

export default Footer;

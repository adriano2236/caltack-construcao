import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./interactions.css";

export default function WhatsAppDemo() {
  const dialog = useRef(null);

  return (
    <>
      <button
        type="button"
        className="whatsapp-demo"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <FaWhatsapp aria-hidden="true" />
        <span>WhatsApp demo</span>
      </button>
      <dialog className="interaction-dialog whatsapp-dialog" ref={dialog} aria-labelledby="whatsapp-demo-title" aria-describedby="whatsapp-demo-description" data-lenis-prevent>
        <h2 id="whatsapp-demo-title">WhatsApp demonstrativo</h2>
        <p id="whatsapp-demo-description">Este site é um projeto de portfólio. O atendimento comercial por WhatsApp está indisponível.</p>
        <button type="button" className="home-gallery-link" onClick={() => dialog.current.close()}>Fechar</button>
      </dialog>
    </>
  );
}

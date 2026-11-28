import "./whatsapp.css";

function Whatsapp() {
  return (
    <a
      href="https://wa.me/5554999999999"
      className="whatsapp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={`${import.meta.env.BASE_URL}icon-whatsapp.png`} alt="WhatsApp" />
    </a>
  );
}

export default Whatsapp;

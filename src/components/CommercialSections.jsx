import { useState } from "react";
import "./commercial.css";

const questions = [
  ["O que acontece antes do início de uma construção?", "O planejamento começa pela definição do uso do imóvel, pelo levantamento das condições do terreno e pela análise dos projetos e das exigências locais."],
  ["Como planejar uma reforma em um imóvel ocupado?", "Identifique os ambientes afetados, organize a execução em etapas e combine com os ocupantes as condições de acesso, circulação e proteção dos espaços."],
  ["O que deve entrar no planejamento da obra?", "Preveja a sequência dos serviços, os materiais, os prazos, a equipe e os cuidados de segurança. Revise o plano quando houver mudanças no escopo."],
  ["Quais informações ajudam a preparar um orçamento?", "Informe o tipo de serviço, a cidade, o tamanho aproximado da área e o que precisa ser feito. O formulário abaixo simula esse primeiro contato, sem gerar orçamento."],
];

export default function CommercialSections() {
  const [confirmed, setConfirmed] = useState(false);

  function validateField(field) {
    if (field.id === "quote-phone") {
      const digits = field.value.replace(/\D/g, "").length;
      field.setCustomValidity(
        field.value && (digits < 8 || digits > 15 || !/^\+?[\d\s().-]+$/.test(field.value))
          ? "Informe de 8 a 15 dígitos. Você pode incluir DDD e código do país."
          : "",
      );
    }

    if (["quote-name", "quote-city", "quote-description"].includes(field.id)) {
      field.setCustomValidity(field.value && !field.value.trim() ? "Preencha este campo." : "");
    }
  }

  function handleInput(event) {
    setConfirmed(false);
    validateField(event.target);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of form.elements) validateField(field);
    if (!form.reportValidity()) return;
    form.reset();
    setConfirmed(true);
  }

  return (
    <>
      <section className="home-container home-section commercial-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Perguntas frequentes</h2>
        <div className="commercial-faq__list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="commercial-quote" aria-labelledby="orcamento">
        <div className="home-container home-section commercial-quote__layout">
          <div>
            <h2 id="orcamento" tabIndex={-1}>Solicitar orçamento</h2>
            <p id="quote-privacy">Use dados de teste para simular o preenchimento. O site não envia nem armazena as informações digitadas.</p>
          </div>

          <form className="quote-form" autoComplete="off" aria-describedby="quote-privacy" onInput={handleInput} onSubmit={handleSubmit}>
            <p className="quote-form__wide">Todos os campos são obrigatórios.</p>
            <label htmlFor="quote-name">Nome
              <input id="quote-name" type="text" maxLength={100} required />
            </label>
            <label htmlFor="quote-phone">Telefone
              <input id="quote-phone" type="tel" maxLength={24} required />
            </label>
            <label htmlFor="quote-email">E-mail
              <input id="quote-email" type="email" maxLength={254} required />
            </label>
            <label htmlFor="quote-service">Tipo de serviço
              <select id="quote-service" defaultValue="" required>
                <option value="" disabled>Selecione um serviço</option>
                <option>Construção</option>
                <option>Reforma</option>
                <option>Acabamento</option>
                <option>Outro</option>
              </select>
            </label>
            <label className="quote-form__wide" htmlFor="quote-city">Cidade
              <input id="quote-city" type="text" maxLength={100} required />
            </label>
            <label className="quote-form__wide" htmlFor="quote-description">Descrição do projeto
              <textarea id="quote-description" rows={5} maxLength={2000} required />
            </label>
            <button className="home-gallery-link quote-form__wide" type="submit">Validar preenchimento</button>
            <div className="quote-form__wide" role="status">
              {confirmed && <p className="quote-form__confirmation">Preenchimento validado. A simulação foi concluída e os campos foram limpos.</p>}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

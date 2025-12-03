import './styles.css'

function CTA() {
  return (
    <section className="section cta" id="cta">
      <div>
        <p className="label">Próximo passo</p>
        <h2>Comece um piloto pago com ROI em semanas</h2>
        <p className="section__subtitle">
          Conte sua meta de receita e ativamos um piloto orientado a vendas,
          com jornadas prontas e otimizações semanais.
        </p>
      </div>
      <form className="cta__form">
        <div className="form-row">
          <label>
            Nome
            <input type="text" name="nome" placeholder="Seu nome" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="seu@email.com" required />
          </label>
          <label>
            Telefone
            <input type="tel" name="telefone" placeholder="(11) 99999-9999" required />
          </label>
        </div>
        <div className="cta__actions">
          <button className="btn btn-primary" type="submit">
            Agendar conversa
          </button>
          <button className="btn btn-ghost" type="button">
            Ver estudos de caso
          </button>
        </div>
      </form>
    </section>
  )
}

export default CTA

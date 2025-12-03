import './styles.css'

const faqs = [
  {
    q: 'Quanto tempo leva para colocar a Luvia no ar?',
    a: 'Em poucos dias configuramos jornadas prontas e integrações com WhatsApp/Instagram para iniciar o piloto.',
  },
  {
    q: 'Preciso de time técnico para usar?',
    a: 'Não. Cuidamos das integrações e deixamos painéis simples para o time de vendas operar.',
  },
  {
    q: 'Como a Luvia aumenta conversão?',
    a: 'Identificamos intenção, disparos reativos e follow-ups automáticos com provas sociais para acelerar decisão.',
  },
  {
    q: 'Funciona com meu CRM ou loja?',
    a: 'Sim. Integramos via API e webhooks para CRMs, e-commerces e ferramentas de atendimento.',
  },
  {
    q: 'Como medimos ROI?',
    a: 'Acompanhamos CAC, ticket, velocidade de resposta e conversão por jornada para otimizar semanalmente.',
  },
  {
    q: 'Há suporte dedicado?',
    a: 'Sim. Um especialista acompanha o piloto, otimiza mensagens e monitora os resultados.',
  },
]

function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="section__header">
        <p className="label">Perguntas Frequentes</p>
        <h2>Perguntas frequentes</h2>
        <p className="section__subtitle">
          Tire dúvidas rápidas sobre implantação, operação e resultados com a Luvia.
        </p>
      </div>
      <div className="faq-list">
        {faqs.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default FAQ

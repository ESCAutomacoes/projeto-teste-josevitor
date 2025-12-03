import './styles.css'

function MetaPartner() {
  const benefits = [
    {
      title: 'Infra oficial',
      copy: 'APIs, webhooks e templates homologados para velocidade e estabilidade.',
    },
    {
      title: 'Conversas que convertem',
      copy: 'Fluxos de WhatsApp, Messenger e Instagram com personalização em escala.',
    },
    {
      title: 'Métricas completas',
      copy: 'Atribuição ponta a ponta e monitoramento de CAC, LTV e ROAS.',
    },
    {
      title: 'Automações inteligentes em WhatsApp e Instagram',
      copy: 'Bots com contexto, disparos reativos e orquestração entre canais para manter cada lead ativo.',
    },
  ]

  return (
    <section className="section meta" id="meta">
      <div className="section__header meta__header">
        <div>
          <p className="label">Meta Partner</p>
          <h2>Somos parceiros oficiais Meta para levar IA às suas campanhas</h2>
          <p className="section__subtitle">
            Conectamos mídia e atendimento para reduzir CAC, aumentar ticket médio e acelerar ativação usando a suíte Meta.
          </p>
        </div>
        <div className="meta__badge">Meta Business Partner</div>
      </div>
      <div className="meta__flow">
        <div className="flow__line">
          <span className="flow__dot active" />
          <span className="flow__dot" />
          <span className="flow__dot" />
        </div>
        <div className="flow__steps">
          <div className="flow__card">
            <p className="label label-plain">1. Mídia</p>
            <p>Capta intenção em anúncios Meta e dispara jornadas com contexto.</p>
          </div>
          <div className="flow__card">
            <p className="label label-plain">2. Orquestração</p>
            <p>Lead entra em WhatsApp/Instagram com mensagens e provas sociais automatizadas.</p>
          </div>
          <div className="flow__card">
            <p className="label label-plain">3. Fechamento</p>
            <p>Roteamento para vendedor certo, alertas e follow-up até o pagamento.</p>
          </div>
        </div>
      </div>
      <div className="cards meta__cards">
        {benefits.map((benefit) => (
          <div className="card" key={benefit.title}>
            <h3>{benefit.title}</h3>
            <p>{benefit.copy}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MetaPartner

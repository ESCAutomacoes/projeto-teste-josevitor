import './styles.css'

function Impact() {
  const metrics = [
    {
      number: '3x',
      label: 'mais oportunidades qualificadas',
      detail: 'Segmentação inteligente, roteamento automático e provas sociais na jornada.',
    },
    {
      number: '-30%',
      label: 'custo por aquisição',
      detail: 'Automação contextual que corta mídia desperdiçada e ativa os leads certos.',
    },
    {
      number: '+22%',
      label: 'NPS em canais digitais',
      detail: 'Conversas que tiram objeções rápido, fluxos claros e resolutivos.',
    },
  ]

  return (
    <section className="section impact" id="impact">
      <div className="section__header">
        <p className="label">Impacto da Luvia</p>
        <h2>Resultados que sustentam crescimento</h2>
        <p className="section__subtitle">
          Métricas que importam: mais receita, menor atrito e decisões guiadas
          por dados em tempo real.
        </p>
      </div>
      <div className="metrics">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <span className="metric__number">{metric.number}</span>
            <span className="metric__label">{metric.label}</span>
            <p className="metric__detail">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Impact

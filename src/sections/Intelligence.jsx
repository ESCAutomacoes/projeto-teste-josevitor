import './styles.css'

function Intelligence() {
  const pillars = [
    {
      title: 'Dados em insights acionáveis',
      copy:
        'Raciocínio estruturado para priorizar leads, prever intenção de compra e recomendar o próximo passo.',
    },
    {
      title: 'Aprendizado contínuo',
      copy:
        'Modelos que evoluem com cada interação, mantendo sua operação sempre atualizada com o mercado.',
    },
    {
      title: 'Evolução guiada por resultados',
      copy:
        'Dashboards claros para você medir impacto e decidir rápido onde investir.',
    },
  ]

  return (
    <section className="section intelligence" id="intelligence">
      <div className="section__header">
        <p className="label">IA para soluções reais</p>
        <h2>Raciocínio, aprendizado e evolução que impulsionam vendas</h2>
        <p className="section__subtitle">
          A Luvia integra automação, voz de cliente e análise preditiva para
          destravar eficiência e criar experiências de alto valor.
        </p>
      </div>
      <div className="cards">
        {pillars.map((pillar) => (
          <div className="card" key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
            <button className="link">Conhecer detalhes</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Intelligence

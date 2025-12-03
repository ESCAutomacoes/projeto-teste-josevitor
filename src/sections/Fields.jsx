import './styles.css'

function Fields() {
  const fields = [
    {
      name: 'Redes Sociais',
      detail: 'Engajamento autêntico e automatizado.',
      icon: 'planet',
    },
    {
      name: 'E-commerce',
      detail: 'Conversão rápida de visitantes.',
      icon: 'cart',
    },
    { name: 'Atendimento', detail: 'Resolução ágil e inteligente.', icon: 'headset' },
    { name: 'Conteúdo', detail: 'Produção eficiente e de qualidade.', icon: 'pen' },
    { name: 'Infoprodutos', detail: 'Escala com interações precisas.', icon: 'bolt' },
    { name: 'Educação', detail: 'Aprendizado personalizado.', icon: 'book' },
    { name: 'Saúde', detail: 'Atendimento com empatia.', icon: 'heart' },
    { name: 'Logística', detail: 'Soluções em tempo real.', icon: 'route' },
    { name: 'Varejo', detail: 'Experiências que fidelizam.', icon: 'bag' },
  ]

  return (
    <section className="section fields" id="fields">
      <div className="section__header">
        <p className="label">Nossos campos de atuação</p>
        <h2>Adaptamos a Luvia para o seu mercado</h2>
        <p className="section__subtitle">
          A tecnologia se molda aos seus fluxos. Escolha o setor e ativamos
          jornadas específicas de aquisição, ativação e retenção.
        </p>
      </div>
      <div className="grid">
        {fields.map((field) => (
          <div className="tile" key={field.name}>
            <div className="tile__top">
              <span className="tile__icon" data-icon={field.icon} />
              <span className="tile__name">{field.name}</span>
            </div>
            <p className="tile__detail">{field.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Fields

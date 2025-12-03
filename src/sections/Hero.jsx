import './styles.css'
import luviaLogo from '../assets/logo-luvia-jpeg'

function Hero({ theme, onToggleTheme }) {
  return (
    <section className="section hero" id="hero">
      <header className="hero__header">
        <img src={luviaLogo} alt="Luvia" className="hero__logo" />
        <div className="hero__header-copy">
          <span className="label">IA em vendas</span>
          <p>Decisões rápidas, jornada fluida e conversão crescente.</p>
        </div>
        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Modo escuro' : 'Modo claro'}
        </button>
      </header>
      <div className="hero__badge">Luvia • IA que vende</div>
      <h1>
        Venda mais com{' '}
        <span className="text-gradient">inteligência que converte</span>
      </h1>
      <p className="section__subtitle">
        A Luvia captura intenção, reage em segundos e conduz cada lead até a
        compra com mensagens personalizadas em WhatsApp, Instagram e site.
      </p>
      <div className="hero__actions">
        <button className="btn btn-primary">Agendar demo imediata</button>
        <button className="btn btn-ghost">Ver jornadas prontas</button>
      </div>
      <div className="hero__highlight">
        <div>
          <p className="label">Automação com inteligência humana</p>
          <p className="hero__copy">
            Tecnologia que entende pessoas, não só processos. Cada interação é
            pensada para tirar objeções, acelerar decisão e fechar a venda.
          </p>
        </div>
        <div className="hero__stats">
          <div>
            <span className="stat__number">+38%</span>
            <span className="stat__label">em conversão média</span>
          </div>
          <div>
            <span className="stat__number">-42%</span>
            <span className="stat__label">no tempo de resposta</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

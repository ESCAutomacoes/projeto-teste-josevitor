import './App.css'

import { useEffect, useState } from 'react'
import Hero from './sections/Hero.jsx'
import MetaPartner from './sections/MetaPartner.jsx'
import Intelligence from './sections/Intelligence.jsx'
import Fields from './sections/Fields.jsx'
import Impact from './sections/Impact.jsx'
import CTA from './sections/CTA.jsx'
import FAQ from './sections/FAQ.jsx'

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    const sections = document.querySelectorAll('.section')
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="layout">
      <nav className="side-nav">
        <a href="#hero">Início</a>
        <a href="#meta">Meta Partner</a>
        <a href="#intelligence">IA</a>
        <a href="#fields">Campos de atuação</a>
        <a href="#impact">Impacto</a>
        <a href="#faq">Perguntas Frequentes</a>
        <a href="#cta">Contato</a>
      </nav>
      <div className="page">
        <Hero theme={theme} onToggleTheme={toggleTheme} />
        <MetaPartner />
        <Intelligence />
        <Fields />
        <Impact />
        <FAQ />
        <CTA />
      </div>
    </div>
  )
}

export default App

import { useState } from 'react'
import './App.css'

const profile = { name: 'Odenir Soares', location: 'Recife, PE · Brasil', email: 'odenirsoarestch@gmail.com', github: 'https://github.com/odenirs', linkedin: 'https://www.linkedin.com/in/odenir-soares-b147b4289/' }
const strengths = [
  ['Dados', 'SQL, Python, Power BI e Excel para transformar informações em decisões claras.'],
  ['Desenvolvimento', 'React, JavaScript e fundamentos de aplicações web para criar experiências úteis.'],
  ['Aprendizado contínuo', 'Formação em Sistemas de Informação e estudos constantes em dados e qualidade de software.'],
]
const skills = ['Python', 'SQL', 'Power BI', 'Excel', 'JavaScript', 'React', 'Git', 'Pandas']
const education = [
  { date: '2024 — 2027', title: 'Bacharelado em Sistemas de Informação', org: 'UNINASSAU', text: 'Em andamento · previsão de conclusão em 2027.2' },
  { date: '2025', title: 'SQL para Análise de Dados', org: 'Udemy', text: 'Do básico ao avançado' },
  { date: '2025', title: 'Power BI Completo', org: 'Udemy', text: 'Do básico ao avançado' },
]
function Arrow() { return <span aria-hidden="true">↗</span> }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <main>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Página inicial de Odenir Soares" onClick={closeMenu}><span className="brand-mark">OS</span><span>odenir.soares</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Abrir menu"><span /> <span /></button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
        <a href="#sobre" onClick={closeMenu}>Sobre</a><a href="#competencias" onClick={closeMenu}>Competências</a><a href="#trajetoria" onClick={closeMenu}>Trajetória</a><a className="nav-contact" href={`mailto:${profile.email}`}>Vamos conversar <Arrow /></a>
      </nav>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-copy"><p className="eyebrow"><span /> Disponível para oportunidades</p><h1>Dados que orientam.<br /><em>Produtos que resolvem.</em></h1><p className="intro">Sou <strong>{profile.name}</strong>, estudante de Sistemas de Informação com foco em análise de dados e desenvolvimento. Transformo problemas do dia a dia em soluções claras, úteis e bem executadas.</p><div className="hero-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Entrar em contato <Arrow /></a><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Ver LinkedIn <Arrow /></a></div></div>
      <aside className="profile-card" aria-label="Resumo profissional"><div className="profile-top"><span className="availability" /> PERFIL PROFISSIONAL</div><div className="monogram">OS</div><p className="profile-role">Dados & Desenvolvimento</p><dl><div><dt>Base</dt><dd>{profile.location}</dd></div><div><dt>Formação</dt><dd>Sistemas de Informação</dd></div><div><dt>Foco</dt><dd>Análise de dados & web</dd></div></dl></aside>
    </section>
    <section className="statement" id="sobre"><p className="section-label">01 / SOBRE MIM</p><div><h2>Curiosidade técnica<br />com propósito prático.</h2><p>Gosto de investigar dados, entender o que está por trás de um problema e comunicar uma solução de forma objetiva. Minha formação une raciocínio analítico e desenvolvimento de software — duas frentes que uso para construir entregas que façam sentido para pessoas e negócios.</p><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Acompanhar no GitHub <Arrow /></a></div></section>
    <section className="section" id="competencias"><p className="section-label">02 / O QUE EU FAÇO</p><div className="strengths">{strengths.map(([title, description], index) => <article key={title} className="strength"><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div><div className="skill-row" aria-label="Tecnologias e ferramentas">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>
    <section className="section work" id="projetos"><div className="section-heading"><p className="section-label">03 / PROJETOS</p><p>Cases em construção, com foco em análise, visualização e aplicações web.</p></div><div className="project-empty"><span className="project-icon">✦</span><div><h2>O próximo case começa com um bom problema.</h2><p>Estou organizando meus projetos para publicar estudos de dados e aplicações com contexto, processo e resultado. Enquanto isso, meu GitHub é o melhor lugar para acompanhar a evolução.</p></div><a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">Acessar GitHub <Arrow /></a></div></section>
    <section className="section timeline-section" id="trajetoria"><p className="section-label">04 / TRAJETÓRIA</p><div className="timeline"><article><div className="date">2021 — 2022</div><div><h3>Jovem Aprendiz</h3><p className="org">Compesa</p><p>Apoio em rotinas administrativas e controle de documentos.</p></div></article>{education.map(item => <article key={item.title}><div className="date">{item.date}</div><div><h3>{item.title}</h3><p className="org">{item.org}</p><p>{item.text}</p></div></article>)}</div></section>
    <section className="contact" id="contato"><p className="section-label">05 / CONTATO</p><h2>Vamos construir<br /><em>algo útil juntos.</em></h2><p>Estou aberto a oportunidades de estágio e projetos nas áreas de dados e desenvolvimento.</p><a className="button button-primary" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a></section>
    <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.location}</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></footer>
  </main>
}

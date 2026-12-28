import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUp, ArrowUpRight, ChartNoAxesCombined, Check, CodeXml,
  Copy, Database, Download, Mail, MapPin, Menu, X,
} from 'lucide-react'
import { GitHub, LinkedIn } from './Icons'
import DataLandscape from './DataLandscape'
import Projects from './Projects'
import { profile, timeline } from './portfolio'
import './App.css'

const navigation = [
  ['inicio', 'Início'],
  ['projetos', 'Projetos'],
  ['sobre', 'Sobre'],
  ['trajetoria', 'Trajetória'],
]

const skills = [
  { title: 'Análise de dados', icon: Database, tools: 'Python, SQL, Pandas, SQLite e Excel' },
  { title: 'Visualização de dados', icon: ChartNoAxesCombined, tools: 'Power BI, Power Query e Altair' },
  { title: 'Desenvolvimento web', icon: CodeXml, tools: 'React, JavaScript, Streamlit e Git' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const close = () => setOpen(false)

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')]
    function update() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(section => section.getBoundingClientRect().top <= window.innerHeight * 0.33)
      setActive(atBottom ? 'contato' : current?.id || 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="header" onKeyDown={event => { if (event.key === 'Escape') close() }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}>
      <div className="wrap header-inner">
        <a className="brand" href="#inicio" aria-label="Odenir Soares, início" onClick={close}>
          <img src="/os-icon.svg" width="42" height="42" alt="" />
          <span>odenir<span>.</span>soares</span>
        </a>
        <button className="menu-button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-controls="nav"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Navegação principal">
          {navigation.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={close}>{label}</a>
          ))}
        </nav>
        <a className="button nav-contact" href="#contato" onClick={close}>
          Vamos conversar <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  )
}

function ResumeLink() {
  return <a className="button secondary" href={profile.resume} download><Download size={18} /> Baixar currículo</a>
}

function SocialLinks() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub size={21} /></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
      <a href={'mailto:' + profile.email} aria-label="Enviar e-mail"><Mail size={22} /></a>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="availability"><span />Disponível para estágio</p>
          <h1 id="name">{profile.name}<span>.</span></h1>
          <p className="role">Análise de Dados <span>&amp;</span> Desenvolvimento</p>
          <p className="intro">Estudo Sistemas de Informação na UNINASSAU. Crio dashboards e aplicações para entender vendas, acompanhar pedidos e controlar estoques.</p>
          <div className="actions">
            <a className="button primary" href="#projetos">Ver projetos <ArrowDown size={18} /></a>
            <ResumeLink />
          </div>
          <div className="hero-info">
            <SocialLinks />
            <span className="location"><MapPin size={16} />{profile.location}</span>
          </div>
        </div>
        <DataLandscape />
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="about-title">
      <div className="wrap split">
        <div className="bio">
          <h2 id="about-title" className="title">Sobre mim<span>.</span></h2>
          <p>Gosto de começar uma análise com uma pergunta simples. Na TechStore, por exemplo, quis saber se os produtos que mais vendem também têm a maior margem.</p>
          <p>Em Sistemas de Informação, combino esse olhar para os números com a programação. Também busco formas de simplificar tarefas, como atualizar o estoque de uma padaria quando um pedido é entregue.</p>
          <a className="inline-link" href={profile.linkedin} rel="noreferrer" target="_blank"><LinkedIn /> Ver perfil no LinkedIn <ArrowUpRight size={17} /></a>
        </div>
        <div className="skills" id="competencias">
          {skills.map(({ title, icon: Icon, tools }) => (
            <div key={title}>
              <span className="skill-icon"><Icon /></span>
              <div><h3>{title}</h3><p>{tools}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section className="section" id="trajetoria" aria-labelledby="timeline-title">
      <div className="wrap split">
        <div>
          <h2 className="title" id="timeline-title">Trajetória<span>.</span></h2>
          <ResumeLink />
        </div>
        <ol className="timeline">
          {timeline.map(({ date, title, org, description }) => (
            <li key={title}>
              <div className="history-line"><span>{date}</span> {org}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 3500)
    return () => window.clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('E-mail copiado')
    } catch {
      setMessage('Selecione o endereço acima para copiar.')
    }
  }

  return (
    <section className="section contact" id="contato" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 className="title" id="contact-title">Vamos conversar<span>?</span></h2>
        <p>Busco um estágio em análise de dados, BI ou desenvolvimento.</p>
        <div className="contact-actions">
          <a className="button primary" href={'mailto:' + profile.email}><Mail size={19} />{profile.email}</a>
          <button className="icon-button" onClick={copy} aria-label="Copiar e-mail" title="Copiar e-mail">
            {message === 'E-mail copiado' ? <Check size={19} /> : <Copy size={19} />}
          </button>
        </div>
        <span role="status">{message}</span>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#projetos">Pular para projetos</a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Timeline />
        <Contact />
      </main>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <SocialLinks />
        <a href="#inicio">Voltar ao topo <ArrowUp size={16} /></a>
      </footer>
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import './App.css'
import salesDashboard from './assets/sales-analytics-dashboard.png'
import productsDashboard from './assets/produtos-regioes.png'
import clientsDashboard from './assets/vendas-clientes.png'
import profitDashboard from './assets/rentabilidade.png'
import bakeryPanel from './assets/padaria-painel.jpg'
import bakeryProducts from './assets/padaria-produtos.jpg'
import bakeryNewOrder from './assets/padaria-novo-pedido.jpg'
import bakeryOrders from './assets/padaria-pedidos.jpg'
import bakeryStock from './assets/padaria-estoque.jpg'
import championsOverview from './assets/champions-visao-geral.png'
import championsCentury from './assets/champions-seculo-21.png'
import championsScorers from './assets/champions-artilheiros.png'

const dashboardPages = [
  { src: salesDashboard, title: 'Visão executiva' },
  { src: productsDashboard, title: 'Produtos e regiões' },
  { src: clientsDashboard, title: 'Vendas e clientes' },
  { src: profitDashboard, title: 'Rentabilidade' },
]
const bakeryPages = [
  { src: bakeryPanel, title: 'Painel', description: 'Apresenta indicadores de pedidos, faturamento e estoque.' },
  { src: bakeryProducts, title: 'Produtos', description: 'Permite cadastrar produtos, preços e níveis de estoque.' },
  { src: bakeryNewOrder, title: 'Novo pedido', description: 'Registra pedidos após o cadastro de produtos.' },
  { src: bakeryOrders, title: 'Pedidos', description: 'Exibe os pedidos e permite acompanhar seus status.' },
  { src: bakeryStock, title: 'Estoque', description: 'Mostra o estoque e registra entradas e movimentações.' },
]
const championsPages = [
  { src: championsOverview, title: 'Visão geral' },
  { src: championsCentury, title: 'Século XXI' },
  { src: championsScorers, title: 'Artilheiros' },
]
const galleries = {
  sales: { title: 'Sales Analytics', imageAlt: 'Dashboard TechStore Brasil', pages: dashboardPages },
  bakery: { title: 'Padaria Café em Família', imageAlt: 'Sistema da padaria', pages: bakeryPages },
  champions: { title: 'Champions League', imageAlt: 'Dashboard Champions League', pages: championsPages },
}

const profile = { name: 'Odenir Soares', location: 'Olinda, PE · Brasil', email: 'odenirsoarestch@gmail.com', github: 'https://github.com/odenirs', linkedin: 'https://www.linkedin.com/in/odenir-soares-b147b4289/' }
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
  const [dashboardIndex, setDashboardIndex] = useState(0)
  const [galleryType, setGalleryType] = useState('sales')
  const [salesExpanded, setSalesExpanded] = useState(false)
  const [bakeryExpanded, setBakeryExpanded] = useState(false)
  const [championsExpanded, setChampionsExpanded] = useState(false)
  const dialogRef = useRef(null)
  const gallery = galleries[galleryType]
  const galleryPages = gallery.pages
  const showPage = (direction) => setDashboardIndex(current => (current + direction + galleryPages.length) % galleryPages.length)
  useEffect(() => {
    const dialog = dialogRef.current
    const handleKey = (event) => {
      if (!dialog.open) return
      if (event.key === 'ArrowRight') setDashboardIndex(current => (current + 1) % galleryPages.length)
      if (event.key === 'ArrowLeft') setDashboardIndex(current => (current - 1 + galleryPages.length) % galleryPages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [galleryPages.length])
  const closeMenu = () => setMenuOpen(false)
  return <main>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Página inicial de Odenir Soares" onClick={closeMenu}><span className="brand-mark">OS</span><span>odenir.soares</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Abrir menu"><span /> <span /></button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
        <a href="#sobre" onClick={closeMenu}>Sobre</a><a href="#competencias" onClick={closeMenu}>Competências</a><a href="#projetos" onClick={closeMenu}>Projetos</a><a href="#trajetoria" onClick={closeMenu}>Trajetória</a><a className="nav-contact" href={`mailto:${profile.email}`}>Vamos conversar <Arrow /></a>
      </nav>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-copy"><p className="eyebrow"><span /> Disponível para oportunidades</p><h1>Dados que orientam.<br /><em>Produtos que resolvem.</em></h1><p className="intro">Sou <strong>{profile.name}</strong>, estudante de Sistemas de Informação com foco em análise de dados e desenvolvimento. Transformo problemas do dia a dia em soluções claras, úteis e bem executadas.</p><div className="hero-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Entrar em contato <Arrow /></a><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Ver LinkedIn <Arrow /></a></div></div>
      <aside className="profile-card" aria-label="Resumo profissional"><div className="profile-top"><span className="availability" /> PERFIL PROFISSIONAL</div><div className="monogram">OS</div><p className="profile-role">Dados & Desenvolvimento</p><dl><div><dt>Base</dt><dd>{profile.location}</dd></div><div><dt>Formação</dt><dd>Sistemas de Informação</dd></div><div><dt>Foco</dt><dd>Análise de dados & web</dd></div></dl></aside>
    </section>
    <section className="statement" id="sobre"><p className="section-label">01 / SOBRE MIM</p><div><h2>Curiosidade técnica<br />com propósito prático.</h2><p>Gosto de investigar dados, entender o que está por trás de um problema e comunicar uma solução de forma objetiva. Minha formação une raciocínio analítico e desenvolvimento de software — duas frentes que uso para construir entregas que façam sentido para pessoas e negócios.</p><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Acompanhar no GitHub <Arrow /></a></div></section>
    <section className="section" id="competencias"><p className="section-label">02 / O QUE EU FAÇO</p><div className="strengths">{strengths.map(([title, description], index) => <article key={title} className="strength"><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div><div className="skill-row" aria-label="Tecnologias e ferramentas">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>
    <section className="section work" id="projetos">
      <div className="section-heading"><p className="section-label">03 / PROJETOS</p><p>Projetos que conectam análise de dados, visualização e desenvolvimento de soluções.</p></div>
      <div className="project-grid">
        <article className="project-card">
          <div className="project-card-top"><span>01 / ANÁLISE DE DADOS</span><span aria-hidden="true">↗</span></div>
          <h2>Sales Analytics</h2>
          <p>Análise de vendas de uma loja fictícia de tecnologia, da preparação dos dados a um dashboard de indicadores comerciais e rentabilidade.</p>
          <div id="sales-details" className="project-details" hidden={!salesExpanded}>
            <p>Com <strong>Python e Pandas</strong>, os dados foram gerados, tratados e analisados. <strong>SQL e SQLite</strong> apoiaram a organização e as consultas; no <strong>Power BI</strong>, um dashboard reúne vendas, produtos, clientes e margens.</p>
            <p>Projeto de portfólio com empresa e dados fictícios, cobrindo 2024 e 2025.</p>
          </div>
          <button type="button" className="project-more" aria-expanded={salesExpanded} aria-controls="sales-details" onClick={() => setSalesExpanded(!salesExpanded)}>{salesExpanded ? 'Ver menos −' : 'Ver mais +'}</button>
          <button type="button" className="dashboard-preview" onClick={() => { setGalleryType('sales'); setDashboardIndex(0); dialogRef.current.showModal() }} aria-label="Abrir galeria do dashboard"><img src={salesDashboard} alt="Visão executiva do dashboard TechStore Brasil com indicadores e gráficos de vendas" loading="lazy" /><span>Ver as 4 páginas do dashboard · dados fictícios ↗</span></button>
          <div className="project-tags"><span>Python</span><span>Pandas</span><span>SQL</span><span>SQLite</span><span>Power BI</span></div>
          <div className="project-links"><a href="https://github.com/odenirs/sales-analytics" target="_blank" rel="noreferrer">Ver repositório <Arrow /></a></div>
        </article>
        <article className="project-card">
          <div className="project-card-top"><span>02 / APLICAÇÃO WEB</span><span aria-hidden="true">↗</span></div>
          <h2>Padaria Café em Família</h2>
          <p>Sistema acadêmico de gestão para padaria, com controle de pedidos e estoque, cadastro de produtos e painel de indicadores.</p>
          <div id="bakery-details" className="project-details" hidden={!bakeryExpanded}>
            <p>Desenvolvido com <strong>Python e Streamlit</strong>, o sistema acompanha pedidos por status e registra movimentações de estoque. <strong>SQLite</strong> armazena os dados, enquanto <strong>Pandas e Altair</strong> apoiam os indicadores e gráficos.</p>
            <p>Projeto acadêmico de Sistemas de Informação, com alerta de estoque baixo e baixa automática ao entregar um pedido.</p>
          </div>
          <button type="button" className="project-more" aria-expanded={bakeryExpanded} aria-controls="bakery-details" onClick={() => setBakeryExpanded(!bakeryExpanded)}>{bakeryExpanded ? 'Ver menos −' : 'Ver mais +'}</button>
          <button type="button" className="dashboard-preview" onClick={() => { setGalleryType('bakery'); setDashboardIndex(0); dialogRef.current.showModal() }} aria-label="Abrir galeria do sistema da padaria"><img src={bakeryPanel} alt="Painel do sistema Padaria Café em Família" loading="lazy" /><span>Ver as 5 telas do sistema ↗</span></button>
          <div className="project-tags"><span>Python</span><span>Streamlit</span><span>SQLite</span><span>Pandas</span><span>Altair</span></div>
          <div className="project-links"><a href="https://github.com/odenirs/padaria" target="_blank" rel="noreferrer">Ver repositório <Arrow /></a><a href="https://padariacafefamilia.streamlit.app" target="_blank" rel="noreferrer">Acessar sistema <Arrow /></a></div>
        </article>
        <article className="project-card">
          <div className="project-card-top"><span>03 / ANÁLISE DE DADOS</span><span aria-hidden="true">↗</span></div>
          <h2>Champions League</h2>
          <p>Dashboard em Power BI sobre campeões e artilheiros da principal competição europeia de clubes, com um olhar especial para o século XXI.</p>
          <div id="champions-details" className="project-details" hidden={!championsExpanded}>
            <p>O <strong>Power BI</strong> apresenta campeões por temporada, títulos por clube e país e rankings de artilheiros, com preparação de dados no <strong>Power Query</strong>.</p>
            <p>As bases não são atualizadas automaticamente e algumas tabelas foram preenchidas manualmente. O ranking histórico reúne 20 jogadores e utiliza um critério diferente do recorte a partir de 1992.</p>
          </div>
          <button type="button" className="project-more" aria-expanded={championsExpanded} aria-controls="champions-details" onClick={() => setChampionsExpanded(!championsExpanded)}>{championsExpanded ? 'Ver menos −' : 'Ver mais +'}</button>
          <button type="button" className="dashboard-preview" onClick={() => { setGalleryType('champions'); setDashboardIndex(0); dialogRef.current.showModal() }} aria-label="Abrir galeria do dashboard da Champions League"><span className="champions-crop"><img src={championsOverview} alt="Visão geral do dashboard da Champions League" loading="lazy" /></span><span>Ver as 3 páginas do dashboard ↗</span></button>
          <div className="project-tags"><span>Power BI</span><span>Power Query</span><span>Visualização de dados</span></div>
          <div className="project-links"><a href="https://github.com/odenirs/champions-league-power-bi" target="_blank" rel="noreferrer">Ver repositório <Arrow /></a></div>
        </article>
      </div>
    </section>
    <dialog ref={dialogRef} className="dashboard-dialog" aria-labelledby="dashboard-title" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="gallery-header"><div><p id="dashboard-title">{gallery.title} · {galleryPages[dashboardIndex].title}</p><span>{galleryType === 'sales' ? 'Dados fictícios · ' : ''}{dashboardIndex + 1} / {galleryPages.length}</span></div><button type="button" className="gallery-close" onClick={() => dialogRef.current.close()} aria-label="Fechar galeria">×</button></div>
      <div className="gallery-content"><button type="button" className="gallery-arrow" onClick={() => showPage(-1)} aria-label="Página anterior">‹</button>{galleryType === 'champions' ? <div className="champions-crop gallery-champions"><img src={galleryPages[dashboardIndex].src} alt={`${gallery.imageAlt}: ${galleryPages[dashboardIndex].title}`} /></div> : <img src={galleryPages[dashboardIndex].src} alt={`${gallery.imageAlt}: ${galleryPages[dashboardIndex].title}`} />}<button type="button" className="gallery-arrow" onClick={() => showPage(1)} aria-label="Próxima página">›</button></div>
      {galleryPages[dashboardIndex].description && <p className="gallery-description">{galleryPages[dashboardIndex].description}</p>}
      <p className="gallery-hint">Use as setas para navegar · Esc para fechar</p>
    </dialog>
    <section className="section timeline-section" id="trajetoria"><p className="section-label">04 / TRAJETÓRIA</p><div className="timeline"><article><div className="date">2021 — 2022</div><div><h3>Jovem Aprendiz</h3><p className="org">Compesa</p><p>Apoio em rotinas administrativas e controle de documentos.</p></div></article>{education.map(item => <article key={item.title}><div className="date">{item.date}</div><div><h3>{item.title}</h3><p className="org">{item.org}</p><p>{item.text}</p></div></article>)}</div></section>
    <section className="contact" id="contato"><p className="section-label">05 / CONTATO</p><h2>Vamos construir<br /><em>algo útil juntos.</em></h2><p>Estou aberto a oportunidades de estágio e projetos nas áreas de dados e desenvolvimento.</p><a className="button button-primary" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a></section>
    <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.location}</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></footer>
  </main>
}

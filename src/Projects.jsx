import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react'
import { GitHub } from './Icons'
import { profile, projects } from './portfolio'
import './Projects.css'

// Sum of Faturamento and Lucro_Bruto by Categoria, vendas_tratadas.csv (2024–25).
const sales = [
  ['Notebooks', 3921447.97, 670457.14],
  ['Computadores', 1932759.33, 315930.92],
  ['Monitores', 959751.45, 181858.42],
  ['Componentes', 545936.15, 97638.87],
  ['Periféricos', 520660.76, 163326.46],
  ['Acessórios', 235979.64, 101996.53],
]

function SalesComparison() {
  const [margin, setMargin] = useState(false)
  const data = sales.map(([name, revenue, profit]) => ({
    name,
    value: margin ? profit / revenue : revenue,
  })).sort((a, b) => b.value - a.value)
  const format = new Intl.NumberFormat('pt-BR', margin
    ? { style: 'percent', minimumFractionDigits: 1 }
    : { style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 2 })

  return (
    <div className="sales-comparison">
      <div className="switch" role="group" aria-label="Indicador por categoria">
        <button aria-pressed={!margin} onClick={() => setMargin(false)}>Faturamento</button>
        <button aria-pressed={margin} onClick={() => setMargin(true)}>Margem bruta</button>
      </div>
      <ol aria-live="polite" aria-label="Categorias em ordem decrescente">
        {data.map(({ name, value }) => (
          <li key={name}>
            <span>{name}</span>
            <span className="bar" style={{ width: value / data[0].value * 100 + '%' }} />
            <span>{format.format(value)}</span>
          </li>
        ))}
      </ol>
      <small>Dados fictícios de 2024 e 2025</small>
    </div>
  )
}

function Gallery({ project, onClose }) {
  const ref = useRef(null)
  const touch = useRef(null)
  const [index, setIndex] = useState(project.cover ?? 0)
  const page = project.pages[index]
  const count = project.pages.length
  const move = direction => setIndex(current => (current + direction + count) % count)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  function handleKey(event) {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  function swipe(event) {
    const start = touch.current
    touch.current = null
    if (!start || event.touches.length) return
    const dx = start.clientX - event.changedTouches[0].clientX
    const dy = start.clientY - event.changedTouches[0].clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(Math.sign(dx))
  }

  return (
    <dialog className="gallery" ref={ref} aria-labelledby="gallery-title"
      onKeyDown={handleKey} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="gallery-inner">
        <div className="gallery-header">
          <h2 id="gallery-title">{project.name}</h2>
          <button className="icon-button" onClick={onClose} aria-label="Fechar galeria"><X /></button>
        </div>
        <div className="gallery-viewer">
          <button className="icon-button previous" onClick={() => move(-1)} aria-label="Página anterior"><ChevronLeft /></button>
          <figure aria-live="polite" aria-atomic="true">
            <img key={page.src} src={page.src} alt={project.name + ' — ' + page.title}
              onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
              onTouchEnd={swipe} />
            <figcaption>
              <strong>{page.title}</strong>
              <span>{page.description}</span>
            </figcaption>
          </figure>
          <button className="icon-button next" onClick={() => move(1)} aria-label="Próxima página"><ChevronRight /></button>
          <div className="pagination">
            {project.pages.map((item, i) => (
              <button key={item.src} onClick={() => setIndex(i)} aria-label={item.title} aria-current={i === index ? 'page' : undefined} />
            ))}
            <span aria-live="polite">{index + 1} / {count}</span>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function ProjectCard({ project, open }) {
  const [expanded, setExpanded] = useState(false)
  const { id, name, tags, summary, details, finding, pages, cover = 0 } = project

  return (
    <article className={project.featured ? 'project-card featured' : 'project-card'}>
      <button className={'preview ' + id} onClick={open} aria-label={'Abrir galeria de ' + name + ', ' + pages.length + ' imagens'}>
        <span className="preview-frame">
          <img src={pages[cover].src} alt="" loading="lazy" />
        </span>
        <span className="image-count"><Images size={15} />{pages.length}</span>
        <span className="expand-icon"><Expand size={18} /></span>
      </button>
      <div className="project-content">
        {project.status && <span className="project-status">{project.status}</span>}
        <div className="project-tags">
          {tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <h3>{name}</h3>
        <p>{summary}</p>
        <div id={id + '-details'} className="project-details" hidden={!expanded}>
          <p>{details}</p>
          {id === 'sales' && <SalesComparison />}
          <p>{finding}</p>
          {tags.length > 3 && <p className="tool-list"><strong>Ferramentas</strong> {tags.join(' · ')}</p>}
        </div>
        <button className="more" aria-expanded={expanded} aria-controls={id + '-details'} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Ver menos' : 'Ver mais'}<ChevronDown size={16} />
        </button>
        <div className="project-links">
          <a href={profile.github + '/' + project.repo} target="_blank" rel="noreferrer" aria-label={'Código de ' + name + ' no GitHub'}>
            <GitHub size={17} /> Código
          </a>
          {project.demo && <a className="project-demo" href={project.demo} target="_blank" rel="noreferrer">
            {project.demoLabel ?? 'Abrir sistema'} <ArrowUpRight size={17} />
          </a>}
          <button onClick={open} aria-label={'Ver telas de ' + name}><Images size={16} /> Galeria</button>
        </div>
      </div>
    </article>
  )
}

const filters = ['Todos', ...new Set(projects.map(item => item.category))]

export default function Projects() {
  const [selected, setSelected] = useState(filters[0])
  const [gallery, setGallery] = useState(null)
  const visible = projects.filter(project => selected === filters[0] || selected === project.category)

  useEffect(() => {
    if (window.location.hash === '#projetos') {
      document.getElementById('projetos')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <section id="projetos" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="projects-header">
          <h2 className="title" id="work-title">Projetos em destaque<span>.</span></h2>
          <div className="switch" role="group" aria-label="Filtrar projetos">
            {filters.map(filter => (
              <button key={filter} onClick={() => setSelected(filter)} aria-pressed={filter === selected}>
                {filter}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{visible.length === 1 ? '1 projeto' : visible.length + ' projetos'}</p>
        <div className="project-grid">
          {visible.map(project => (
            <ProjectCard key={project.id} project={project} open={() => setGallery(project)} />
          ))}
        </div>
        {gallery && <Gallery project={gallery} onClose={() => setGallery(null)} />}
      </div>
    </section>
  )
}

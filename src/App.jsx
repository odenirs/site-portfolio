import React, { useEffect, useRef, useState } from "react";

/* ============================================================
   DADOS DO PERFIL — troque tudo aqui pelo seu conteúdo real.
   Isso é a única parte que você precisa editar pra maioria
   das mudanças de conteúdo.
   ============================================================ */
const PROFILE = {
  name: "Odenir De Vasconcelos",
  role: "Análise de Dados & Desenvolvimento",
  pitch:
    "Transformo dados brutos em decisões e construo as ferramentas que fazem isso acontecer.",
  location: "Olinda, PE",
  email: "odenirsoarestch@gmail.com",
  github: "https://github.com/odenirs",
  linkedin: "https://www.linkedin.com/in/odenir-soares-b147b4289/",
  resumeUrl: "#",
  bio: "Trabalho na interseção entre análise de dados e desenvolvimento: gosto de extrair sinal de bases confusas e também de construir o produto que entrega esse sinal para quem precisa decidir. Tenho experiência com pipelines de dados, dashboards e aplicações web ponta a ponta.",
  stats: [
    { label: "projetos", value: 12 },
    { label: "datasets analisados", value: 40 },
    { label: "anos de prática", value: 3 },
  ],
  chart: [4, 7, 5, 9, 8, 13, 11, 16, 14, 19, 17, 22],
  skills: {
    Linguagens: ["Python", "SQL", "JavaScript", "R"],
    Dados: ["Pandas", "NumPy", "Power BI", "Tableau"],
    Dev: ["React", "Node.js", "FastAPI", "Git"],
    Infra: ["PostgreSQL", "Docker", "AWS", "Airflow"],
  },
  projects: [
    {
      title: "Nome do Projeto 1",
      summary:
        "Descreva o problema que esse projeto resolveu e o resultado obtido em uma frase objetiva.",
      stack: ["Python", "Pandas", "Power BI"],
      metric: { label: "impacto", value: "↓ 18% custo" },
      repo: "#",
      demo: "#",
    },
    {
      title: "Nome do Projeto 2",
      summary:
        "Descreva o problema que esse projeto resolveu e o resultado obtido em uma frase objetiva.",
      stack: ["SQL", "React", "Node.js"],
      metric: { label: "escala", value: "50k registros/dia" },
      repo: "#",
      demo: "#",
    },
    {
      title: "Nome do Projeto 3",
      summary:
        "Descreva o problema que esse projeto resolveu e o resultado obtido em uma frase objetiva.",
      stack: ["Python", "FastAPI", "PostgreSQL"],
      metric: { label: "performance", value: "3x mais rápido" },
      repo: "#",
      demo: "#",
    },
  ],
  experience: [
    {
      period: "2022 — atual",
      role: "Cargo Atual",
      org: "Sem cargo",
      desc: "buscando oportunidade",
    },
    {
      period: "2021 — 2022",
      role: "Cargo Anterior",
      org: "Jovem aprendiz,compesa",
      desc: "Apoio em rotinas administrativas e controle de documentos",
    },
    {
      period: "2024 — 2027",
      role: "Formação",
      org: "Sistemas de informação,Uninassau",
      desc: "Bacharelado",
    },
  ],
};

/* ============================================================ */

function useCountUp(target, duration = 1400, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Sparkline({ data, animate }) {
  const w = 320;
  const h = 120;
  const pad = 8;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const stepX = (w - pad * 2) / (data.length - 1);
  const points = data.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    return [x, y];
  });
  const path = points
    .map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`))
    .join(" ");
  const area = `${path} L ${points[points.length - 1][0]} ${h} L ${points[0][0]} ${h} Z`;
  const pathRef = useRef(null);
  const [len, setLen] = useState(0);
  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="pf-spark">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sparkFill)" stroke="none" />
      <path
        ref={pathRef}
        d={path}
        fill="none"
        stroke="var(--accent-cyan)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: len,
          strokeDashoffset: animate ? 0 : len,
          transition: "stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)",
        }}
      />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r="2.5"
          fill="var(--bg)"
          stroke="var(--accent-cyan)"
          strokeWidth="1.5"
          opacity={animate ? 1 : 0}
          style={{ transition: `opacity .3s ease ${0.3 + i * 0.06}s` }}
        />
      ))}
    </svg>
  );
}

function Stat({ label, value, start }) {
  const n = useCountUp(value, 1200, start);
  return (
    <div className="pf-stat">
      <div className="pf-stat-value">{n}</div>
      <div className="pf-stat-label">// {label}</div>
    </div>
  );
}

function SectionEyebrow({ children }) {
  return <div className="pf-eyebrow">{children}</div>;
}

export default function Portfolio() {
  const [heroRef, heroIn] = useInView();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="pf-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .pf-root {
          --bg: #0a0f16;
          --bg-panel: #121a24;
          --bg-panel-2: #0e1520;
          --text: #e7ecf2;
          --text-muted: #7c8aa0;
          --accent-cyan: #8b5cf6;
          --accent-amber: #e7a94c;
          --border: #223047;
          background-color: var(--bg);
          color: var(--text);
          font-family: 'Inter', system-ui, sans-serif;
          min-height: 100vh;
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
          position: relative;
        }
        .pf-root * { box-sizing: border-box; }
        .pf-root a { color: inherit; text-decoration: none; }
        .pf-root ::selection { background: var(--accent-cyan); color: #06110f; }

        .pf-shell { max-width: 1080px; margin: 0 auto; padding: 0 28px; }

        .pf-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12.5px;
          color: var(--accent-cyan);
          letter-spacing: 0.02em;
          margin-bottom: 14px;
        }

        /* NAV */
        .pf-nav {
          position: sticky; top: 0; z-index: 30;
          backdrop-filter: blur(10px);
          background: rgba(10,15,22,0.82);
          border-bottom: 1px solid var(--border);
        }
        .pf-nav-inner {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 28px; max-width: 1080px; margin: 0 auto;
        }
        .pf-logo {
          font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 16px;
          display: flex; align-items: center; gap: 8px;
        }
        .pf-logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent-cyan); box-shadow: 0 0 10px var(--accent-cyan); }
        .pf-nav-links {
          display: flex; gap: 28px;
          font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--text-muted);
        }
        .pf-nav-links a { transition: color .2s; }
        .pf-nav-links a:hover { color: var(--accent-cyan); }
        .pf-nav-cta {
          font-family: 'JetBrains Mono', monospace; font-size: 13px;
          border: 1px solid var(--border); padding: 7px 14px; border-radius: 6px;
          transition: border-color .2s, color .2s;
        }
        .pf-nav-cta:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }
        .pf-nav-mobile-btn { display: none; background: none; border: none; color: var(--text); font-size: 20px; cursor: pointer; }

        @media (max-width: 720px) {
          .pf-nav-links { display: none; }
          .pf-nav-cta { display: none; }
          .pf-nav-mobile-btn { display: block; }
        }

        /* HERO */
        .pf-hero {
          position: relative;
          padding: 100px 0 90px;
          display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 56px; align-items: center;
        }
        .pf-hero::before {
          content: "";
          position: absolute;
          top: -140px; right: -180px;
          width: 520px; height: 520px;
          background: radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%);
          opacity: 0.16;
          filter: blur(70px);
          pointer-events: none;
          z-index: 0;
        }
        .pf-hero > * { position: relative; z-index: 1; }
        @media (max-width: 860px) {
          .pf-hero { grid-template-columns: 1fr; padding: 64px 0 56px; gap: 40px; }
        }
        .pf-hero h1 {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: clamp(34px, 5.4vw, 56px);
          line-height: 1.05;
          margin: 0 0 18px;
          letter-spacing: -0.01em;
        }
        .pf-hero-role { color: var(--accent-cyan); }
        .pf-hero p.pf-pitch {
          font-size: 17px; color: var(--text-muted); max-width: 46ch; margin: 0 0 30px;
        }
        .pf-hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .pf-btn {
          font-family: 'JetBrains Mono', monospace; font-size: 13.5px;
          padding: 12px 20px; border-radius: 7px; border: 1px solid transparent;
          display: inline-flex; align-items: center; gap: 8px; transition: all .2s;
        }
        .pf-btn-primary { background: var(--accent-cyan); color: #06110f; font-weight: 500; }
        .pf-btn-primary:hover { background: #6ee4d2; transform: translateY(-1px); }
        .pf-btn-ghost { border-color: var(--border); color: var(--text); }
        .pf-btn-ghost:hover { border-color: var(--accent-cyan); color: var(--accent-cyan); }

        /* HERO PANEL (signature element) */
        .pf-panel {
          background: linear-gradient(180deg, var(--bg-panel), var(--bg-panel-2));
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 22px 22px 18px;
          box-shadow: 0 20px 60px -25px rgba(0,0,0,0.6);
        }
        .pf-panel-head {
          display: flex; align-items: center; justify-content: space-between;
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text-muted);
          margin-bottom: 14px;
        }
        .pf-panel-dots { display: flex; gap: 6px; }
        .pf-panel-dots span { width: 8px; height: 8px; border-radius: 50%; background: var(--border); }
        .pf-spark { width: 100%; height: auto; display: block; }
        .pf-stats-row { display: flex; gap: 22px; margin-top: 16px; padding-top: 16px; border-top: 1px dashed var(--border); }
        .pf-stat-value { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 24px; color: var(--text); }
        .pf-stat-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); margin-top: 2px; }

        /* SECTIONS */
        .pf-section { padding: 76px 0; border-top: 1px solid var(--border); }
        .pf-section h2 {
          font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 28px; margin: 0 0 20px;
        }

        /* ABOUT */
        .pf-about-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 48px; }
        @media (max-width: 780px) { .pf-about-grid { grid-template-columns: 1fr; } }
        .pf-bio { color: var(--text-muted); font-size: 15.5px; max-width: 60ch; }
        .pf-skill-group { margin-bottom: 18px; }
        .pf-skill-group-label {
          font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--accent-amber);
          text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;
        }
        .pf-pill-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .pf-pill {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px;
          border: 1px solid var(--border); border-radius: 6px; padding: 5px 10px; color: var(--text);
        }

        /* PROJECTS */
        .pf-projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        @media (max-width: 900px) { .pf-projects-grid { grid-template-columns: 1fr; } }
        .pf-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px;
          display: flex; flex-direction: column; gap: 12px;
          transition: border-color .2s, transform .2s;
        }
        .pf-card:hover { border-color: var(--accent-cyan); transform: translateY(-3px); }
        .pf-card-meta {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted);
        }
        .pf-card h3 { font-family: 'Space Grotesk', sans-serif; font-size: 18px; margin: 0; }
        .pf-card p { font-size: 14px; color: var(--text-muted); margin: 0; flex: 1; }
        .pf-card-stack { display: flex; flex-wrap: wrap; gap: 6px; }
        .pf-tag {
          font-family: 'JetBrains Mono', monospace; font-size: 10.5px;
          background: var(--bg-panel-2); border: 1px solid var(--border);
          padding: 3px 8px; border-radius: 5px; color: var(--text-muted);
        }
        .pf-card-metric {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--accent-amber);
        }
        .pf-card-links { display: flex; gap: 14px; font-family: 'JetBrains Mono', monospace; font-size: 12.5px; }
        .pf-card-links a { color: var(--accent-cyan); }
        .pf-card-links a:hover { text-decoration: underline; }

        /* EXPERIENCE */
        .pf-timeline { display: flex; flex-direction: column; }
        .pf-tl-item {
          display: grid; grid-template-columns: 140px 1fr; gap: 24px;
          padding: 20px 0; border-top: 1px solid var(--border);
        }
        .pf-tl-item:first-child { border-top: none; }
        @media (max-width: 600px) { .pf-tl-item { grid-template-columns: 1fr; gap: 6px; } }
        .pf-tl-period { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--accent-cyan); }
        .pf-tl-role { font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 16px; }
        .pf-tl-org { color: var(--text-muted); font-size: 13.5px; margin: 2px 0 6px; }
        .pf-tl-desc { color: var(--text-muted); font-size: 14px; }

        /* CONTACT / FOOTER */
        .pf-contact { text-align: left; }
        .pf-contact h2 { font-size: 32px; }
        .pf-contact-sub { color: var(--text-muted); max-width: 50ch; margin-bottom: 26px; }
        .pf-contact-links { display: flex; gap: 14px; flex-wrap: wrap; }
        .pf-footer {
          padding: 28px 0 50px; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; font-size: 12px;
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
        }

        @media (prefers-reduced-motion: reduce) {
          .pf-spark path { transition: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav className="pf-nav">
        <div className="pf-nav-inner">
          <div className="pf-logo">
            <span className="pf-logo-dot" />
            {PROFILE.name.split(" ")[0].toLowerCase()}
          </div>
          <div className="pf-nav-links">
            <a href="#sobre">// sobre</a>
            <a href="#projetos">// projetos</a>
            <a href="#experiencia">// experiência</a>
            <a href="#contato">// contato</a>
          </div>
          <a className="pf-nav-cta" href={`mailto:${PROFILE.email}`}>
            contato →
          </a>
        </div>
      </nav>

      <div className="pf-shell">
        {/* HERO */}
        <section className="pf-hero" ref={heroRef}>
          <div>
            <SectionEyebrow>// {PROFILE.role.toLowerCase()}</SectionEyebrow>
            <h1>
              {PROFILE.name}
              <br />
              <span className="pf-hero-role">{PROFILE.role}</span>
            </h1>
            <p className="pf-pitch">{PROFILE.pitch}</p>
            <div className="pf-hero-actions">
              <a className="pf-btn pf-btn-primary" href={`mailto:${PROFILE.email}`}>
                Falar comigo
              </a>
              <a className="pf-btn pf-btn-ghost" href={PROFILE.resumeUrl}>
                Ver currículo
              </a>
              <a className="pf-btn pf-btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="pf-panel">
            <div className="pf-panel-head">
              <span>metrics.stream</span>
              <span className="pf-panel-dots">
                <span /><span /><span />
              </span>
            </div>
            <Sparkline data={PROFILE.chart} animate={heroIn} />
            <div className="pf-stats-row">
              {PROFILE.stats.map((s) => (
                <Stat key={s.label} label={s.label} value={s.value} start={heroIn} />
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="pf-section" id="sobre">
          <SectionEyebrow>// sobre</SectionEyebrow>
          <h2>Quem faz esse trabalho</h2>
          <div className="pf-about-grid">
            <p className="pf-bio">{PROFILE.bio}</p>
            <div>
              {Object.entries(PROFILE.skills).map(([group, items]) => (
                <div className="pf-skill-group" key={group}>
                  <div className="pf-skill-group-label">{group}</div>
                  <div className="pf-pill-row">
                    {items.map((item) => (
                      <span className="pf-pill" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section className="pf-section" id="projetos">
          <SectionEyebrow>// projetos</SectionEyebrow>
          <h2>Projetos selecionados</h2>
          <div className="pf-projects-grid">
            {PROFILE.projects.map((p) => (
              <div className="pf-card" key={p.title}>
                <div className="pf-card-meta">project_record</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <div className="pf-card-stack">
                  {p.stack.map((s) => (
                    <span className="pf-tag" key={s}>{s}</span>
                  ))}
                </div>
                <div className="pf-card-metric">{p.metric.label}: {p.metric.value}</div>
                <div className="pf-card-links">
                  <a href={p.repo} target="_blank" rel="noreferrer">repositório ↗</a>
                  <a href={p.demo} target="_blank" rel="noreferrer">demo ↗</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIÊNCIA */}
        <section className="pf-section" id="experiencia">
          <SectionEyebrow>// experiência</SectionEyebrow>
          <h2>Trajetória</h2>
          <div className="pf-timeline">
            {PROFILE.experience.map((e) => (
              <div className="pf-tl-item" key={e.role + e.period}>
                <div className="pf-tl-period">{e.period}</div>
                <div>
                  <div className="pf-tl-role">{e.role}</div>
                  <div className="pf-tl-org">{e.org}</div>
                  <div className="pf-tl-desc">{e.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section className="pf-section pf-contact" id="contato">
          <SectionEyebrow>// contato</SectionEyebrow>
          <h2>Vamos conversar</h2>
          <p className="pf-contact-sub">
            Aberto a oportunidades de estágio em análise de dados e desenvolvimento. Me manda uma mensagem.
          </p>
          <div className="pf-contact-links">
            <a className="pf-btn pf-btn-primary" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <a className="pf-btn pf-btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="pf-btn pf-btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </section>

        <footer className="pf-footer">
          <span>{PROFILE.name} — {PROFILE.location}</span>
          <span>build: {new Date().getFullYear()}</span>
        </footer>
      </div>
    </div>
  );
}
import gitTimeTree from './assets/gittime-arvore.jpg'
import gitTimeCommit from './assets/gittime-commit.jpg'
import gitTimeGitHub from './assets/gittime-github.jpg'
import salesOverview from './assets/sales-analytics-dashboard.png'
import salesProducts from './assets/produtos-regioes.png'
import salesClients from './assets/vendas-clientes.png'
import salesProfit from './assets/rentabilidade.png'
import bakeryPanel from './assets/padaria-painel.jpg'
import bakeryProducts from './assets/padaria-produtos.jpg'
import bakeryNewOrder from './assets/padaria-novo-pedido.jpg'
import bakeryOrders from './assets/padaria-pedidos.jpg'
import bakeryStock from './assets/padaria-estoque.jpg'
import championsOverview from './assets/champions-visao-geral.png'
import championsCentury from './assets/champions-seculo-21.png'
import championsScorers from './assets/champions-artilheiros.png'

export const profile = {
  name: 'Odenir Soares',
  location: 'Olinda, PE',
  email: 'odenirsoarestech@gmail.com',
  github: 'https://github.com/odenirs',
  linkedin: 'https://www.linkedin.com/in/odenir-soares-b147b4289/',
  resume: '/CurriculoOdenirSoaresdezembro.pdf',
}

export const projects = [
  {
    id: 'gittime',
    name: 'GitTime — Árvore do Tempo',
    featured: true,
    status: 'MVP em desenvolvimento',
    category: 'Desenvolvimento',
    repo: 'GitTime',
    demo: 'https://gittime-odenirs.vercel.app/',
    demoLabel: 'Abrir GitTime',
    summary: 'Criei uma árvore interativa que mostra como um projeto evolui no GitHub. Cada ponto é um commit. Selecione um deles para ver quais arquivos mudaram.',
    details: 'O GitTime consulta a API do GitHub e reproduz até 16 commits recentes de um repositório público. Dá para pausar a animação, ajustar a velocidade e acompanhar um merge.',
    finding: 'Usei SVG para ligar cada commit aos seus antecessores e Canvas para desenhar a copa e as raízes da árvore.',
    tags: ['React', 'TypeScript', 'GitHub API', 'Canvas', 'SVG', 'Vite'],
    pages: [
      { src: gitTimeTree, title: 'Do primeiro commit à versão 1.0', description: 'A demonstração usa 12 commits fictícios. O ramo azul mostra uma funcionalidade que depois entra na linha principal.' },
      { src: gitTimeCommit, title: 'Detalhes de um commit', description: 'O oitavo commit da demonstração adiciona 86 linhas e remove 12 em três arquivos.' },
      { src: gitTimeGitHub, title: 'O GitTime visto pelo próprio GitTime', description: 'A árvore mostra os quatro primeiros commits do projeto, carregados diretamente do GitHub.' },
    ],
  },
  {
    id: 'sales',
    name: 'Sales Analytics',
    category: 'Dados e BI',
    repo: 'sales-analytics',
    summary: 'Analisei 4.990 vendas fictícias para descobrir quais produtos geram mais receita e quais têm maior margem.',
    details: 'Tratei duplicatas e valores ausentes com Pandas, consultei a base em SQL e criei quatro páginas no Power BI.',
    finding: 'Notebooks lideram em receita e acessórios em margem. Uma hipótese para testar é oferecer os dois juntos.',
    tags: ['Power BI', 'Python', 'SQL', 'Pandas', 'SQLite'],
    pages: [
      { src: salesOverview, title: 'Visão executiva', description: 'Faturamento, lucro bruto, margem e ticket médio da TechStore Brasil. Dados fictícios de 2024 e 2025.' },
      { src: salesProducts, title: 'Produtos e regiões', description: 'Comparação de receita por produto e estado e de unidades vendidas por produto.' },
      { src: salesClients, title: 'Vendas e clientes', description: 'Desempenho comercial dos vendedores e perfil das compras dos clientes.' },
      { src: salesProfit, title: 'Rentabilidade', description: 'Lucro e margem por categoria, crescimento anual e indicadores de qualidade dos dados.' },
    ],
  },
  {
    id: 'bakery',
    name: 'Padaria Café em Família',
    category: 'Desenvolvimento',
    repo: 'padaria',
    demo: 'https://padariacafefamilia.streamlit.app',
    summary: 'Criei um sistema para acompanhar pedidos da produção à entrega e atualizar o estoque automaticamente.',
    details: 'Neste projeto acadêmico, organizei produtos, clientes, pedidos e movimentações em SQLite. O painel mostra as vendas e sinaliza itens com estoque baixo.',
    finding: 'Uma entrega gera uma única saída de estoque. O sistema bloqueia uma segunda baixa e só soma pedidos entregues ao faturamento.',
    tags: ['Python', 'Streamlit', 'SQLite', 'Pandas', 'Altair'],
    cover: 1,
    pages: [
      { src: bakeryPanel, title: 'Painel', description: 'Pedidos do dia, faturamento e alertas de estoque com gráficos em Altair.' },
      { src: bakeryProducts, title: 'Produtos', description: 'Cadastro de produtos com preço, quantidade inicial e estoque mínimo.' },
      { src: bakeryNewOrder, title: 'Novo pedido', description: 'Seleção do cliente e dos produtos com cálculo do valor total do pedido.' },
      { src: bakeryOrders, title: 'Pedidos', description: 'Acompanhamento dos pedidos recebidos, em produção, prontos e entregues.' },
      { src: bakeryStock, title: 'Estoque', description: 'Saldo de cada produto e histórico de entradas e saídas.' },
    ],
  },
  {
    id: 'champions',
    name: 'Champions League',
    category: 'Dados e BI',
    repo: 'champions-league-power-bi',
    summary: 'Comparei títulos por clube e país em 26 temporadas e explorei os rankings de artilheiros da Champions League.',
    details: 'Preparei os dados no Power Query e separei o histórico da competição do recorte de 2000/01 a 2025/26. A Espanha venceu 11 dessas 26 edições.',
    finding: 'As bases têm atualização manual. O ranking histórico de 20 jogadores inclui as eliminatórias. O recorte a partir de 1992 exclui essa fase.',
    tags: ['Power BI', 'Power Query', 'Visualização de dados'],
    pages: [
      { src: championsOverview, title: 'Visão geral', description: 'Títulos históricos por clube, campeões por temporada e maiores artilheiros desde 1992.' },
      { src: championsCentury, title: 'Século XXI', description: 'Comparação de clubes e países campeões nas 26 edições entre 2000/01 e 2025/26.' },
      { src: championsScorers, title: 'Artilheiros', description: 'Destaques por temporada e ranking histórico de 20 jogadores, incluindo gols nas eliminatórias.' },
    ],
  },
]

export const timeline = [
  {
    date: '2024 – 2027',
    title: 'Bacharelado em Sistemas de Informação',
    org: 'UNINASSAU',
    description: 'Em andamento, com conclusão prevista para o segundo semestre de 2027.',
  },
  { date: '2025', title: 'SQL para Análise de Dados', org: 'Udemy', description: 'Do básico ao avançado.' },
  { date: '2025', title: 'Power BI Completo', org: 'Udemy', description: 'Do básico ao avançado.' },
  {
    date: '2021 – 2022',
    title: 'Jovem Aprendiz',
    org: 'Compesa',
    description: 'Apoiei a equipe nas rotinas administrativas e no controle de documentos.',
  },
]

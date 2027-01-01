"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Database, Layers3, ContactRound as Linkedin, Mail, MapPin, Menu, X, Braces, BriefcaseBusiness, GraduationCap, Sparkles, Check, Copy, PawPrint, Gamepad2, FlaskConical, Languages, Download, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { english } from "./translations";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

type Project = {
  id: string;
  number: string;
  type: string;
  status: string;
  title: string;
  short: string;
  tags: string[];
  icon: typeof Sparkles;
  tone: string;
  visual?: string;
  label?: string;
  context: string;
  delivered: string[];
  planned?: string;
  limit: string;
  url?: string;
};

const projects: Project[] = [
  { id: "pecas", number: "01", type: "Experiência profissional", status: "Freelancer · 2023–2025", title: "Plataforma de peças automotivas", short: "Trabalhei em consultas e filtros encadeados por marca, geração, modelo, versão e fabricante. Também implementei grades de dados com ordenação e paginação.", tags: ["C#", ".NET", "Blazor", "Entity Framework Core", "SQL Server", "MudBlazor"], icon: Database, tone: "blue", visual: "Dados.\nInterfaces.\nAplicações.", label: "APLICAÇÃO WEB",
    context: "A plataforma reúne informações de peças, fabricantes e veículos. De 2023 a 2025, atuei remotamente como desenvolvedor Full-Stack Júnior freelancer, construindo telas completas e mantendo funcionalidades existentes com Blazor, EF Core e SQL Server.",
    delivered: ["Criei páginas de cadastro, consulta, edição e exclusão (CRUD), com formulários, modais e componentes reutilizáveis.", "Implementei grades de dados com filtros, ordenação e paginação.", "Implementei consultas e filtros dependentes: marca, geração, modelo, versão e fabricante delimitam as opções e os resultados disponíveis.", "Implementei controles de status, dashboards e gráficos, e fiz correções de layout e da aplicação."],
    limit: "Capturas sem identificação da plataforma. O código e o acesso público à aplicação não estão disponíveis neste portfólio." },
  { id: "zifra", number: "02", type: "Projeto pessoal", status: "Playtest público · 2026", title: "Zifra — Jogo de palavras", short: "Jogo de palavras para navegador, em português e inglês, desenvolvido em C#/.NET e Blazor. O jogador decifra sequências de letras e números, com diferentes modos, objetivos bônus e pontuação.", tags: ["C#", ".NET", "Blazor", "HTML", "CSS"], icon: Gamepad2, tone: "mint", url: "https://ariddna.itch.io/zifra",
    context: "O desafio foi transformar uma ideia inspirada em placas alfanuméricas em um jogo de palavras jogável no navegador. Desenvolvi o protótipo de regras em C# e evoluí para uma interface Blazor, com feedback dos jogadores e publicação de uma versão de testes no itch.io. Usei ferramentas de IA como apoio ao desenvolvimento e à criação de recursos.",
    delivered: ["Lógica de validação de palavras, letras obrigatórias em sequência, peças opcionais e cálculo de pontuação.", "Modos Clássico, Treino, Cifra do Dia e Versus local, ajustados a diferentes níveis de dificuldade.", "Interface responsiva, tutorial, feedback visual e sonoro, localização em português e inglês e progresso salvo localmente.", "Iteração a partir de testes com jogadores: simplificação das regras, revisão da dificuldade e melhoria das instruções."],
    limit: "Versão web em testes públicos, disponível sem cadastro. O lançamento Android ainda é planejado; o código-fonte não está publicado neste portfólio." },
  { id: "jobmatch", number: "03", type: "Projeto pessoal", status: "Protótipo de Analista de Vagas · Experimento com IA", title: "JobMatch Agent", short: "Protótipo de analista de vagas que reúne currículo, preferências de trabalho e compatibilidade com vagas.", tags: ["IA"], icon: Sparkles, tone: "violet",
    context: "Usei o JobMatch Agent para testar como a inteligência artificial pode ajudar a criar um aplicativo. O foco foi explorar o fluxo de quem procura emprego, da leitura do currículo à comparação com vagas.",
    delivered: ["Base inicial documentada: leitura de currículo em PDF, preferências de trabalho e busca simulada.", "Interfaces de criação e análise de currículo, busca e ranking de vagas, com pontuações exibidas pelo protótipo."],
    limit: "Protótipo experimental com busca simulada e pontuações ainda não validadas. O foco foi explorar o fluxo e a interface com apoio de IA." },
  { id: "investimentos", number: "04", type: "Projeto pessoal", status: "Estudo técnico", title: "Agente Analista de Investimentos", short: "Usei este estudo para experimentar busca web e integração com IA no Blazor. Depois, levei essa base para o protótipo de Analista de Vagas, o JobMatch Agent.", tags: ["C#", ".NET", "Blazor", "IA"], icon: Sparkles, tone: "mint", visual: "Explorar.\nIntegrar.\nAprender.", label: "BUSCA WEB + IA",
    context: "Comecei este estudo em Blazor Web App e .NET 10 para experimentar serviços de busca web e análise com IA. Trabalhei com HttpClient, a API da DeepSeek e RenderMode. O foco depois mudou para o protótipo de Analista de Vagas, o JobMatch Agent, aproveitando essa base técnica.",
    delivered: ["Estrutura de serviços para busca web e análise.", "Uso de HttpClient e integração com a API (interface de programação de aplicações) da DeepSeek.", "Configuração de interatividade da aplicação com RenderMode."],
    limit: "O projeto ficou como estudo técnico; não tenho resultados financeiros ou desempenho de análise para apresentar. Ainda não há demonstração ou repositório público neste portfólio." },

];
const skills = [
  { title: "Aplicações", icon: Braces, items: ["C#", ".NET"], text: "Uso C# e .NET para implementar funcionalidades web, serviços e regras da aplicação." },
  { title: "Interfaces", icon: Layers3, items: ["Blazor", "MudBlazor", "HTML", "CSS", "Bootstrap"], text: "Com Blazor, trabalhei em páginas, componentes reutilizáveis, formulários e modais." },
  { title: "Dados", icon: Database, items: ["Entity Framework Core", "SQL Server", "SQL"], text: "Trabalhei com consultas, filtros encadeados, ordenação e paginação usando EF Core e SQL Server." }
];
const filters = ["Todos", "Experiência profissional", "Projetos pessoais", "C#", "Blazor", "SQL Server", "Entity Framework Core", "IA"];

const partsScreens = [
  { src: "/projects/parts/atividades.png", title: "Gestão de atividades", caption: "Lista de tarefas com filtros por período, situação e botões de ação.", contribution: "Trabalhei em grades como esta, com filtros, ordenação e paginação.", width: 1314, height: 597 },
  { src: "/projects/parts/cadastro.png", title: "Cadastro de fabricante", caption: "Formulário com fabricante, status, descrição e peças vinculadas.", contribution: "Meu trabalho incluiu formulários de cadastro e componentes reutilizáveis no Blazor.", width: 1091, height: 473 },
  { src: "/projects/parts/historico.png", title: "Histórico de preços", caption: "Gráfico de evolução dos preços de um veículo.", width: 1092, height: 544 },
  { src: "/projects/parts/detalhes.png", title: "Visualização de peças", caption: "Modal com miniaturas e uma vista detalhada.", width: 868, height: 582 }
];

const jobmatchScreens = [
  {
    "src": "/projects/jobmatch/curriculo-pdf.png",
    "title": "Envio de currículo",
    "caption": "Área de envio de currículo em PDF.",
    "width": 477,
    "height": 148
  },
  {
    "src": "/projects/jobmatch/criar-curriculo.png",
    "title": "Criação de currículo",
    "caption": "Seleção de idioma e área profissional na tela de criação de currículo.",
    "width": 560,
    "height": 113
  },
  {
    "src": "/projects/jobmatch/preferencias.png",
    "title": "Preferências de trabalho",
    "caption": "Campos de cargo, senioridade, modalidade, cidade e faixa salarial.",
    "width": 1216,
    "height": 417
  },
  {
    "src": "/projects/jobmatch/analise-curriculo.png",
    "title": "Análise de currículo",
    "caption": "Interface de avaliação de currículo e sugestões de resumo profissional.",
    "width": 973,
    "height": 304
  },
  {
    "src": "/projects/jobmatch/busca-vagas.png",
    "title": "Busca de vagas",
    "caption": "Tela de busca, inserção manual e links de pesquisa em portais externos.",
    "width": 973,
    "height": 454
  },
  {
    "src": "/projects/jobmatch/ranking.png",
    "title": "Ranking de compatibilidade",
    "caption": "Interface de ranking com filtros e detalhamento das pontuações.",
    "width": 973,
    "height": 295
  }
];

type Screenshot = { src: string; title: string; caption: string; contribution?: string; width: number; height: number };
type GalleryData = { label: string; heading: string; note: string; shots: Screenshot[]; previewShots?: Screenshot[] };
const galleries: Record<string, GalleryData> = {
  pecas: { label: "Telas da plataforma de peças", heading: "Algumas telas em que trabalhei", note: "Desenvolvi algumas telas por completo e fiz melhorias em outras. As capturas estão sem identificação da plataforma.", shots: partsScreens, previewShots: partsScreens.slice(0, 2) },
  zifra: { label: "Telas do Zifra", heading: "O jogo em telas", note: "Capturas reais da versão de testes para navegador, em português.", shots: [{ src: "/projects/zifra/menu.jpg", title: "Menu e modos de jogo", caption: "Menu ilustrado com Treino, Clássico, Cifra do Dia e Versus.", width: 1363, height: 936 }, { src: "/projects/zifra/classico.jpg", title: "Rodada do modo Clássico", caption: "Letras obrigatórias, peças de bônus, objetivo opcional e entrada da palavra.", width: 1363, height: 936 }] },
  jobmatch: { label: "Telas do JobMatch Agent", heading: "O experimento em telas", note: "Telas do fluxo de currículo e busca de vagas.", shots: jobmatchScreens, previewShots: jobmatchScreens.slice(3, 5) }
};

function ProjectGallery({ tr, projectId, full = false }: { tr: (text: string) => string; projectId: string; full?: boolean }) {
  const gallery = galleries[projectId];
  if (!gallery) return null;
  const shots = full ? gallery.shots : (gallery.previewShots ?? gallery.shots);
  return <section className={`parts-gallery ${full ? "parts-gallery-full" : ""}`} aria-label={tr(gallery.label)}>
    <h4>{tr(gallery.heading)}</h4>
    <p className="parts-gallery-note">{tr(gallery.note)}</p>
    <div className="parts-shots">{shots.map(shot => <figure className="parts-shot" key={shot.src}>
      <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`${tr("Ampliar captura")}: ${tr(shot.title)} (${tr("abre em nova aba")})`}>
        <img src={shot.src} alt={tr(shot.caption)} width={shot.width} height={shot.height} loading="eager" decoding="async" />
        <span className="parts-shot-open">{tr("Ampliar captura")} <span aria-hidden="true">+</span></span>
      </a>
      <figcaption><strong>{tr(shot.title)}</strong><p>{tr(!full && shot.contribution ? shot.contribution : shot.caption)}</p></figcaption>
    </figure>)}</div>
    {!full && projectId === "jobmatch" && <p className="parts-gallery-more">{tr("As seis capturas estão disponíveis nos detalhes do projeto.")}</p>}
  </section>;
}

export default function Portfolio({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const cvUrl = locale === "en" ? "/cv/Mauricio-Soares-CV-EN.pdf" : "/cv/Mauricio-Soares-CV-PT.pdf";
  const tr = (text: string) => locale === "en" ? (english[text] ?? text) : text;
  useEffect(() => { document.documentElement.lang = locale === "en" ? "en" : "pt-BR"; }, [locale]);
  const [filter, setFilter] = useState("Todos");
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const lastProject = useRef<Project | null>(null);
  const pushedProjectHash = useRef<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const visible = projects.filter(p => filter === "Todos" || (filter === "Experiência profissional" && p.type === filter) || (filter === "Projetos pessoais" && p.type === "Projeto pessoal") || p.tags.includes(filter));
  const studies = visible.filter(p => p.id === "investimentos");
  const mainProjects = visible.filter(p => p.id !== "investimentos");
  const projectHash = (p: Project) => `#projeto-${p.id}`;

  useEffect(() => {
    function syncProject() {
      const hash = window.location.hash;
      const match = projects.find(p => `#projeto-${p.id}` === hash) ?? null;
      if (pushedProjectHash.current !== hash) pushedProjectHash.current = null;
      if (match) {
        lastProject.current = match;
        setFilter("Todos");
      }
      setSelected(match);
    }
    syncProject();
    window.addEventListener("hashchange", syncProject);
    return () => window.removeEventListener("hashchange", syncProject);
  }, []);

  function openProject(project: Project) {
    lastProject.current = project;
    const hash = projectHash(project);
    if (window.location.hash !== hash) {
      window.history.pushState(window.history.state, "", hash);
      pushedProjectHash.current = hash;
    }
    setSelected(project);
  }

  function closeProject() {
    if (!selected) return;
    const hash = projectHash(selected);
    if (window.location.hash === hash && pushedProjectHash.current === hash) {
      pushedProjectHash.current = null;
      window.history.back();
    } else if (window.location.hash === hash) {
      window.history.replaceState(window.history.state, "", selected.id === "investimentos" ? "#estudos" : "#projetos");
    }
    setSelected(null);
  }

  function restoreProjectFocus(event: Event) {
    const project = lastProject.current;
    const trigger = project && document.getElementById(`detalhes-${project.id}`);
    if (trigger) {
      event.preventDefault();
      trigger.focus();
    }
  }

  async function copyEmail() { try { await navigator.clipboard.writeText("mau.soares93@gmail.com"); setCopied(true); setCopyError(false); window.setTimeout(() => setCopied(false), 2400); } catch { setCopyError(true); } }
  function exploreSkill(skill: string) { setFilter(filters.includes(skill) ? skill : "Todos"); document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" }); }
  return <div lang={locale === "en" ? "en" : "pt-BR"}>
    <a className="skip-link" href="#conteudo">{tr("Ir para o conteúdo")}</a>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#inicio" aria-label={tr("Maurício Soares, início")}><span className="brand-mark">m<span>.</span>s</span><span>Maurício Soares<span className="brand-sub">{tr("Desenvolvedor de software")}</span></span></a>
      <nav id="mobile-nav" aria-label={tr("Navegação principal")} className={menu ? "main-nav is-open" : "main-nav"}>{[["Projetos", "projetos"], ["Sobre mim", "sobre"], ["Competências", "competencias"], ["Trajetória", "trajetoria"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{tr(label)}</a>)}<a className="nav-contact" href="#contato" onClick={() => setMenu(false)}>{tr("Contato")}</a></nav>
      <div className="header-actions"><DropdownMenu><DropdownMenuTrigger asChild><button className="language-toggle" aria-label={tr("Escolher idioma")} title={tr("Escolher idioma")}><Languages size={21} /><span>{locale === "en" ? "EN" : "PT"}</span></button></DropdownMenuTrigger><DropdownMenuContent align="end" className="language-menu"><DropdownMenuItem asChild><a href="/" lang="pt-BR" aria-current={locale === "pt" ? "page" : undefined}>Português {locale === "pt" && <Check size={16} />}</a></DropdownMenuItem><DropdownMenuItem asChild><a href="/en/" lang="en" aria-current={locale === "en" ? "page" : undefined}>English {locale === "en" && <Check size={16} />}</a></DropdownMenuItem></DropdownMenuContent></DropdownMenu><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={tr(menu ? "Fechar navegação" : "Abrir navegação")}>{menu ? <X /> : <Menu />}</button></div>
    </div></header>
    <main id="conteudo">
      <section className="hero container" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="mini-line" /> {" "}{tr("DESENVOLVEDOR JÚNIOR C# / .NET")}</div>
          <p className="hello">{tr("Olá, sou")}</p>
          <h1 id="hero-title">Maurício<br /><span className="surname">Soares<span className="name-period">.</span></span></h1>
          <p className="role">{tr("Desenvolvedor C#/.NET com experiência profissional em Blazor, Entity Framework Core e SQL Server.")}</p>
          <p className="intro">{tr("De 2023 a 2025, desenvolvi e mantive funcionalidades de uma plataforma de peças automotivas. Hoje, aplico essa experiência em projetos próprios, como o Zifra, disponível para testes públicos.")}</p>

          <div className="hero-actions"><a className="action primary" href="#projetos" onClick={() => setFilter("Todos")}><Code2 size={19} /> {" "}{tr("Ver projeto profissional")}</a><a className="action secondary" href="https://www.linkedin.com/in/mauricio-soares93" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a><a className="action secondary" href={cvUrl} download><Download size={18} /> {tr("Baixar currículo")}</a><a className="action secondary" href="https://github.com/MauSoares" target="_blank" rel="noopener noreferrer"><GitBranch size={18} /> GitHub</a></div>
          <p className="location"><MapPin size={16} /> {" "}{tr("De Petrolina, Pernambuco · Aberto ao trabalho remoto")}</p>
          <p className="english-availability"><Languages size={16} />{tr("Inglês intermediário a avançado · Disponível para trabalhos internacionais")}</p>
        </div>

      </section>
      <section className="section container" id="projetos" aria-labelledby="projects-title"><div className="section-top"><div><div className="eyebrow">{tr("01 / TRABALHO & PROJETOS")}</div><h2 id="projects-title">{tr("Trabalho e projetos")}</h2></div><p>{tr("Experiência profissional em aplicações web e projetos pessoais.")}</p></div><div className="filter-bar"><div className="filter-list" role="group" aria-label={tr("Filtrar projetos")}>{filters.map(f => <Button key={f} variant="ghost" className={`filter-chip ${filter === f ? "active" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{tr(f === "IA" ? "Inteligência artificial" : f)}</Button>)}</div><span className="result-count" role="status" aria-live="polite">{visible.length} {tr(visible.length === 1 ? "item" : "itens")}</span></div>
        <div className="projects-grid">{mainProjects.map(p => <article className={`project-card project-${p.id}`} key={p.id} id={`projeto-${p.id}`}>
          <div className="project-index" aria-hidden="true"><span>{p.number}</span><p.icon size={24} strokeWidth={1.5} /></div>
          <div className="project-body"><div className="project-heading"><div className="project-meta"><span>{tr(p.type)}</span><span className="status-tag">{tr(p.id === "pecas" ? "2023–2025" : p.id === "zifra" ? "Playtest público" : p.id === "jobmatch" ? "Experimento com IA" : "Estudo")}</span></div><h3>{tr(p.title)}</h3></div><div className="project-summary"><p>{tr(p.short)}</p><div className="tag-list">{p.tags.map(t => <span key={t}>{tr(t === "IA" ? "Inteligência artificial" : t)}</span>)}</div></div><div className="project-actions">{p.url && <a className="action primary project-play" href={p.url} target="_blank" rel="noopener noreferrer"><Gamepad2 size={18}/>{tr("Jogar Zifra")}</a>}<Button variant="ghost" className="detail-button" id={`detalhes-${p.id}`} onClick={() => openProject(p)} aria-label={`${tr("Ver detalhes")}: ${tr(p.title)}`}>{tr("Explorar projeto")}{" "} <span aria-hidden="true">+</span></Button></div><ProjectGallery projectId={p.id} tr={tr} /></div>
        </article>)}</div>
        {studies.length > 0 && <section className="studies" id="estudos" aria-labelledby="studies-title">
          <h3 id="studies-title">{tr("Estudos técnicos")}</h3>
          {studies.map(p => <article className="study" key={p.id} id={`projeto-${p.id}`}>
            <div><h4>{tr(p.title)}</h4><p>{tr(p.short)}</p></div>
            <Button variant="ghost" className="detail-button" id={`detalhes-${p.id}`} onClick={() => openProject(p)} aria-label={`${tr("Ver detalhes")}: ${tr(p.title)}`}>{tr("Ver estudo")}</Button>
          </article>)}
        </section>}
      </section>
      <section className="about-section" id="sobre" aria-labelledby="about-title"><div className="container about-layout">
        <div className="about-heading"><div className="eyebrow">{tr("02 / ALÉM DO CÓDIGO")}</div><h2 id="about-title">{tr("Do cuidado com animais ao desenvolvimento")}</h2><div className="interests"><span><Gamepad2 size={18} /> {" "}{tr("Jogos")}</span><span><FlaskConical size={18} /> {" "}{tr("Ciência")}</span><span><Braces size={18} /> {" "}{tr("Tecnologia")}</span></div></div>
        <div className="about-copy"><p>{tr("Minha formação em Zootecnia e a experiência atendendo clientes na Cãopanhia me ensinaram a organizar demandas, trabalhar com autonomia e entender problemas reais.")}</p><p>{tr("Gosto especialmente da parte em que é preciso entender o problema antes de escrever a solução.")}</p><p>{tr("Hoje, concilio a graduação em Análise e Desenvolvimento de Sistemas com projetos de software. Jogos e ciência também fazem parte dos meus interesses.")}</p></div>
      </div></section>
      <section className="skills-section" id="competencias" aria-labelledby="skills-title"><div className="container section"><div className="section-top"><div><div className="eyebrow">{tr("03 / FERRAMENTAS")}</div><h2 id="skills-title">{tr("Com o que eu trabalho")}</h2></div><p>{tr("Experiência profissional com aplicações, interfaces e dados; projetos próprios complementam essa base.")}</p></div><h3 className="skill-group-title">{tr("Experiência profissional")}</h3><div className="skills-grid">{skills.map((s, i) => <article key={tr(s.title)} className="skill-card"><div className="skill-header"><s.icon size={24} /><span>0{i + 1}</span></div><h3>{tr(s.title)}</h3><p>{tr(s.text)}</p><div className="skill-tags">{s.items.map(item => filters.includes(item) ? <button key={item} onClick={() => exploreSkill(item)} title={`${tr("Ver projetos com")} ${item}`}>{item}<span aria-hidden="true">+</span></button> : <span key={item}>{item}</span>)}</div></article>)}</div><div className="skills-note"><Code2 size={19} /><p>{tr("Na prática: CRUD, consultas relacionais, filtros encadeados, componentes, dashboards e depuração.")}</p></div><div className="personal-skill-block"><h3 className="skill-group-title">{tr("Projetos pessoais e estudos")}</h3><p>{tr("No Zifra, trabalho com lógica de jogo, validação, localização, feedback e armazenamento local. Em estudos técnicos, explorei APIs HTTP, HttpClient e integração com IA. Tenho familiaridade com Git e contato acadêmico com MySQL.")}</p><div className="skill-tags"><span>Blazor</span><span>C#</span><span>Git</span><span>HTTP / REST</span><span>HttpClient</span><span>SQL / MySQL</span><span>{tr("Localização")}</span></div></div></div></section>
      <section className="section container" id="trajetoria" aria-labelledby="journey-title"><div className="section-top"><div><div className="eyebrow">{tr("04 / TRAJETÓRIA")}</div><h2 id="journey-title">{tr("Experiência e formação")}</h2></div><p>{tr("Já trabalhei com desenvolvimento e agora estudo para dar o próximo passo na área.")}</p></div><div className="journey-grid"><div className="experience-list"><div className="column-label"><BriefcaseBusiness size={18} /> {" "}{tr("EXPERIÊNCIA")}</div><article className="experience"><div className="experience-date">2023 — 2025<span>{tr("Remoto")}</span></div><div><h3>{tr("Desenvolvedor Full-Stack Júnior")}</h3><p className="experience-sub">{tr("Freelancer · Plataforma de peças automotivas")}</p><p>{tr("Desenvolvimento e manutenção de aplicações web com C#, .NET, Blazor, Entity Framework Core e SQL Server. Implementação de funcionalidades, consultas e interfaces responsivas a partir de requisitos de negócio.")}</p></div></article><article className="experience"><div className="experience-date">{tr("2014 — atual")}<span>Petrolina, PE</span></div><div><h3>{tr("Prestador independente de serviços")}</h3><p className="experience-sub">{tr("Cãopanhia · Cuidados com animais")}</p><p>{tr("Atendo clientes, organizo agendamentos e presto serviços de cuidado com animais como profissional autônomo.")}</p></div></article></div><aside className="education"><div className="column-label"><GraduationCap size={20} /> {" "}{tr("FORMAÇÃO")}</div><article><span className="education-status">{tr("EM CURSO")}</span><h3>{tr("Análise e Desenvolvimento de Sistemas")}</h3><p>{tr("Estácio · Tecnólogo · Ensino a distância")}</p></article><article><span className="education-status">{tr("CONCLUÍDO")}</span><h3>{tr("Bacharelado em Zootecnia")}</h3><p>{tr("Universidade Federal do Vale do São Francisco (UNIVASF) · Concluído")}</p></article><div className="training"><h4>{tr("Capacitação técnica")}</h4><p>{tr("Programação de Software · ADM&TEC")}<br />{tr("C# e Entity Framework Core · Udemy")}<br />{tr("Estudos de banco de dados e SQL (Structured Query Language)")}</p></div></aside></div>
        <aside className="path-panel" aria-labelledby="path-title">
          <div className="path-top"><span>{tr("Como cheguei aqui")}</span><span className="path-signature">MS /</span></div>
          <h2 id="path-title">{tr("Zootecnia,")}{" "}{tr("Cãopanhia e")}{" "} <em>{tr("código.")}</em></h2>
          <ol className="path-list">
            <li><span className="path-year">2014</span><div><PawPrint size={19} /><h3>Cãopanhia</h3><p>{tr("Atendimento a clientes e gestão de serviços.")}</p></div></li>
            <li><span className="path-year">2023</span><div><Code2 size={19} /><h3>{tr("Desenvolvimento freelancer")}</h3><p>{tr("Início da experiência profissional em software.")}</p></div></li>
            <li><span className="path-year">2026</span><div><GraduationCap size={19} /><h3>{tr("Formação em tecnologia")}</h3><p>{tr("ADS na Estácio e desenvolvimento do Zifra.")}</p></div></li>
          </ol>

        </aside>
      </section>
      <section className="contact-wrap container" id="contato" aria-labelledby="contact-title"><div className="contact-panel"><div><div className="eyebrow">{tr("05 / CONTATO")}</div><h2 id="contact-title">{tr("Vamos conversar")}<span>.</span></h2><p>{tr("Busco oportunidades remotas como desenvolvedor júnior C#/.NET.")}</p><p>{tr("Tenho inglês intermediário a avançado e disponibilidade para equipes internacionais. Também considero estágios em desenvolvimento e suporte técnico.")}</p></div><div className="contact-links"><a href="mailto:mau.soares93@gmail.com"><Mail size={21} /><span><small>{tr("E-MAIL")}</small>mau.soares93@gmail.com</span></a><a href="https://www.linkedin.com/in/mauricio-soares93" target="_blank" rel="noopener noreferrer"><Linkedin size={21} /><span><small>LINKEDIN</small>mauricio-soares93</span></a><a href="https://github.com/MauSoares" target="_blank" rel="noopener noreferrer"><GitBranch size={21}/><span><small>GITHUB</small>MauSoares</span></a><a href={cvUrl} download><Download size={21}/><span><small>PDF</small>{tr("Baixar currículo")}</span></a><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={16} />}{tr(copied ? "E-mail copiado" : "Copiar e-mail")}</button><span className="copy-message" role="status" aria-live="polite">{tr(copyError ? "Não foi possível copiar. Use o endereço de e-mail acima." : copied ? "Endereço copiado para a área de transferência." : "")}</span></div></div></section>
    </main><footer className="container footer"><span className="footer-name">Maurício dos Santos Soares<span>.</span></span><span>Petrolina, PE · C# / .NET / Blazor</span><a href="#inicio">{tr("Voltar ao início")}</a></footer>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) closeProject(); }}><DialogContent className="project-dialog" onCloseAutoFocus={restoreProjectFocus} showCloseButton={false}>{selected && <><DialogClose className="dialog-close" aria-label={tr("Fechar detalhes")}><X size={22} /></DialogClose><div className="project-dialog-body"><div className="eyebrow">{tr(selected.type)} / {selected.number}</div><DialogTitle className="dialog-title">{tr(selected.title)}</DialogTitle><DialogDescription className="dialog-description">{tr(selected.context)}</DialogDescription><div className="dialog-status">{tr(selected.status)}</div><h3>{tr(selected.id === "jobmatch" ? "O que explorei" : "O que fiz no projeto")}</h3><ul className="delivered-list">{selected.delivered.map(item => <li key={item}><Check size={17} /><span>{tr(item)}</span></li>)}</ul>{selected.planned && <div className="planned-note"><h4>{tr("Próximas etapas")}</h4><p>{tr(selected.planned)}</p></div>}<div className="tag-list">{selected.tags.map(t => <span key={t}>{tr(t === "IA" ? "Inteligência artificial" : t)}</span>)}</div>{selected.url && <a className="action primary dialog-play" href={selected.url} target="_blank" rel="noopener noreferrer"><Gamepad2 size={18}/>{tr("Jogar Zifra")}</a>}<ProjectGallery projectId={selected.id} tr={tr} full /><p className="availability-note">{tr(selected.limit)}</p></div></>}</DialogContent></Dialog>
  </div>;
}

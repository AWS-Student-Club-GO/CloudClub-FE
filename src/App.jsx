import { useEffect, useMemo, useState } from 'react'
import awsLogoDark from './assets/AWS_WHT.png'
import awsLogoLight from './assets/AWS_BLK.png'
import cloudClubArtwork from './assets/NewLogoClub.png'
import {
  CERTIFICATES,
  CLUB_LINKS,
  EVENTS,
  FAQS,
  HERO_TOPICS,
  JOURNEY_STEPS,
  MANIFESTO_PILLARS,
  SOCIAL_CHANNELS,
  SPONSORS,
  TEAM_MEMBERS,
  TRENDING_TOPICS,
} from './data/clubData'
import {
  ArrowRightIcon,
  AwardIcon,
  BookIcon,
  BuilderMosaicIcon,
  CalendarIcon,
  ChevronIcon,
  ClockIcon,
  CloseIcon,
  CloudIcon,
  ExternalIcon,
  GiftIcon,
  HelpIcon,
  HomeIcon,
  MenuIcon,
  MoonIcon,
  PinIcon,
  SearchIcon,
  SparkIcon,
  SunIcon,
  TerminalIcon,
  TicketIcon,
  UsersIcon,
} from './components/Icons'
import './App.css'

const SECTION_IDS = ['inicio', 'parceiros', 'jornada', 'eventos', 'manifesto', 'time', 'certificados', 'faq']

function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}

function JourneyIcon({ name }) {
  if (name === 'cloud') return <CloudIcon />
  if (name === 'terminal') return <TerminalIcon />
  if (name === 'users') return <UsersIcon />
  return <SparkIcon />
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('cloudclub-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [eventFilter, setEventFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [activeEvent, setActiveEvent] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [collapsedGroups, setCollapsedGroups] = useState({
    explorar: false,
    comunidade: false,
    links: false,
  })

  // Apply theme attribute & persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#080808' : '#ffffff')
    try {
      localStorage.setItem('cloudclub-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  // Accurate scroll spy for left navigation rail
  useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      ticking = false
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      if (docHeight - scrollBottom < 60) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1])
        return
      }

      const threshold = 150
      let current = SECTION_IDS[0]
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateActiveSection)
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Modal & drawer Escape handling + body scroll lock
  useEffect(() => {
    if (!activeEvent && !drawerOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveEvent(null)
        setDrawerOpen(false)
      }
    }
    if (activeEvent) document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeEvent, drawerOpen])

  const featuredEvent = EVENTS[0]
  const captains = useMemo(() => TEAM_MEMBERS.filter((m) => m.captain), [])

  const filteredEvents = useMemo(() => {
    if (eventFilter === 'upcoming') return EVENTS.filter((e) => e.status === 'upcoming')
    if (eventFilter === 'past') return EVENTS.filter((e) => e.status === 'past')
    return EVENTS
  }, [eventFilter])

  const filteredTeam = useMemo(() => {
    if (teamFilter === 'captains') return TEAM_MEMBERS.filter((m) => m.captain)
    if (teamFilter === 'org') return TEAM_MEMBERS.filter((m) => !m.captain)
    return TEAM_MEMBERS
  }, [teamFilter])

  // Instant search across events, team, FAQs, and sections
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    const results = []

    EVENTS.forEach((ev) => {
      const hay = `${ev.title} ${ev.edition} ${ev.location} ${ev.description} ${ev.tags.join(' ')}`.toLowerCase()
      if (hay.includes(q)) {
        results.push({ type: 'Evento', title: ev.title, meta: `${ev.day} ${ev.month} · ${ev.location}`, action: () => setActiveEvent(ev) })
      }
    })

    TEAM_MEMBERS.forEach((member) => {
      const hay = `${member.name} ${member.role} ${member.work}`.toLowerCase()
      if (hay.includes(q)) {
        results.push({ type: 'Time GO', title: member.name, meta: `${member.role} · ${member.work}`, href: '#time' })
      }
    })

    FAQS.forEach((faq, index) => {
      const hay = `${faq.question} ${faq.answer}`.toLowerCase()
      if (hay.includes(q)) {
        results.push({
          type: 'FAQ',
          title: faq.question,
          meta: 'Pergunta frequente',
          href: '#faq',
          action: () => setOpenFaq(index),
        })
      }
    })

    CERTIFICATES.forEach((cert) => {
      const hay = `${cert.edition} ${cert.title} certificado`.toLowerCase()
      if (hay.includes(q)) {
        results.push({ type: 'Certificado', title: `${cert.edition} — ${cert.title}`, meta: cert.date, href: '#certificados' })
      }
    })

    return results.slice(0, 6)
  }, [searchQuery])

  const toggleGroup = (key) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    setDrawerOpen(false)
  }

  const handleTopicClick = (topic) => {
    const clean = topic.replace(/^#/, '').replaceAll('-', ' ')
    setSearchQuery(clean)
    setSearchFocused(true)
  }

  const handleResultSelect = (item) => {
    setSearchFocused(false)
    setSearchQuery('')
    if (item.action) item.action()
    if (item.href) {
      const el = document.querySelector(item.href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="bc-app">
      {/* ====================================================================
          TOPBAR — AWS Builder Center Header
         ==================================================================== */}
      <header className="bc-topbar">
        <div className="bc-topbar-left">
          <button
            type="button"
            className="bc-icon-btn bc-menu-btn"
            aria-label={drawerOpen ? 'Fechar navegação' : 'Abrir navegação'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          <a href="#inicio" className="bc-brand" onClick={() => handleNavClick('inicio')}>
            <img
              className="bc-aws-logo"
              src={theme === 'dark' ? awsLogoDark : awsLogoLight}
              alt="AWS"
            />
            <BuilderMosaicIcon className="bc-mosaic" />
            <span className="bc-wordmark">Cloud Club GO</span>
          </a>
        </div>

        <div className="bc-search-wrap">
          <div className="bc-search-box">
            <span className="bc-search-icon">
              <SearchIcon />
            </span>
            <input
              type="search"
              className="bc-search-input"
              placeholder="Pesquisar eventos, time, FAQ..."
              aria-label="Pesquisar no AWS Cloud Club GO"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
            />
            {searchQuery && (
              <button
                type="button"
                className="bc-search-clear"
                aria-label="Limpar busca"
                onClick={() => setSearchQuery('')}
              >
                <CloseIcon />
              </button>
            )}
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="bc-search-results" role="listbox" aria-label="Resultados da busca">
              {searchResults.length > 0 ? (
                searchResults.map((item, idx) => (
                  <button
                    key={`${item.type}-${idx}`}
                    type="button"
                    className="bc-search-result-item"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleResultSelect(item)}
                  >
                    <span className="bc-badge bc-badge--grey">{item.type}</span>
                    <div className="bc-search-result-copy">
                      <strong>{item.title}</strong>
                      <span>{item.meta}</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="bc-search-empty">Nenhum resultado encontrado para “{searchQuery}”.</div>
              )}
            </div>
          )}
        </div>

        <div className="bc-topbar-right">
          <ExternalLink className="bc-topbar-utility" href={CLUB_LINKS.sorteio} title="Sorteios do clube">
            <GiftIcon />
            <span>Sorteios</span>
          </ExternalLink>

          <button
            type="button"
            className="bc-icon-btn bc-theme-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <ExternalLink className="bc-btn bc-btn--primary bc-topbar-cta" href={CLUB_LINKS.meetup}>
            Entrar no Club
          </ExternalLink>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {drawerOpen && (
        <div
          className="bc-drawer-backdrop"
          aria-hidden="true"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ====================================================================
          3-COLUMN KERNEL SHELL
         ==================================================================== */}
      <div className="bc-shell">
        {/* LEFT NAVIGATION RAIL */}
        <aside className={drawerOpen ? 'bc-left-rail bc-left-rail--open' : 'bc-left-rail'} aria-label="Navegação lateral">
          <nav className="bc-side-nav">
            <a
              href="#inicio"
              className={`bc-nav-link ${activeSection === 'inicio' ? 'bc-nav-link--active' : ''}`}
              onClick={() => handleNavClick('inicio')}
            >
              <HomeIcon />
              <span>Página inicial</span>
            </a>

            {/* Group: Explorar */}
            <div className="bc-nav-group">
              <button
                type="button"
                className="bc-nav-group-btn"
                aria-expanded={!collapsedGroups.explorar}
                onClick={() => toggleGroup('explorar')}
              >
                <span className="bc-nav-group-label">
                  <BookIcon />
                  <span>Explorar</span>
                </span>
                <ChevronIcon open={!collapsedGroups.explorar} />
              </button>

              {!collapsedGroups.explorar && (
                <div className="bc-nav-group-items">
                  <a
                    href="#parceiros"
                    className={`bc-nav-sublink ${activeSection === 'parceiros' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('parceiros')}
                  >
                    <span>Ecossistema</span>
                  </a>
                  <a
                    href="#jornada"
                    className={`bc-nav-sublink ${activeSection === 'jornada' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('jornada')}
                  >
                    <span>A jornada</span>
                  </a>
                  <a
                    href="#manifesto"
                    className={`bc-nav-sublink ${activeSection === 'manifesto' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('manifesto')}
                  >
                    <span>Manifesto</span>
                  </a>
                </div>
              )}
            </div>

            {/* Group: Comunidade */}
            <div className="bc-nav-group">
              <button
                type="button"
                className="bc-nav-group-btn"
                aria-expanded={!collapsedGroups.comunidade}
                onClick={() => toggleGroup('comunidade')}
              >
                <span className="bc-nav-group-label">
                  <TerminalIcon />
                  <span>Comunidade</span>
                </span>
                <ChevronIcon open={!collapsedGroups.comunidade} />
              </button>

              {!collapsedGroups.comunidade && (
                <div className="bc-nav-group-items">
                  <a
                    href="#eventos"
                    className={`bc-nav-sublink ${activeSection === 'eventos' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('eventos')}
                  >
                    <span>Eventos</span>
                    <em className="bc-new-pill">Novo</em>
                  </a>
                  <a
                    href="#time"
                    className={`bc-nav-sublink ${activeSection === 'time' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('time')}
                  >
                    <span>Time GO</span>
                  </a>
                  <a
                    href="#certificados"
                    className={`bc-nav-sublink ${activeSection === 'certificados' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('certificados')}
                  >
                    <span>Certificados</span>
                  </a>
                  <a
                    href="#faq"
                    className={`bc-nav-sublink ${activeSection === 'faq' ? 'bc-nav-sublink--active' : ''}`}
                    onClick={() => handleNavClick('faq')}
                  >
                    <span>FAQ</span>
                  </a>
                </div>
              )}
            </div>

            {/* Group: Programas & Links */}
            <div className="bc-nav-group">
              <button
                type="button"
                className="bc-nav-group-btn"
                aria-expanded={!collapsedGroups.links}
                onClick={() => toggleGroup('links')}
              >
                <span className="bc-nav-group-label">
                  <UsersIcon />
                  <span>Conectar</span>
                </span>
                <ChevronIcon open={!collapsedGroups.links} />
              </button>

              {!collapsedGroups.links && (
                <div className="bc-nav-group-items">
                  <ExternalLink className="bc-nav-sublink" href={CLUB_LINKS.sorteio} onClick={() => setDrawerOpen(false)}>
                    <span>Sorteios</span>
                    <ExternalIcon />
                  </ExternalLink>
                  <ExternalLink className="bc-nav-sublink" href={CLUB_LINKS.meetup} onClick={() => setDrawerOpen(false)}>
                    <span>Meetup Oficial</span>
                    <ExternalIcon />
                  </ExternalLink>
                  <ExternalLink className="bc-nav-sublink" href={CLUB_LINKS.whatsapp} onClick={() => setDrawerOpen(false)}>
                    <span>Grupo WhatsApp</span>
                    <ExternalIcon />
                  </ExternalLink>
                  <ExternalLink className="bc-nav-sublink" href={CLUB_LINKS.discord} onClick={() => setDrawerOpen(false)}>
                    <span>Servidor Discord</span>
                    <ExternalIcon />
                  </ExternalLink>
                  <ExternalLink className="bc-nav-sublink" href={CLUB_LINKS.builderCenter} onClick={() => setDrawerOpen(false)}>
                    <span>AWS Builder Center</span>
                    <ExternalIcon />
                  </ExternalLink>
                </div>
              )}
            </div>
          </nav>

          <div className="bc-left-rail-footer">
            <span className="bc-rail-meta">AWS Student Builder Group</span>
            <span className="bc-rail-meta">Goiânia, GO · Brasil</span>
          </div>
        </aside>

        {/* CENTER CONTENT + RIGHT ASIDE + FOOTER WRAPPER */}
        <div className="bc-workspace">
          <div className="bc-columns">
            {/* MAIN EDITORIAL COLUMN */}
            <main className="bc-main">
              {/* HERO */}
              <section id="inicio" className="bc-hero">
                <div className="bc-hero-copy">
                  <div className="bc-hero-eyebrow">
                    <span className="bc-badge bc-badge--orange">AWS Student Club</span>
                    <span className="bc-badge bc-badge--grey">Goiás + Online</span>
                  </div>

                  <h1 className="bc-hero-title">
                    <span className="bc-hero-line">
                      <span className="bc-keyword">if</span> building:
                    </span>
                    <span className="bc-hero-line">cloud_club_go()</span>
                  </h1>

                  <p className="bc-hero-lead">
                    Junte-se à comunidade oficial de estudantes e builders apaixonados por AWS em Goiás.
                    Aprenda computação em nuvem na prática, construa projetos reais e conecte-se com quem faz a nuvem acontecer.
                  </p>

                  <div className="bc-hero-actions">
                    <a className="bc-btn bc-btn--primary" href="#eventos">
                      Ver próximos eventos
                    </a>
                    <ExternalLink className="bc-btn bc-btn--outline" href={CLUB_LINKS.meetup}>
                      <span>Entrar no Meetup</span>
                      <ExternalIcon />
                    </ExternalLink>
                    <a className="bc-text-link" href="#jornada">
                      <span>Conhecer a jornada</span>
                      <ArrowRightIcon />
                    </a>
                  </div>

                  <div className="bc-tags" aria-label="Tópicos do clube">
                    {HERO_TOPICS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className="bc-tag"
                        onClick={() => handleTopicClick(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bc-hero-visual">
                  <div className="bc-hero-frame">
                    <div className="bc-hero-frame-bar">
                      <span>cloud_club_go.svg</span>
                      <span className="bc-status-dot">online</span>
                    </div>
                    <div className="bc-hero-frame-body">
                      <img
                        className="bc-hero-logo"
                        src={cloudClubArtwork}
                        alt="AWS Student Club GO — Mapa pixelado de Goiás"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* PARTNERS / ECOSYSTEM */}
              <section id="parceiros" className="bc-section">
                <div className="bc-section-header">
                  <h2 className="bc-section-title">Apoio &amp; Ecossistema</h2>
                  <span className="bc-section-meta">Parceiros que fortalecem a comunidade</span>
                </div>

                <div className="bc-partners-grid">
                  {SPONSORS.map((sponsor) => (
                    <div className="bc-partner-cell" key={sponsor.name}>
                      <img
                        src={theme === 'dark' ? sponsor.srcDark : sponsor.srcLight}
                        alt={sponsor.name}
                        className={[
                          'bc-partner-logo',
                          sponsor.isClub ? 'bc-partner-logo--club' : '',
                          sponsor.monoInvertDark && theme === 'dark' ? 'bc-partner-logo--invert' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* JOURNEY (SPOTLIGHT GRID) */}
              <section id="jornada" className="bc-section">
                <div className="bc-section-header">
                  <div>
                    <h2 className="bc-section-title">A jornada</h2>
                    <p className="bc-section-subtitle">
                      Você não precisa saber tudo. Só precisa começar e construir junto com a comunidade.
                    </p>
                  </div>
                  <span className="bc-mono-counter">01 → 04</span>
                </div>

                <div className="bc-journey-grid">
                  {JOURNEY_STEPS.map((step) => (
                    <article className="bc-journey-card" key={step.number}>
                      <div className="bc-journey-top">
                        <span className="bc-journey-step">
                          {step.number} // {step.eyebrow}
                        </span>
                        <span className="bc-journey-icon">
                          <JourneyIcon name={step.icon} />
                        </span>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                      <span className="bc-tag bc-tag--static">{step.tag}</span>
                    </article>
                  ))}
                </div>
              </section>

              {/* EVENTS (EXPLORAR FEED STYLE) */}
              <section id="eventos" className="bc-section">
                <div className="bc-section-header bc-section-header--wrap">
                  <div>
                    <h2 className="bc-section-title">Eventos</h2>
                    <p className="bc-section-subtitle">
                      Pontos de encontro para experimentar, perguntar, errar rápido e sair com novas conexões.
                    </p>
                  </div>

                  <div className="bc-segmented" role="tablist" aria-label="Filtrar eventos">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={eventFilter === 'all'}
                      className={eventFilter === 'all' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setEventFilter('all')}
                    >
                      Todos
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={eventFilter === 'upcoming'}
                      className={eventFilter === 'upcoming' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setEventFilter('upcoming')}
                    >
                      Próximo
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={eventFilter === 'past'}
                      className={eventFilter === 'past' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setEventFilter('past')}
                    >
                      Anteriores
                    </button>
                  </div>
                </div>

                <div className="bc-feed">
                  {filteredEvents.map((event) => (
                    <article className="bc-event-card" key={event.id}>
                      <div className="bc-event-head">
                        <div className="bc-event-date-block" aria-label={`${event.day} de ${event.month}`}>
                          <strong>{event.day}</strong>
                          <span>{event.month}</span>
                        </div>

                        <div className="bc-event-head-meta">
                          <div className="bc-event-badges">
                            <span className="bc-mono-edition">{event.edition}</span>
                            <span
                              className={`bc-badge ${
                                event.status === 'upcoming' ? 'bc-badge--orange' : 'bc-badge--grey'
                              }`}
                            >
                              {event.statusLabel}
                            </span>
                          </div>
                          <h3 className="bc-event-title">{event.title}</h3>
                        </div>
                      </div>

                      <p className="bc-event-summary">{event.summary}</p>

                      <div className="bc-event-facts">
                        <span>
                          <PinIcon /> {event.location}
                        </span>
                        <span>
                          <ClockIcon /> {event.time}
                        </span>
                        <span>
                          <TicketIcon /> {event.price}
                        </span>
                      </div>

                      <div className="bc-tags">
                        {event.tags.map((tag) => (
                          <span className="bc-tag bc-tag--static" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="bc-event-actions">
                        <button
                          type="button"
                          className="bc-btn bc-btn--outline"
                          onClick={() => setActiveEvent(event)}
                        >
                          Ver detalhes
                        </button>
                        <ExternalLink
                          className={
                            event.status === 'upcoming'
                              ? 'bc-btn bc-btn--primary'
                              : 'bc-text-link'
                          }
                          href={event.link}
                        >
                          <span>{event.status === 'upcoming' ? 'Garantir vaga no Sympla' : 'Página do evento'}</span>
                          <ExternalIcon />
                        </ExternalLink>
                      </div>
                    </article>
                  ))}
                </div>

                <ExternalLink className="bc-load-more" href={CLUB_LINKS.meetup}>
                  <span>Acompanhar agenda completa no Meetup</span>
                  <ArrowRightIcon />
                </ExternalLink>
              </section>

              {/* MANIFESTO */}
              <section id="manifesto" className="bc-section">
                <div className="bc-section-header">
                  <div>
                    <h2 className="bc-section-title">Nós somos a nuvem</h2>
                    <p className="bc-section-subtitle">
                      Uma comunidade funciona quando todo mundo encontra espaço para aprender e algo para compartilhar.
                    </p>
                  </div>
                </div>

                <div className="bc-manifesto-grid">
                  {MANIFESTO_PILLARS.map((pillar) => (
                    <article
                      className={`bc-manifesto-card bc-manifesto-card--${pillar.accent}`}
                      key={pillar.number}
                    >
                      <div className="bc-manifesto-top">
                        <span className="bc-badge bc-badge--grey">{pillar.badge}</span>
                        <span className="bc-manifesto-num">{pillar.number}</span>
                      </div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.text}</p>
                    </article>
                  ))}
                </div>
              </section>

              {/* TEAM GO */}
              <section id="time" className="bc-section">
                <div className="bc-section-header bc-section-header--wrap">
                  <div>
                    <h2 className="bc-section-title">Time GO</h2>
                    <p className="bc-section-subtitle">
                      Gente que organiza, comunica, cria, grava, conecta parceiros e mantém a comunidade no ar.
                    </p>
                  </div>

                  <div className="bc-segmented" role="tablist" aria-label="Filtrar time">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={teamFilter === 'all'}
                      className={teamFilter === 'all' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setTeamFilter('all')}
                    >
                      Todos ({TEAM_MEMBERS.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={teamFilter === 'captains'}
                      className={teamFilter === 'captains' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setTeamFilter('captains')}
                    >
                      Capitania
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={teamFilter === 'org'}
                      className={teamFilter === 'org' ? 'bc-segmented-btn bc-segmented-btn--active' : 'bc-segmented-btn'}
                      onClick={() => setTeamFilter('org')}
                    >
                      Organização
                    </button>
                  </div>
                </div>

                <div className="bc-team-grid">
                  {filteredTeam.map((member) => (
                    <article className="bc-member-card" key={member.name}>
                      <div className="bc-member-avatar">
                        <img src={member.img} alt={member.name} loading="lazy" />
                      </div>
                      <div className="bc-member-info">
                        <div className="bc-member-head">
                          <h3>{member.name}</h3>
                          {member.linkedin ? (
                            <ExternalLink className="bc-follow-link" href={member.linkedin}>
                              + LinkedIn
                            </ExternalLink>
                          ) : (
                            <span className="bc-follow-muted">Em breve</span>
                          )}
                        </div>
                        <span
                          className={`bc-badge ${member.captain ? 'bc-badge--orange' : 'bc-badge--grey'}`}
                        >
                          {member.role}
                        </span>
                        <p className="bc-member-work">{member.work}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* CERTIFICATES */}
              <section id="certificados" className="bc-section">
                <div className="bc-section-header">
                  <div>
                    <h2 className="bc-section-title">Certificados</h2>
                    <p className="bc-section-subtitle">
                      Participou de uma edição? Encontre e baixe o seu certificado oficial de participação.
                    </p>
                  </div>
                  <AwardIcon />
                </div>

                <div className="bc-cert-list">
                  {CERTIFICATES.map((cert) => (
                    <div className="bc-cert-row" key={cert.edition}>
                      <div className="bc-cert-info">
                        <div className="bc-cert-meta">
                          <span className="bc-mono-edition">{cert.edition}</span>
                          <span className="bc-cert-date">{cert.date}</span>
                          {cert.status === 'available' ? (
                            <span className="bc-badge bc-badge--green">Disponível</span>
                          ) : (
                            <span className="bc-badge bc-badge--blue">Em breve</span>
                          )}
                        </div>
                        <h3>{cert.title}</h3>
                      </div>

                      {cert.href ? (
                        <ExternalLink className="bc-btn bc-btn--outline" href={cert.href}>
                          <span>Acessar pasta</span>
                          <ExternalIcon />
                        </ExternalLink>
                      ) : (
                        <span className="bc-cert-pending">Disponível após o evento #3</span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQ */}
              <section id="faq" className="bc-section">
                <div className="bc-section-header">
                  <div>
                    <h2 className="bc-section-title">Perguntas frequentes</h2>
                    <p className="bc-section-subtitle">
                      Tudo o que você precisa saber para participar, aprender e contribuir com o clube.
                    </p>
                  </div>
                  <HelpIcon />
                </div>

                <div className="bc-faq-list">
                  {FAQS.map((faq, index) => {
                    const isOpen = openFaq === index
                    return (
                      <article
                        className={isOpen ? 'bc-faq-item bc-faq-item--open' : 'bc-faq-item'}
                        key={faq.question}
                      >
                        <button
                          type="button"
                          className="bc-faq-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                        >
                          <span className="bc-faq-index">{String(index + 1).padStart(2, '0')}</span>
                          <span className="bc-faq-question">{faq.question}</span>
                          <ChevronIcon open={isOpen} />
                        </button>
                        <div id={`faq-panel-${index}`} className="bc-faq-panel" aria-hidden={!isOpen}>
                          <div className="bc-faq-panel-inner">
                            <p>{faq.answer}</p>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>

              {/* KERNEL MINT PROMO BANNER (FINAL CTA) */}
              <section className="bc-section bc-section--last">
                <div className="bc-kernel-banner">
                  <div className="bc-kernel-banner-copy">
                    <span className="bc-kernel-kicker">// proximo_passo</span>
                    <h2>A nuvem é grande. Comece em comunidade.</h2>
                    <p>
                      Entre no Meetup para receber avisos das próximas edições ou conecte-se direto no nosso grupo do WhatsApp.
                    </p>
                  </div>
                  <div className="bc-kernel-banner-actions">
                    <ExternalLink className="bc-btn bc-btn--banner-solid" href={CLUB_LINKS.meetup}>
                      <span>Quero participar</span>
                      <ExternalIcon />
                    </ExternalLink>
                    <ExternalLink className="bc-btn bc-btn--banner-outline" href={CLUB_LINKS.whatsapp}>
                      <span>Entrar no WhatsApp</span>
                      <ArrowRightIcon />
                    </ExternalLink>
                  </div>
                </div>
              </section>
            </main>

            {/* RIGHT UTILITY ASIDE — Builder Center Widgets */}
            <aside className="bc-right-rail" aria-label="Destaques e canais da comunidade">
              {/* Widget: Próximo evento */}
              <section className="bc-widget">
                <div className="bc-widget-head">
                  <h2 className="bc-widget-title">Próximo evento</h2>
                  <span className="bc-badge bc-badge--blue">Inscrições abertas</span>
                </div>

                <div className="bc-aside-event">
                  <div className="bc-aside-event-top">
                    <span className="bc-mono-edition">{featuredEvent.edition}</span>
                    <ExternalLink className="bc-follow-link" href={featuredEvent.link}>
                      + Inscrever
                    </ExternalLink>
                  </div>
                  <h3>{featuredEvent.title}</h3>
                  <div className="bc-aside-meta-list">
                    <span>
                      <CalendarIcon /> 12 de setembro · 14h–18h
                    </span>
                    <span>
                      <PinIcon /> {featuredEvent.location}
                    </span>
                    <span>
                      <TicketIcon /> {featuredEvent.price}
                    </span>
                  </div>
                  <div className="bc-aside-event-actions">
                    <button
                      type="button"
                      className="bc-btn bc-btn--outline bc-btn--sm"
                      onClick={() => setActiveEvent(featuredEvent)}
                    >
                      Detalhes
                    </button>
                    <ExternalLink className="bc-btn bc-btn--primary bc-btn--sm" href={featuredEvent.link}>
                      Garantir vaga
                    </ExternalLink>
                  </div>
                </div>
              </section>

              {/* Widget: Espaços / Canais */}
              <section className="bc-widget">
                <h2 className="bc-widget-title">Canais da comunidade</h2>
                <div className="bc-channel-list">
                  {SOCIAL_CHANNELS.map((channel) => (
                    <div className="bc-channel-item" key={channel.id}>
                      <div className="bc-channel-head">
                        <div className="bc-channel-badge-sq" aria-hidden="true">
                          {channel.label.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="bc-channel-titles">
                          <strong>{channel.label}</strong>
                          <span>{channel.handle}</span>
                        </div>
                        <ExternalLink className="bc-follow-link" href={channel.href}>
                          + {channel.actionLabel}
                        </ExternalLink>
                      </div>
                      <p className="bc-channel-desc">{channel.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Widget: Tópicos em alta */}
              <section className="bc-widget">
                <h2 className="bc-widget-title">Tópicos em alta</h2>
                <div className="bc-tags">
                  {TRENDING_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className="bc-tag"
                      onClick={() => handleTopicClick(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </section>

              {/* Widget: Apoie o clube (mirrors Wishlist) */}
              <section className="bc-widget">
                <h2 className="bc-widget-title">Apoie o clube</h2>
                <p className="bc-widget-copy">
                  Sua empresa quer apoiar encontros presenciais, workshops ou conectar-se com talentos de cloud em Goiás?
                </p>
                <a className="bc-btn bc-btn--outline bc-btn--sm" href={CLUB_LINKS.email}>
                  Enviar proposta
                </a>
              </section>

              {/* Widget: Capitania (mirrors Quem seguir) */}
              <section className="bc-widget">
                <h2 className="bc-widget-title">Capitania</h2>
                <div className="bc-captains-list">
                  {captains.map((cap) => (
                    <div className="bc-captain-row" key={cap.name}>
                      <img src={cap.img} alt={cap.name} className="bc-captain-avatar" loading="lazy" />
                      <div className="bc-captain-meta">
                        <strong>{cap.name}</strong>
                        <span className="bc-badge bc-badge--orange">{cap.role}</span>
                      </div>
                      <ExternalLink className="bc-follow-link" href={cap.linkedin}>
                        + Seguir
                      </ExternalLink>
                    </div>
                  ))}
                </div>
                <a className="bc-text-link bc-widget-more" href="#time">
                  <span>Ver todo o time</span>
                  <ArrowRightIcon />
                </a>
              </section>
            </aside>
          </div>

          {/* FOOTER — AWS Builder Center Minimal Footer */}
          <footer className="bc-footer">
            <div className="bc-footer-row">
              <a href="#inicio">Início</a>
              <a href="#jornada">A jornada</a>
              <a href="#eventos">Eventos</a>
              <a href="#time">Time GO</a>
              <a href="#certificados">Certificados</a>
              <a href="#faq">Perguntas frequentes</a>
              <ExternalLink href={CLUB_LINKS.sorteio}>
                Sorteios <ExternalIcon />
              </ExternalLink>
            </div>
            <div className="bc-footer-row">
              <ExternalLink href={CLUB_LINKS.meetup}>
                Meetup <ExternalIcon />
              </ExternalLink>
              <ExternalLink href={CLUB_LINKS.whatsapp}>
                WhatsApp <ExternalIcon />
              </ExternalLink>
              <ExternalLink href={CLUB_LINKS.discord}>
                Discord <ExternalIcon />
              </ExternalLink>
              <ExternalLink href={CLUB_LINKS.linkedin}>
                LinkedIn <ExternalIcon />
              </ExternalLink>
              <ExternalLink href={CLUB_LINKS.instagram}>
                Instagram <ExternalIcon />
              </ExternalLink>
              <ExternalLink href={CLUB_LINKS.builderCenter}>
                AWS Builder Center <ExternalIcon />
              </ExternalLink>
              <a href={CLUB_LINKS.email}>cloudclubs.sa@gmail.com</a>
            </div>
            <div className="bc-footer-copy">
              <span>© 2026 AWS Cloud Club GO · Goiânia, Goiás (Online + presencial).</span>
              <span>Desenvolvido por Ricardo Neres &amp; Pedro Cardoso.</span>
            </div>
          </footer>
        </div>
      </div>

      {/* ====================================================================
          EVENT DETAILS MODAL
         ==================================================================== */}
      {activeEvent && (
        <div
          className="bc-modal-backdrop"
          role="presentation"
          onMouseDown={() => setActiveEvent(null)}
        >
          <div
            className="bc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bc-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="bc-modal-bar">
              <span className="bc-modal-code">
                event_details(<span>{String(activeEvent.id).padStart(2, '0')}</span>)
              </span>
              <button
                type="button"
                className="bc-icon-btn"
                aria-label="Fechar detalhes do evento"
                onClick={() => setActiveEvent(null)}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="bc-modal-body">
              <div className="bc-event-badges">
                <span className="bc-mono-edition">{activeEvent.edition}</span>
                <span
                  className={`bc-badge ${
                    activeEvent.status === 'upcoming' ? 'bc-badge--orange' : 'bc-badge--grey'
                  }`}
                >
                  {activeEvent.statusLabel}
                </span>
              </div>

              <h2 id="bc-modal-title">{activeEvent.title}</h2>
              <p className="bc-modal-desc">{activeEvent.description}</p>

              <dl className="bc-modal-meta">
                <div>
                  <dt>Data</dt>
                  <dd>
                    {activeEvent.day} {activeEvent.month} {activeEvent.year}
                  </dd>
                </div>
                <div>
                  <dt>Local</dt>
                  <dd>{activeEvent.location}</dd>
                </div>
                <div>
                  <dt>Horário</dt>
                  <dd>{activeEvent.time}</dd>
                </div>
                <div>
                  <dt>Acesso</dt>
                  <dd>{activeEvent.price}</dd>
                </div>
              </dl>

              <div className="bc-tags">
                {activeEvent.tags.map((tag) => (
                  <span className="bc-tag bc-tag--static" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="bc-modal-actions">
                <ExternalLink className="bc-btn bc-btn--primary" href={activeEvent.link}>
                  <span>Abrir página do evento</span>
                  <ExternalIcon />
                </ExternalLink>
                <button
                  type="button"
                  className="bc-btn bc-btn--outline"
                  onClick={() => setActiveEvent(null)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

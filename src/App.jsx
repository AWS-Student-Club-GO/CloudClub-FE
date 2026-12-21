import { useEffect, useMemo, useState } from 'react'
import awsLogoDark from './assets/AWS_WHT.png'
import awsLogoLight from './assets/AWS_BLK.png'
import clubArtwork from './assets/NewLogoClub.png'
import {
  CERTIFICATES,
  CLUB_LINKS,
  EVENTS,
  FAQS,
  HERO_TOPICS,
  JOURNEY_STEPS,
  MANIFESTO_PILLARS,
  SOCIAL_LINKS,
  SPONSORS,
  TEAM_MEMBERS,
} from './data/clubData'
import {
  ArrowRightIcon,
  BuilderMosaicIcon,
  ChevronIcon,
  ClockIcon,
  CloseIcon,
  CloudIcon,
  DiscordIcon,
  ExternalIcon,
  GiftIcon,
  MenuIcon,
  MoonIcon,
  PinIcon,
  SparkIcon,
  SunIcon,
  TerminalIcon,
  TicketIcon,
  UsersIcon,
  WhatsAppIcon,
} from './components/Icons'
import './App.css'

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
    const saved = localStorage.getItem('studentclub-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [eventFilter, setEventFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [activeEvent, setActiveEvent] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#080808' : '#ffffff')
    try {
      localStorage.setItem('studentclub-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    if (!activeEvent && !menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveEvent(null)
        setMenuOpen(false)
      }
    }
    if (activeEvent) document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeEvent, menuOpen])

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

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="sc-shell">
      {/* Crisp 3px 5-color AWS Builder Center mosaic spectrum bar */}
      <div className="sc-spectrum-bar" aria-hidden="true" />

      {/* ====================================================================
          HEADER — Minimalist AWS Builder Center Topbar
         ==================================================================== */}
      <header className="sc-header">
        <div className="sc-container sc-header-inner">
          <a href="#inicio" className="sc-brand" onClick={closeMenu}>
            <img
              className="sc-aws-logo"
              src={theme === 'dark' ? awsLogoDark : awsLogoLight}
              alt="AWS"
            />
            <BuilderMosaicIcon className="sc-mosaic" />
            <span className="sc-wordmark">StudentClub GO</span>
          </a>

          <nav
            className={menuOpen ? 'sc-nav sc-nav--open' : 'sc-nav'}
            aria-label="Navegação principal"
          >
            <a href="#jornada" onClick={closeMenu}>Sobre</a>
            <a href="#eventos" onClick={closeMenu}>Eventos</a>
            <a href="#time" onClick={closeMenu}>Time</a>
            <a href="#certificados" onClick={closeMenu}>Certificados</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <ExternalLink className="sc-nav-sorteio" href={CLUB_LINKS.sorteio} onClick={closeMenu}>
              <GiftIcon />
              <span>Sorteios</span>
              <ExternalIcon />
            </ExternalLink>
            <ExternalLink className="sc-btn sc-btn--primary sc-nav-cta" href={CLUB_LINKS.meetup} onClick={closeMenu}>
              Entrar no Club
            </ExternalLink>
          </nav>

          <div className="sc-header-controls">
            <button
              type="button"
              className="sc-icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              className="sc-icon-btn sc-menu-toggle"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ==================================================================
            HERO
           ================================================================== */}
        <section id="inicio" className="sc-hero">
          <div className="sc-container sc-hero-grid">
            <div className="sc-hero-copy">
              <div className="sc-hero-badges">
                <span className="sc-badge sc-badge--orange">AWS StudentClub</span>
                <span className="sc-badge sc-badge--grey">Goiás + Online</span>
              </div>

              <h1 className="sc-hero-title">
                <span className="sc-hero-line">
                  <span className="sc-keyword">if</span> building<span className="sc-punct">:</span>
                </span>
                <span className="sc-hero-line">
                  student_club_go<span className="sc-fn-parens">()</span>
                </span>
              </h1>

              <p className="sc-hero-lead">
                A comunidade oficial AWS em Goiás para estudantes e entusiastas aprenderem computação em nuvem, construírem projetos reais e criarem conexões.
              </p>

              <div className="sc-hero-actions">
                <a className="sc-btn sc-btn--primary" href="#eventos">
                  <span>Ver próximos eventos</span>
                  <ArrowRightIcon />
                </a>
                <a className="sc-btn sc-btn--outline" href="#jornada">
                  <span>Conhecer o Club</span>
                </a>
              </div>

              <div className="sc-social-row" aria-label="Redes sociais">
                {SOCIAL_LINKS.map((social) => (
                  <ExternalLink
                    key={social.label}
                    className={`sc-social-link sc-accent-hover--${social.accent}`}
                    href={social.href}
                  >
                    <span>{social.label}</span>
                    <ExternalIcon />
                  </ExternalLink>
                ))}
              </div>

              <div className="sc-tags" aria-label="Tópicos">
                {HERO_TOPICS.map((tag) => (
                  <span className="sc-tag sc-tag--neutral" key={tag.label}>
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="sc-hero-visual">
              <div className="sc-hero-frame">
                <div className="sc-frame-spectrum" aria-hidden="true" />
                <div className="sc-hero-frame-bar">
                  <span className="sc-frame-filename">
                    <span className="sc-pixel-dots" aria-hidden="true">
                      <i style={{ background: '#ff6200' }} />
                      <i style={{ background: '#6ee750' }} />
                      <i style={{ background: '#0578ff' }} />
                      <i style={{ background: '#b052ff' }} />
                      <i style={{ background: '#ff4d8b' }} />
                    </span>
                    aws_studentclub_go.svg
                  </span>
                  <span className="sc-status-dot">online</span>
                </div>
                <div className="sc-hero-frame-body">
                  <img
                    className="sc-hero-logo"
                    src={clubArtwork}
                    alt="AWS StudentClub GO"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            PARTNERS / ECOSYSTEM
           ================================================================== */}
        <section className="sc-partners" aria-label="Parceiros e apoiadores">
          <div className="sc-container">
            <div className="sc-partners-head">
              <span className="sc-kicker sc-kicker--purple">Apoio &amp; Ecossistema</span>
              <span className="sc-mono-muted">Parceiros da comunidade</span>
            </div>
            <div className="sc-partners-grid">
              {SPONSORS.map((sponsor) => (
                <div className="sc-partner-cell" key={sponsor.name}>
                  <img
                    src={theme === 'dark' ? sponsor.srcDark : sponsor.srcLight}
                    alt={sponsor.name}
                    className={[
                      'sc-partner-logo',
                      sponsor.isClub ? 'sc-partner-logo--club' : '',
                      sponsor.monoInvertDark && theme === 'dark' ? 'sc-partner-logo--invert' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            JOURNEY — Original alternating vertical timeline + 5-color accents
           ================================================================== */}
        <section id="jornada" className="sc-section">
          <div className="sc-container">
            <div className="sc-journey-header">
              <span className="sc-kicker sc-kicker--orange">A jornada de quem faz</span>
              <h2 className="sc-section-title">O que acontece aqui.</h2>
              <p className="sc-section-lead">
                Você não precisa saber tudo. Só precisa começar.
              </p>
            </div>

            <div className="sc-journey-timeline">
              <div className="sc-journey-line" aria-hidden="true">
                <span className="sc-journey-marker" />
              </div>

              {JOURNEY_STEPS.map((step, index) => (
                <article
                  className={`sc-journey-card sc-journey-card--${step.accent} ${
                    index % 2 ? 'sc-journey-card--right' : ''
                  }`}
                  key={step.number}
                >
                  <div className="sc-journey-meta">
                    <span>{step.eyebrow}</span>
                    <b>ETAPA_{step.number}</b>
                  </div>
                  <div className="sc-journey-icon" aria-hidden="true">
                    <JourneyIcon name={step.icon} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className={`sc-tag sc-tag--${step.accent}`}>{step.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            EVENTS — Original 3-column horizontal cards + mosaic color accents
           ================================================================== */}
        <section id="eventos" className="sc-section sc-section--alt">
          <div className="sc-container">
            <div className="sc-split-heading">
              <div>
                <span className="sc-kicker sc-kicker--green">Agenda // StudentClub</span>
                <h2 className="sc-section-title">Eventos não são plateia.</h2>
                <p className="sc-section-subtitle">
                  São pontos de encontro para experimentar, perguntar, errar rápido e sair com novas conexões.
                </p>
              </div>

              <div className="sc-segmented" role="tablist" aria-label="Filtrar eventos">
                <button
                  type="button"
                  role="tab"
                  aria-selected={eventFilter === 'all'}
                  className={eventFilter === 'all' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setEventFilter('all')}
                >
                  Todos
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={eventFilter === 'upcoming'}
                  className={eventFilter === 'upcoming' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setEventFilter('upcoming')}
                >
                  Próximo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={eventFilter === 'past'}
                  className={eventFilter === 'past' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setEventFilter('past')}
                >
                  Anteriores
                </button>
              </div>
            </div>

            <div className="sc-events-list">
              {filteredEvents.map((event) => (
                <article
                  className={`sc-event-card sc-event-card--${event.accent}`}
                  key={event.id}
                >
                  <div className="sc-event-date">
                    <strong>{event.day}</strong>
                    <span>{event.month}</span>
                  </div>

                  <div className="sc-event-main">
                    <div className="sc-event-badges">
                      <span className="sc-mono-edition">{event.edition}</span>
                      <span
                        className={`sc-badge ${
                          event.status === 'upcoming' ? 'sc-badge--orange' : 'sc-badge--grey'
                        }`}
                      >
                        {event.statusLabel}
                      </span>
                    </div>

                    <h3>{event.title}</h3>

                    <div className="sc-event-facts">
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

                    <div className="sc-tags">
                      {event.tags.map((tag) => (
                        <span className="sc-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="sc-event-actions">
                    <button type="button" onClick={() => setActiveEvent(event)}>
                      Detalhes
                    </button>
                    <ExternalLink
                      className={event.status === 'upcoming' ? 'sc-event-link--primary' : ''}
                      href={event.link}
                    >
                      <span>{event.ctaLabel || (event.status === 'upcoming' ? 'Inscrever-se' : 'Página do evento')}</span>
                      <ExternalIcon />
                    </ExternalLink>
                  </div>
                </article>
              ))}
            </div>

            <div className="sc-events-bottom">
              <p>O próximo encontro pode começar com você.</p>
              <ExternalLink className="sc-btn sc-btn--outline" href={CLUB_LINKS.meetup}>
                <span>Acompanhar a agenda no Meetup</span>
                <ArrowRightIcon />
              </ExternalLink>
            </div>
          </div>
        </section>

        {/* ==================================================================
            MANIFESTO
           ================================================================== */}
        <section id="manifesto" className="sc-section">
          <div className="sc-container">
            <div className="sc-heading-block">
              <span className="sc-kicker sc-kicker--pink">Escolha seu caminho</span>
              <h2 className="sc-section-title">
                Nós somos <span className="sc-accent-text">a nuvem.</span>
              </h2>
              <p className="sc-section-subtitle">
                Uma comunidade funciona quando todo mundo encontra espaço para aprender e algo para compartilhar.
              </p>
            </div>

            <div className="sc-manifesto-grid">
              {MANIFESTO_PILLARS.map((pillar) => (
                <article
                  className={`sc-manifesto-card sc-manifesto-card--${pillar.accent}`}
                  key={pillar.number}
                >
                  <div className="sc-manifesto-top">
                    <span className="sc-badge sc-badge--grey">{pillar.badge}</span>
                    <span className="sc-manifesto-num">{pillar.number}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            TEAM GO — Restored v1 2-Column Builder Center Profile Cards + Filter
           ================================================================== */}
        <section id="time" className="sc-section sc-section--alt">
          <div className="sc-container">
            <div className="sc-split-heading">
              <div>
                <span className="sc-kicker sc-kicker--purple">Por trás do Club</span>
                <h2 className="sc-section-title">Time GO.</h2>
                <p className="sc-section-subtitle">
                  Gente que organiza, comunica, cria, grava, conecta parceiros e mantém a comunidade no ar.
                </p>
              </div>

              <div className="sc-segmented" role="tablist" aria-label="Filtrar time">
                <button
                  type="button"
                  role="tab"
                  aria-selected={teamFilter === 'all'}
                  className={teamFilter === 'all' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setTeamFilter('all')}
                >
                  Todos ({TEAM_MEMBERS.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={teamFilter === 'captains'}
                  className={teamFilter === 'captains' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setTeamFilter('captains')}
                >
                  Capitania
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={teamFilter === 'org'}
                  className={teamFilter === 'org' ? 'sc-segmented-btn sc-segmented-btn--active' : 'sc-segmented-btn'}
                  onClick={() => setTeamFilter('org')}
                >
                  Organização
                </button>
              </div>
            </div>

            <div className="sc-team-grid">
              {filteredTeam.map((member) => (
                <article
                  className={`sc-member-card sc-member-card--${member.accent}`}
                  key={member.name}
                >
                  <div className="sc-member-avatar">
                    <img src={member.img} alt={member.name} loading="lazy" />
                  </div>
                  <div className="sc-member-info">
                    <div className="sc-member-top">
                      {member.captain ? (
                        <span className="sc-badge sc-badge--orange">{member.role}</span>
                      ) : (
                        <span className={`sc-badge sc-badge--grey sc-badge--dot sc-badge--dot-${member.accent}`}>
                          {member.role}
                        </span>
                      )}
                      <h3>{member.name}</h3>
                      <p className="sc-member-work">{member.work}</p>
                    </div>
                    <div className="sc-member-footer">
                      {member.linkedin ? (
                        <ExternalLink className="sc-follow-link" href={member.linkedin}>
                          <span>LinkedIn</span>
                          <ExternalIcon />
                        </ExternalLink>
                      ) : (
                        <span className="sc-follow-muted">Perfil em breve</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            CERTIFICATES + WHATSAPP COMMUNITY SPLIT
           ================================================================== */}
        <section id="certificados" className="sc-section">
          <div className="sc-container">
            <div className="sc-community-grid">
              <div className="sc-panel sc-panel--certs">
                <span className="sc-kicker sc-kicker--blue">Seu histórico na nuvem</span>
                <h2 className="sc-panel-title">Certificados dos encontros.</h2>
                <p className="sc-panel-copy">
                  Participou de uma edição? Encontre e baixe o seu certificado oficial de participação.
                </p>

                <div className="sc-cert-list">
                  {CERTIFICATES.map((cert) =>
                    cert.href ? (
                      <ExternalLink className="sc-cert-item" href={cert.href} key={cert.edition}>
                        <div className="sc-cert-left">
                          <span className="sc-mono-edition">{cert.edition}</span>
                          <span className="sc-badge sc-badge--green">Disponível</span>
                        </div>
                        <span className="sc-cert-action">
                          Acessar <ExternalIcon />
                        </span>
                      </ExternalLink>
                    ) : (
                      <div className="sc-cert-item sc-cert-item--soon" key={cert.edition}>
                        <div className="sc-cert-left">
                          <span className="sc-mono-edition">{cert.edition}</span>
                          <span className="sc-badge sc-badge--blue">Em breve</span>
                        </div>
                        <span className="sc-cert-pending">Após evento #3</span>
                      </div>
                    ),
                  )}
                </div>

                <p className="sc-cert-note">
                  Os certificados do evento #3 da comunidade saem em breve. Fique de olho nas nossas redes.
                </p>
              </div>

              <div className="sc-panel sc-panel--community">
                <span className="sc-kicker sc-kicker--green">Comunidade exclusiva</span>
                <h2 className="sc-panel-title">Entre para o grupo.</h2>
                <p className="sc-panel-copy">
                  Receba avisos dos próximos encontros, oportunidades, vagas e troque ideia com quem também está construindo na nuvem.
                </p>

                <div className="sc-panel-actions">
                  <ExternalLink className="sc-btn sc-btn--primary" href={CLUB_LINKS.whatsapp}>
                    <span>Entrar no WhatsApp</span>
                    <WhatsAppIcon />
                  </ExternalLink>
                  <ExternalLink className="sc-btn sc-btn--outline" href={CLUB_LINKS.discord}>
                    <span>Entrar no Discord</span>
                    <DiscordIcon />
                  </ExternalLink>
                </div>

                <div className="sc-panel-meta sc-panel-meta--purple">
                  <span>#goias</span>
                  <span>#student-builders</span>
                  <span>#aws-community</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            FAQ — 5-Color Mosaic Spectrum Indexes
           ================================================================== */}
        <section id="faq" className="sc-section sc-section--alt">
          <div className="sc-container sc-faq-container">
            <div className="sc-journey-header">
              <span className="sc-kicker sc-kicker--purple">Sem letras miúdas</span>
              <h2 className="sc-section-title">Perguntas frequentes.</h2>
            </div>

            <div className="sc-faq-list">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <article
                    className={`sc-faq-item ${isOpen ? 'sc-faq-item--open' : ''}`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="sc-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="sc-faq-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="sc-faq-question">{faq.question}</span>
                      <ChevronIcon open={isOpen} />
                    </button>
                    <div id={`faq-answer-${index}`} className="sc-faq-answer" aria-hidden={!isOpen}>
                      <div className="sc-faq-answer-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ==================================================================
            FINAL CTA — Minimalist Card with 3px 5-Color Spectrum Top Border
           ================================================================== */}
        <section className="sc-final-cta">
          <div className="sc-container">
            <div className="sc-final-cta-card">
              <div className="sc-frame-spectrum" aria-hidden="true" />
              <div className="sc-final-cta-inner">
                <div>
                  <span className="sc-kicker sc-kicker--orange">// proximo_passo</span>
                  <h2>A nuvem é grande. Comece em comunidade.</h2>
                  <p>
                    Acompanhe a agenda do AWS StudentClub GO no Meetup e participe dos próximos encontros presenciais e online.
                  </p>
                </div>
                <div className="sc-final-cta-actions">
                  <ExternalLink className="sc-btn sc-btn--primary" href={CLUB_LINKS.meetup}>
                    <span>Quero participar</span>
                    <ExternalIcon />
                  </ExternalLink>
                  <ExternalLink className="sc-btn sc-btn--outline" href={CLUB_LINKS.builderCenter}>
                    <span>AWS Builder Center</span>
                    <ExternalIcon />
                  </ExternalLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
         ==================================================================== */}
      <footer className="sc-footer">
        <div className="sc-container sc-footer-grid">
          <div className="sc-footer-brand">
            <div className="sc-brand">
              <img
                className="sc-aws-logo"
                src={theme === 'dark' ? awsLogoDark : awsLogoLight}
                alt="AWS"
              />
              <BuilderMosaicIcon className="sc-mosaic" />
              <span className="sc-wordmark">StudentClub GO</span>
            </div>
            <p className="sc-footer-tagline">APRENDA. CONECTE. CONSTRUA.</p>
          </div>

          <div className="sc-footer-col">
            <b>Navegação</b>
            <a href="#inicio">Início</a>
            <a href="#jornada">Sobre</a>
            <a href="#eventos">Eventos</a>
            <a href="#time">Time GO</a>
            <a href="#certificados">Certificados</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="sc-footer-col">
            <b>Comunidade</b>
            {SOCIAL_LINKS.map((social) => (
              <ExternalLink key={social.label} href={social.href}>
                <span>{social.label}</span>
                <ExternalIcon />
              </ExternalLink>
            ))}
            <ExternalLink href={CLUB_LINKS.meetup}>
              <span>Meetup</span>
              <ExternalIcon />
            </ExternalLink>
            <ExternalLink href={CLUB_LINKS.sorteio}>
              <span>Sorteios</span>
              <ExternalIcon />
            </ExternalLink>
          </div>

          <div className="sc-footer-col">
            <b>Contato</b>
            <a href={CLUB_LINKS.email}>cloudclubs.sa@gmail.com</a>
            <small>
              Goiânia, Goiás — Brasil
              <br />
              Online + presencial
            </small>
          </div>
        </div>

        <div className="sc-container sc-footer-bottom">
          <span>© 2026 AWS StudentClub GO.</span>
          <span>Desenvolvido por Ricardo Neres &amp; Pedro Cardoso.</span>
        </div>
      </footer>

      {/* ====================================================================
          EVENT DETAILS MODAL
         ==================================================================== */}
      {activeEvent && (
        <div
          className="sc-modal-backdrop"
          role="presentation"
          onMouseDown={() => setActiveEvent(null)}
        >
          <div
            className="sc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sc-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="sc-frame-spectrum" aria-hidden="true" />
            <div className="sc-modal-bar">
              <span className="sc-modal-code">
                event_details(<span>{String(activeEvent.id).padStart(2, '0')}</span>)
              </span>
              <button
                type="button"
                className="sc-icon-btn"
                aria-label="Fechar detalhes do evento"
                onClick={() => setActiveEvent(null)}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="sc-modal-body">
              <div className="sc-event-badges">
                <span className="sc-mono-edition">{activeEvent.edition}</span>
                <span
                  className={`sc-badge ${
                    activeEvent.status === 'upcoming' ? 'sc-badge--orange' : 'sc-badge--grey'
                  }`}
                >
                  {activeEvent.statusLabel}
                </span>
              </div>

              <h2 id="sc-modal-title">{activeEvent.title}</h2>
              <p className="sc-modal-desc">{activeEvent.description}</p>

              <dl className="sc-modal-meta">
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

              <div className="sc-tags">
                {activeEvent.tags.map((tag) => (
                  <span className="sc-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="sc-modal-actions">
                <ExternalLink className="sc-btn sc-btn--primary" href={activeEvent.link}>
                  <span>Abrir página do evento</span>
                  <ExternalIcon />
                </ExternalLink>
                <button
                  type="button"
                  className="sc-btn sc-btn--outline"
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

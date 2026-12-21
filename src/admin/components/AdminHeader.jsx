import awsLogoDark from '../../assets/AWS_WHT.png'
import awsLogoLight from '../../assets/AWS_BLK.png'
import { BuilderMosaicIcon, MoonIcon, SunIcon } from '../../components/Icons'
import { LogoutIcon, PlusIcon } from './AdminIcons'

export default function AdminHeader({
  theme,
  onToggleTheme,
  userEmail,
  isAdmin,
  isMockMode,
  activeView,
  onNavigate,
  onSignOut,
}) {
  return (
    <>
      <div className="sc-spectrum-bar" aria-hidden="true" />
      <header className="sc-header">
        <div className="sc-container sc-header-inner ed-header-inner">
          <button
            type="button"
            className="sc-brand ed-brand-btn"
            onClick={() => onNavigate('/admin/emails')}
            aria-label="AWS StudentClub GO — Painel de E-mails"
          >
            <img
              src={theme === 'dark' ? awsLogoDark : awsLogoLight}
              alt="AWS"
              className="sc-aws-logo"
            />
            <BuilderMosaicIcon className="sc-mosaic" />
            <span className="sc-wordmark">
              StudentClub GO <span className="ed-wordmark-sep">/</span>{' '}
              <span className="ed-wordmark-accent">E-mails</span>
            </span>
          </button>

          {userEmail && isAdmin && (
            <nav className="ed-nav" aria-label="Navegação do painel">
              <button
                type="button"
                className={`ed-nav-link ${activeView === 'list' ? 'ed-nav-link--active' : ''}`}
                onClick={() => onNavigate('/admin/emails')}
              >
                Campanhas
              </button>
              <button
                type="button"
                className={`ed-nav-link ${activeView === 'new' ? 'ed-nav-link--active' : ''}`}
                onClick={() => onNavigate('/admin/emails/nova')}
              >
                <PlusIcon />
                Nova campanha
              </button>
            </nav>
          )}

          <div className="sc-header-controls ed-header-right">
            {isMockMode && (
              <span
                className="sc-badge sc-badge--orange ed-mock-badge"
                title="Disparos e histórico estão operando em modo simulado"
              >
                MODO SIMULADO
              </span>
            )}

            <a href="/" className="ed-site-link">
              Site público
            </a>

            {userEmail && (
              <div className="ed-user-chip" title={userEmail}>
                <span className="ed-user-dot" aria-hidden="true" />
                <span className="ed-user-email">{userEmail}</span>
              </div>
            )}

            <button
              type="button"
              className="sc-icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            {userEmail && (
              <button
                type="button"
                className="sc-btn sc-btn--outline ed-logout-btn"
                onClick={onSignOut}
                title="Sair da conta"
              >
                <LogoutIcon />
                <span>Sair</span>
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  )
}

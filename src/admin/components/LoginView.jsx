import { useState } from 'react'
import { BuilderTileCluster } from '../../components/Icons'
import { mockBackend } from '../lib/mockBackend'
import { AlertIcon, LockIcon, LogoutIcon } from './AdminIcons'

export default function LoginView({
  onLogin,
  onSignOut,
  isMockMode,
  configMissing,
  unauthorizedUser,
  authError,
}) {
  const [email, setEmail] = useState(isMockMode ? mockBackend.demoHintEmails[0] : '')
  const [password, setPassword] = useState(isMockMode ? 'cloudclub-demo' : '')
  const [submitting, setSubmitting] = useState(false)
  const [localError, setLocalError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLocalError('')
    setSubmitting(true)
    try {
      await onLogin(email, password)
    } catch (err) {
      setLocalError(err?.message || 'Não foi possível entrar.')
    } finally {
      setSubmitting(false)
    }
  }

  const displayError = localError || authError

  return (
    <main className="ed-login-page">
      <div className="sc-container ed-login-layout">
        <section className="ed-login-panel">
          <div className="sc-frame-spectrum" aria-hidden="true" />
          <div className="ed-login-content">
            <div className="ed-login-head">
              <span className="sc-kicker sc-kicker--purple">Acesso restrito // Admin</span>
              <h1>Painel de Disparo de E-mails</h1>
              <p>
                Autentique-se com sua conta autorizada no Supabase para criar campanhas, importar
                destinatários e acompanhar a fila de envio do AWS StudentClub GO.
              </p>
            </div>

            {configMissing && !isMockMode ? (
              <div className="ed-alert ed-alert--orange" role="alert">
                <AlertIcon />
                <div>
                  <strong>Configuração do Supabase pendente</strong>
                  <p>
                    Defina <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> no
                    ambiente da Vercel (ou ative <code>VITE_MOCK_MODE=true</code> para homologação
                    simulada).
                  </p>
                </div>
              </div>
            ) : unauthorizedUser ? (
              <div className="ed-unauthorized-box">
                <div className="ed-alert ed-alert--orange" role="alert">
                  <AlertIcon />
                  <div>
                    <strong>E-mail fora da allowlist de disparos</strong>
                    <p>
                      A conta <code>{unauthorizedUser.email}</code> autenticou no Supabase, mas não
                      está cadastrada em <code>public.email_admins</code>. Peça ao responsável pela
                      conta do Supabase para liberar o seu e-mail.
                    </p>
                  </div>
                </div>

                <div className="ed-login-actions">
                  <button type="button" className="sc-btn sc-btn--primary" onClick={onSignOut}>
                    <LogoutIcon />
                    Entrar com outra conta
                  </button>
                  <a href="/" className="sc-btn sc-btn--outline">
                    Voltar ao site
                  </a>
                </div>
              </div>
            ) : (
              <form className="ed-form" onSubmit={handleSubmit} noValidate>
                {isMockMode && (
                  <div className="ed-alert ed-alert--blue">
                    <LockIcon />
                    <div>
                      <strong>Modo simulado ativo</strong>
                      <p>
                        Use <code>{mockBackend.demoHintEmails[0]}</code> (autorizado) ou outro
                        e-mail qualquer (ex.: <code>convidado@exemplo.com</code>) para testar o
                        bloqueio da allowlist.
                      </p>
                    </div>
                  </div>
                )}

                {displayError && (
                  <div className="ed-alert ed-alert--orange" role="alert">
                    <AlertIcon />
                    <div>
                      <strong>Falha na autenticação</strong>
                      <p>{displayError}</p>
                    </div>
                  </div>
                )}

                <div className="ed-field">
                  <label htmlFor="ed-login-email">E-mail autorizado</label>
                  <input
                    id="ed-login-email"
                    type="email"
                    className="ed-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="organizador@dominio.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="ed-field">
                  <label htmlFor="ed-login-password">Senha</label>
                  <input
                    id="ed-login-password"
                    type="password"
                    className="ed-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                  />
                </div>

                <div className="ed-login-actions">
                  <button
                    type="submit"
                    className="sc-btn sc-btn--primary ed-btn-full"
                    disabled={submitting}
                  >
                    <LockIcon />
                    {submitting ? 'Verificando credenciais...' : 'Entrar no painel'}
                  </button>
                </div>

                <p className="ed-login-footnote">
                  Cadastro público desabilitado. Novos operadores precisam ser convidados no
                  Supabase Auth e incluídos em <code>email_admins</code>.
                </p>
              </form>
            )}
          </div>
        </section>

        <aside className="ed-login-aside" aria-label="Informações operacionais">
          <BuilderTileCluster variant="mini" />
          <span className="sc-kicker sc-kicker--blue">Arquitetura de disparo</span>
          <h2>Fila segura via serverless</h2>
          <ul className="ed-spec-list">
            <li>
              <strong>Zero segredos no navegador</strong>
              <span>O token do Google Apps Script existe apenas nas variáveis do servidor.</span>
            </li>
            <li>
              <strong>Envio em lotes controlados</strong>
              <span>Até 100 e-mails a cada 5 min respeitando a cota diária do Google.</span>
            </li>
            <li>
              <strong>Histórico compartilhado</strong>
              <span>Campanhas e status sincronizados no Supabase com RLS por allowlist.</span>
            </li>
          </ul>
        </aside>
      </div>
    </main>
  )
}

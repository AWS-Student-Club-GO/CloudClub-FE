import { useCallback, useEffect, useMemo, useState } from 'react'
import '../App.css'
import './EmailDashboard.css'
import AdminHeader from './components/AdminHeader'
import CampaignComposerView from './components/CampaignComposerView'
import CampaignDetailView from './components/CampaignDetailView'
import CampaignListView from './components/CampaignListView'
import LoginView from './components/LoginView'
import { emailService } from './lib/emailService'
import { isFullMockMode, supabase } from './lib/supabase'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('studentclub-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

function parseAdminRoute(pathname) {
  const clean = pathname.replace(/\/+$/, '')
  if (clean === '/admin/emails/nova') {
    return { view: 'new', campaignId: null }
  }
  if (clean.startsWith('/admin/emails/')) {
    const id = decodeURIComponent(clean.slice('/admin/emails/'.length))
    if (id) return { view: 'detail', campaignId: id }
  }
  return { view: 'list', campaignId: null }
}

export default function EmailDashboard() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [pathname, setPathname] = useState(() => window.location.pathname)

  const [authLoading, setAuthLoading] = useState(true)
  const [sessionState, setSessionState] = useState({
    user: null,
    isAdmin: false,
    configMissing: false,
  })
  const [authError, setAuthError] = useState('')
  const [serverMockMode, setServerMockMode] = useState(isFullMockMode)

  const [campaigns, setCampaigns] = useState([])
  const [campaignsLoading, setCampaignsLoading] = useState(false)
  const [campaignsError, setCampaignsError] = useState('')
  const [duplicateDraft, setDuplicateDraft] = useState(null)

  const route = useMemo(() => parseAdminRoute(pathname), [pathname])
  const effectiveMockMode = isFullMockMode || serverMockMode

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.title = 'Painel de E-mails · AWS StudentClub GO'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#080808' : '#ffffff')
    try {
      localStorage.setItem('studentclub-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setPathname(nextPath)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const loadCampaigns = useCallback(async () => {
    setCampaignsLoading(true)
    setCampaignsError('')
    try {
      const list = await emailService.listCampaigns()
      setCampaigns(list)
    } catch (err) {
      setCampaignsError(err?.message || 'Erro ao carregar campanhas.')
    } finally {
      setCampaignsLoading(false)
    }
  }, [])

  useEffect(() => {
    let mounted = true

    async function bootstrap() {
      try {
        const [session, backendStatus] = await Promise.all([
          emailService.getSessionState(),
          emailService.getBackendStatus(),
        ])
        if (!mounted) return
        setSessionState(session)
        setServerMockMode(backendStatus.mode === 'mock')

        if (session.user && session.isAdmin) {
          const list = await emailService.listCampaigns()
          if (mounted) {
            setCampaigns(list)
            setCampaignsError('')
          }
        }
      } catch (err) {
        if (!mounted) return
        setAuthError(err?.message || 'Erro ao inicializar sessão.')
      } finally {
        if (mounted) setAuthLoading(false)
      }
    }

    bootstrap()

    if (!isFullMockMode && supabase) {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (!nextSession) {
          setSessionState({ user: null, isAdmin: false, configMissing: false })
          setCampaigns([])
        }
      })
      return () => {
        mounted = false
        subscription.unsubscribe()
      }
    }

    return () => {
      mounted = false
    }
  }, [])

  const handleLogin = async (email, password) => {
    setAuthError('')
    const next = await emailService.signIn(email, password)
    if (next.user && next.isAdmin) {
      setCampaignsLoading(true)
      try {
        const list = await emailService.listCampaigns()
        setCampaigns(list)
        setCampaignsError('')
      } catch (err) {
        setCampaignsError(err?.message || 'Erro ao carregar campanhas.')
      } finally {
        setCampaignsLoading(false)
      }
    }
    setSessionState(next)
  }

  const handleSignOut = async () => {
    await emailService.signOut()
    setSessionState({ user: null, isAdmin: false, configMissing: false })
    setCampaigns([])
    setDuplicateDraft(null)
    navigate('/admin/emails')
  }

  const upsertCampaignLocal = useCallback((campaignRow) => {
    if (!campaignRow?.campaign_id) return
    setCampaigns((prev) => {
      const exists = prev.some((c) => c.campaign_id === campaignRow.campaign_id)
      if (!exists) return [campaignRow, ...prev]
      return prev.map((c) => (c.campaign_id === campaignRow.campaign_id ? campaignRow : c))
    })
  }, [])

  const handleSendCampaign = async (payload) => {
    const result = await emailService.sendCampaign(payload)
    if (result.campaign) {
      upsertCampaignLocal(result.campaign)
    } else {
      await loadCampaigns()
    }
    return result
  }

  const handleRefreshStatus = useCallback(
    async (campaignId) => {
      const result = await emailService.fetchCampaignStatus(campaignId)
      if (result.campaign) {
        upsertCampaignLocal(result.campaign)
      } else if (result.status) {
        setCampaigns((prev) =>
          prev.map((c) =>
            c.campaign_id === campaignId
              ? {
                  ...c,
                  status_pendente: result.status.pendente,
                  status_enviando: result.status.enviando,
                  status_enviado: result.status.enviado,
                  status_erro: result.status.erro,
                  last_status_at: new Date().toISOString(),
                }
              : c,
          ),
        )
      }
      return result
    },
    [upsertCampaignLocal],
  )

  const handleImportById = async (campaignId) => {
    const result = await emailService.fetchCampaignStatus(campaignId, {
      registerIfMissing: true,
    })
    if (result.campaign) {
      upsertCampaignLocal(result.campaign)
    } else {
      await loadCampaigns()
    }
    navigate(`/admin/emails/${encodeURIComponent(campaignId)}`)
  }

  const handleDuplicate = (campaign) => {
    setDuplicateDraft({
      tipo: campaign.tipo,
      remetente: campaign.remetente,
      titulo: campaign.titulo,
      descricao: campaign.descricao,
      botao_texto: campaign.botao_texto || '',
      botao_url: campaign.botao_url || '',
    })
    navigate('/admin/emails/nova')
  }

  const activeCampaign = useMemo(() => {
    if (route.view !== 'detail' || !route.campaignId) return null
    return campaigns.find((c) => c.campaign_id === route.campaignId) || null
  }, [route, campaigns])

  const isAuthenticatedAdmin = Boolean(sessionState.user && sessionState.isAdmin)

  return (
    <div className="sc-shell ed-shell">
      <AdminHeader
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        userEmail={sessionState.user?.email || ''}
        isAdmin={sessionState.isAdmin}
        isMockMode={effectiveMockMode}
        activeView={route.view}
        onNavigate={(path) => {
          if (path === '/admin/emails/nova') setDuplicateDraft(null)
          navigate(path)
        }}
        onSignOut={handleSignOut}
      />

      {authLoading ? (
        <main className="ed-main">
          <div className="sc-container">
            <div className="ed-empty-box">
              <p className="sc-mono-muted">Verificando sessão e permissões...</p>
            </div>
          </div>
        </main>
      ) : !isAuthenticatedAdmin ? (
        <LoginView
          onLogin={handleLogin}
          onSignOut={handleSignOut}
          isMockMode={effectiveMockMode}
          configMissing={sessionState.configMissing}
          unauthorizedUser={sessionState.user && !sessionState.isAdmin ? sessionState.user : null}
          authError={authError}
        />
      ) : route.view === 'new' ? (
        <CampaignComposerView
          key={duplicateDraft ? `dup-${duplicateDraft.titulo}` : 'fresh'}
          initialDraft={duplicateDraft}
          onBack={() => {
            setDuplicateDraft(null)
            navigate('/admin/emails')
          }}
          onSendCampaign={handleSendCampaign}
          onCampaignSent={(id) => {
            setDuplicateDraft(null)
            navigate(`/admin/emails/${encodeURIComponent(id)}`)
          }}
          isMockMode={effectiveMockMode}
        />
      ) : route.view === 'detail' ? (
        <CampaignDetailView
          campaignId={route.campaignId}
          campaign={activeCampaign}
          loading={campaignsLoading}
          onBack={() => navigate('/admin/emails')}
          onRefreshStatus={handleRefreshStatus}
          onDuplicate={handleDuplicate}
          isMockMode={effectiveMockMode}
        />
      ) : (
        <CampaignListView
          campaigns={campaigns}
          loading={campaignsLoading}
          error={campaignsError}
          onReload={loadCampaigns}
          onNewCampaign={() => {
            setDuplicateDraft(null)
            navigate('/admin/emails/nova')
          }}
          onOpenCampaign={(id) => navigate(`/admin/emails/${encodeURIComponent(id)}`)}
          onImportById={handleImportById}
          isMockMode={effectiveMockMode}
        />
      )}
    </div>
  )
}

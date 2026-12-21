import { useMemo, useState } from 'react'
import { ArrowRightIcon, CloseIcon } from '../../components/Icons'
import { CAMPAIGN_TYPES, formatDateTime, getCampaignLifecycle } from '../lib/recipients'
import { AlertIcon, PlusIcon, RefreshIcon, SearchIcon } from './AdminIcons'

const TYPE_LABEL_MAP = Object.fromEntries(CAMPAIGN_TYPES.map((t) => [t.value, t]))

export default function CampaignListView({
  campaigns,
  loading,
  error,
  onReload,
  onNewCampaign,
  onOpenCampaign,
  onImportById,
  isMockMode,
}) {
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [importModalOpen, setImportModalOpen] = useState(false)
  const [importIdInput, setImportIdInput] = useState('')
  const [importing, setImporting] = useState(false)
  const [importError, setImportError] = useState('')

  const totals = useMemo(() => {
    return campaigns.reduce(
      (acc, c) => {
        acc.campaigns += 1
        acc.sent += Number(c.status_enviado) || 0
        acc.queued += (Number(c.status_pendente) || 0) + (Number(c.status_enviando) || 0)
        acc.errors += Number(c.status_erro) || 0
        return acc
      },
      { campaigns: 0, sent: 0, queued: 0, errors: 0 },
    )
  }, [campaigns])

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return campaigns.filter((c) => {
      const lifecycle = getCampaignLifecycle(c)
      if (statusFilter === 'running' && !lifecycle.inProgress) return false
      if (statusFilter === 'done' && lifecycle.key !== 'done') return false
      if (statusFilter === 'error' && (Number(c.status_erro) || 0) === 0) return false
      if (typeFilter !== 'all' && c.tipo !== typeFilter) return false
      if (q) {
        const hay = `${c.titulo || ''} ${c.campaign_id || ''} ${c.created_by_email || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [campaigns, statusFilter, typeFilter, searchQuery])

  const handleImportSubmit = async (event) => {
    event.preventDefault()
    const cleanId = importIdInput.trim()
    if (!cleanId) {
      setImportError('Informe o campaign_id para consultar.')
      return
    }
    setImportError('')
    setImporting(true)
    try {
      await onImportById(cleanId)
      setImportIdInput('')
      setImportModalOpen(false)
    } catch (err) {
      setImportError(err?.message || 'Não foi possível consultar essa campanha.')
    } finally {
      setImporting(false)
    }
  }

  return (
    <main className="ed-main">
      <div className="sc-container">
        <div className="ed-page-head">
          <div>
            <span className="sc-kicker sc-kicker--blue">
              Histórico compartilhado // {isMockMode ? 'Simulado' : 'Supabase'}
            </span>
            <h1>Campanhas de E-mail</h1>
            <p className="ed-page-sub">
              Acompanhe os disparos enfileirados no Apps Script e o progresso de cada lote em tempo
              real.
            </p>
          </div>
          <div className="ed-page-actions">
            <button
              type="button"
              className="sc-btn sc-btn--outline"
              onClick={() => {
                setImportError('')
                setImportModalOpen(true)
              }}
            >
              <SearchIcon />
              Consultar por ID
            </button>
            <button type="button" className="sc-btn sc-btn--outline" onClick={onReload} disabled={loading}>
              <RefreshIcon />
              Atualizar
            </button>
            <button type="button" className="sc-btn sc-btn--primary" onClick={onNewCampaign}>
              <PlusIcon />
              Nova campanha
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <section className="ed-kpi-grid" aria-label="Resumo geral de disparos">
          <div className="ed-kpi-card ed-kpi-card--purple">
            <span className="ed-kpi-label">Campanhas registradas</span>
            <strong className="ed-kpi-value">{totals.campaigns.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Salvas no histórico do painel</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--green">
            <span className="ed-kpi-label">E-mails enviados</span>
            <strong className="ed-kpi-value">{totals.sent.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Entregas confirmadas pela fila</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--blue">
            <span className="ed-kpi-label">Na fila agora</span>
            <strong className="ed-kpi-value">{totals.queued.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Pendentes + em envio (lotes de 100 / 5 min)</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--orange">
            <span className="ed-kpi-label">Falhas de envio</span>
            <strong className="ed-kpi-value">{totals.errors.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Reportadas no status das campanhas</span>
          </div>
        </section>

        {/* Filters toolbar */}
        <section className="ed-toolbar" aria-label="Filtros do histórico">
          <div className="sc-segmented" role="group" aria-label="Filtrar por status">
            {[
              { id: 'all', label: 'Todas' },
              { id: 'running', label: 'Em andamento' },
              { id: 'done', label: 'Concluídas' },
              { id: 'error', label: 'Com erro' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sc-segmented-btn ${statusFilter === item.id ? 'sc-segmented-btn--active' : ''}`}
                onClick={() => setStatusFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="ed-toolbar-right">
            <select
              className="ed-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filtrar por tipo"
            >
              <option value="all">Todos os tipos</option>
              {CAMPAIGN_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>

            <div className="ed-search-wrap">
              <SearchIcon />
              <input
                type="search"
                className="ed-input ed-input--search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar título, campaign_id ou autor..."
                aria-label="Buscar campanhas"
              />
            </div>
          </div>
        </section>

        {error && (
          <div className="ed-alert ed-alert--orange" role="alert">
            <AlertIcon />
            <div>
              <strong>Erro ao carregar campanhas</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Campaign List */}
        {loading && campaigns.length === 0 ? (
          <div className="ed-empty-box">
            <p className="sc-mono-muted">Carregando histórico de campanhas...</p>
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="ed-empty-box">
            <span className="sc-kicker sc-kicker--purple">Nenhuma campanha encontrada</span>
            <h2>{campaigns.length === 0 ? 'Ainda não há campanhas registradas' : 'Nenhum resultado para o filtro atual'}</h2>
            <p>
              {campaigns.length === 0
                ? 'Crie sua primeira campanha de e-mail em massa ou consulte um campaign_id já disparado.'
                : 'Tente limpar a busca ou alterar o filtro de status/tipo.'}
            </p>
            <div className="ed-empty-actions">
              {campaigns.length === 0 ? (
                <button type="button" className="sc-btn sc-btn--primary" onClick={onNewCampaign}>
                  <PlusIcon />
                  Criar primeira campanha
                </button>
              ) : (
                <button
                  type="button"
                  className="sc-btn sc-btn--outline"
                  onClick={() => {
                    setStatusFilter('all')
                    setTypeFilter('all')
                    setSearchQuery('')
                  }}
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="ed-campaign-list">
            {filteredCampaigns.map((campaign) => {
              const lifecycle = getCampaignLifecycle(campaign)
              const typeMeta = TYPE_LABEL_MAP[campaign.tipo] || CAMPAIGN_TYPES[0]
              const total = lifecycle.total || 1
              const sentPct = Math.min(100, Math.round(((campaign.status_enviado || 0) / total) * 100))
              const sendingPct = Math.min(
                100 - sentPct,
                Math.round(((campaign.status_enviando || 0) / total) * 100),
              )
              const errPct = Math.min(
                100 - sentPct - sendingPct,
                Math.round(((campaign.status_erro || 0) / total) * 100),
              )

              return (
                <article
                  key={campaign.campaign_id}
                  className="ed-campaign-row"
                  onClick={() => onOpenCampaign(campaign.campaign_id)}
                >
                  <div className="ed-campaign-row-main">
                    <div className="ed-campaign-row-top">
                      <span className={`sc-tag sc-tag--${typeMeta.accent}`}>
                        {typeMeta.label.toUpperCase()}
                      </span>
                      <span className={`sc-badge sc-badge--${lifecycle.accent}`}>
                        {lifecycle.label}
                      </span>
                      <code className="ed-code-pill">{campaign.campaign_id}</code>
                    </div>

                    <h2 className="ed-campaign-row-title">{campaign.titulo}</h2>

                    <div className="ed-campaign-row-meta">
                      <span>De: {campaign.remetente}</span>
                      <span>•</span>
                      <span>Por: {campaign.created_by_email}</span>
                      <span>•</span>
                      <span>Criada em {formatDateTime(campaign.created_at)}</span>
                    </div>
                  </div>

                  <div className="ed-campaign-row-progress">
                    <div className="ed-progress-stats">
                      <strong>
                        {(campaign.status_enviado || 0).toLocaleString('pt-BR')} /{' '}
                        {lifecycle.total.toLocaleString('pt-BR')}
                      </strong>
                      <span className="sc-mono-muted">
                        {sentPct}% enviados
                        {(campaign.status_erro || 0) > 0 ? ` · ${campaign.status_erro} erro(s)` : ''}
                      </span>
                    </div>
                    <div className="ed-progress-track" aria-hidden="true">
                      <div className="ed-progress-seg ed-progress-seg--green" style={{ width: `${sentPct}%` }} />
                      <div className="ed-progress-seg ed-progress-seg--blue" style={{ width: `${sendingPct}%` }} />
                      <div className="ed-progress-seg ed-progress-seg--orange" style={{ width: `${errPct}%` }} />
                    </div>
                    <span className="ed-progress-sync">
                      Último status: {formatDateTime(campaign.last_status_at)}
                    </span>
                  </div>

                  <div className="ed-campaign-row-cta">
                    <button
                      type="button"
                      className="sc-btn sc-btn--outline ed-row-open-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        onOpenCampaign(campaign.campaign_id)
                      }}
                    >
                      Acompanhar
                      <ArrowRightIcon />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* Modal Consultar por ID */}
      {importModalOpen && (
        <div
          className="sc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ed-import-modal-title"
          onClick={() => !importing && setImportModalOpen(false)}
        >
          <div className="sc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sc-modal-bar">
              <span className="sc-modal-code">
                ACAO // <span>STATUS POR ID</span>
              </span>
              <button
                type="button"
                className="sc-icon-btn"
                onClick={() => !importing && setImportModalOpen(false)}
                aria-label="Fechar modal"
              >
                <CloseIcon />
              </button>
            </div>
            <form className="sc-modal-body" onSubmit={handleImportSubmit}>
              <h2 id="ed-import-modal-title">Consultar campanha existente</h2>
              <p className="sc-modal-desc">
                Como a API do Apps Script não lista campanhas, informe o <code>campaign_id</code>{' '}
                para consultar o status ao vivo e salvá-lo no histórico do Supabase.
              </p>

              {importError && (
                <div className="ed-alert ed-alert--orange" role="alert">
                  <AlertIcon />
                  <div>
                    <p>{importError}</p>
                  </div>
                </div>
              )}

              <div className="ed-field">
                <label htmlFor="ed-import-campaign-id">ID da campanha (campaign_id)</label>
                <input
                  id="ed-import-campaign-id"
                  type="text"
                  className="ed-input"
                  value={importIdInput}
                  onChange={(e) => setImportIdInput(e.target.value)}
                  placeholder="ex.: camp-20261221-a1b2c3d4"
                  autoFocus
                  required
                />
              </div>

              <div className="sc-modal-actions">
                <button type="submit" className="sc-btn sc-btn--primary" disabled={importing}>
                  <SearchIcon />
                  {importing ? 'Consultando API...' : 'Consultar e acompanhar'}
                </button>
                <button
                  type="button"
                  className="sc-btn sc-btn--outline"
                  onClick={() => setImportModalOpen(false)}
                  disabled={importing}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}

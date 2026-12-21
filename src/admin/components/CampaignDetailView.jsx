import { useCallback, useEffect, useRef, useState } from 'react'
import { ClockIcon } from '../../components/Icons'
import { CAMPAIGN_TYPES, formatDateTime, getCampaignLifecycle } from '../lib/recipients'
import {
  AlertIcon,
  ArrowLeftIcon,
  CheckIcon,
  CopyIcon,
  DuplicateIcon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
} from './AdminIcons'
import EmailPreviewCard from './EmailPreviewCard'

const POLL_INTERVAL_MS = 30_000
const MOCK_POLL_INTERVAL_MS = 6_000

export default function CampaignDetailView({
  campaignId,
  campaign,
  loading,
  onBack,
  onRefreshStatus,
  onDuplicate,
  isMockMode,
}) {
  const [syncing, setSyncing] = useState(false)
  const [syncError, setSyncError] = useState('')
  const [autoPoll, setAutoPoll] = useState(true)
  const [copiedId, setCopiedId] = useState(false)

  const lifecycle = getCampaignLifecycle(campaign)
  const shouldPoll = Boolean(campaign && autoPoll && lifecycle.inProgress)
  const pollMs = isMockMode ? MOCK_POLL_INTERVAL_MS : POLL_INTERVAL_MS

  const refreshInFlightRef = useRef(false)

  const handleSync = useCallback(async () => {
    if (!campaignId || refreshInFlightRef.current) return
    refreshInFlightRef.current = true
    setSyncing(true)
    setSyncError('')
    try {
      await onRefreshStatus(campaignId)
    } catch (err) {
      setSyncError(err?.message || 'Não foi possível atualizar o status da campanha.')
    } finally {
      refreshInFlightRef.current = false
      setSyncing(false)
    }
  }, [campaignId, onRefreshStatus])

  // Consulta inicial ao abrir uma campanha ainda em andamento
  useEffect(() => {
    if (!campaign || !lifecycle.inProgress) return undefined
    let cancelled = false

    async function initialSync() {
      if (refreshInFlightRef.current) return
      refreshInFlightRef.current = true
      try {
        await onRefreshStatus(campaign.campaign_id)
        if (!cancelled) setSyncError('')
      } catch (err) {
        if (!cancelled) {
          setSyncError(err?.message || 'Não foi possível atualizar o status da campanha.')
        }
      } finally {
        refreshInFlightRef.current = false
      }
    }

    initialSync()
    return () => {
      cancelled = true
    }
    // Executa apenas quando troca o campaignId carregado
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campaign?.campaign_id])

  // Polling periódico enquanto houver pendente ou enviando (pausa em aba oculta)
  useEffect(() => {
    if (!shouldPoll) return undefined
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        handleSync()
      }
    }, pollMs)
    return () => clearInterval(timer)
  }, [shouldPoll, pollMs, handleSync])

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(campaignId)
      setCopiedId(true)
      setTimeout(() => setCopiedId(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  if (loading && !campaign) {
    return (
      <main className="ed-main">
        <div className="sc-container">
          <div className="ed-empty-box">
            <p className="sc-mono-muted">Carregando detalhes da campanha...</p>
          </div>
        </div>
      </main>
    )
  }

  if (!campaign) {
    return (
      <main className="ed-main">
        <div className="sc-container">
          <div className="ed-empty-box">
            <span className="sc-kicker sc-kicker--orange">Não encontrada</span>
            <h2>Campanha não encontrada no histórico</h2>
            <p>
              O identificador <code>{campaignId}</code> não está registrado no histórico. Você pode
              voltar e usar &ldquo;Consultar por ID&rdquo; para importá-la da API.
            </p>
            <div className="ed-empty-actions">
              <button type="button" className="sc-btn sc-btn--primary" onClick={onBack}>
                <ArrowLeftIcon />
                Voltar às campanhas
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const pendente = Number(campaign.status_pendente) || 0
  const enviando = Number(campaign.status_enviando) || 0
  const enviado = Number(campaign.status_enviado) || 0
  const erro = Number(campaign.status_erro) || 0
  const total = Math.max(lifecycle.total, 1)

  const sentPct = Math.min(100, Math.round((enviado / total) * 100))
  const sendingPct = Math.min(100 - sentPct, Math.round((enviando / total) * 100))
  const errPct = Math.min(100 - sentPct - sendingPct, Math.round((erro / total) * 100))
  const donePct = Math.min(100, Math.round(((enviado + erro) / total) * 100))

  const typeMeta = CAMPAIGN_TYPES.find((t) => t.value === campaign.tipo) || CAMPAIGN_TYPES[0]
  const invalidos = Array.isArray(campaign.invalidos) ? campaign.invalidos : []

  return (
    <main className="ed-main">
      <div className="sc-container">
        <div className="ed-page-head">
          <div>
            <button type="button" className="ed-back-link" onClick={onBack}>
              <ArrowLeftIcon />
              Voltar às campanhas
            </button>
            <div className="ed-detail-badges">
              <span className={`sc-tag sc-tag--${typeMeta.accent}`}>
                {typeMeta.label.toUpperCase()}
              </span>
              <span className={`sc-badge sc-badge--${lifecycle.accent}`}>{lifecycle.label}</span>
              <button type="button" className="ed-code-copy-btn" onClick={handleCopyId}>
                <code>{campaign.campaign_id}</code>
                {copiedId ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
            <h1>{campaign.titulo}</h1>
            <p className="ed-page-sub">
              Remetente: <strong>{campaign.remetente}</strong> · Disparada por{' '}
              <strong>{campaign.created_by_email}</strong> em {formatDateTime(campaign.created_at)}
            </p>
          </div>

          <div className="ed-page-actions">
            {lifecycle.inProgress && (
              <button
                type="button"
                className="sc-btn sc-btn--outline"
                onClick={() => setAutoPoll((prev) => !prev)}
              >
                {autoPoll ? <PauseIcon /> : <PlayIcon />}
                {autoPoll ? `Auto (${Math.round(pollMs / 1000)}s)` : 'Retomar auto'}
              </button>
            )}
            <button
              type="button"
              className="sc-btn sc-btn--outline"
              onClick={handleSync}
              disabled={syncing}
            >
              <RefreshIcon className={syncing ? 'ed-spin' : ''} />
              {syncing ? 'Consultando...' : 'Atualizar agora'}
            </button>
            <button
              type="button"
              className="sc-btn sc-btn--primary"
              onClick={() => onDuplicate(campaign)}
            >
              <DuplicateIcon />
              Duplicar campanha
            </button>
          </div>
        </div>

        {syncError && (
          <div className="ed-alert ed-alert--orange" role="alert">
            <AlertIcon />
            <div>
              <strong>Falha ao consultar status na API</strong>
              <p>{syncError}</p>
            </div>
          </div>
        )}

        {/* 4 Status Cards */}
        <section className="ed-kpi-grid" aria-label="Status da fila da campanha">
          <div className="ed-kpi-card ed-kpi-card--neutral">
            <span className="ed-kpi-label">Pendente</span>
            <strong className="ed-kpi-value">{pendente.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Aguardando próximo lote (100 / 5 min)</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--blue">
            <span className="ed-kpi-label">Enviando</span>
            <strong className="ed-kpi-value">{enviando.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Em processamento pelo Apps Script</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--green">
            <span className="ed-kpi-label">Enviado</span>
            <strong className="ed-kpi-value">{enviado.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">{sentPct}% do total enfileirado</span>
          </div>
          <div className="ed-kpi-card ed-kpi-card--orange">
            <span className="ed-kpi-label">Erro</span>
            <strong className="ed-kpi-value">{erro.toLocaleString('pt-BR')}</strong>
            <span className="ed-kpi-hint">Falhas registradas no envio</span>
          </div>
        </section>

        {/* Progress Bar Card */}
        <section className="ed-card ed-progress-card">
          <div className="ed-progress-card-top">
            <div>
              <span className="sc-kicker sc-kicker--green">Progresso de entrega</span>
              <h2>
                {donePct}% processado ({(enviado + erro).toLocaleString('pt-BR')} de{' '}
                {lifecycle.total.toLocaleString('pt-BR')})
              </h2>
            </div>
            <div className="ed-sync-meta">
              <ClockIcon />
              <span>Última sincronização: {formatDateTime(campaign.last_status_at)}</span>
            </div>
          </div>

          <div className="ed-progress-track ed-progress-track--lg" aria-hidden="true">
            <div className="ed-progress-seg ed-progress-seg--green" style={{ width: `${sentPct}%` }} />
            <div className="ed-progress-seg ed-progress-seg--blue" style={{ width: `${sendingPct}%` }} />
            <div className="ed-progress-seg ed-progress-seg--orange" style={{ width: `${errPct}%` }} />
          </div>

          <div className="ed-progress-legend">
            <span>
              <i className="ed-dot ed-dot--green" /> Enviado ({enviado})
            </span>
            <span>
              <i className="ed-dot ed-dot--blue" /> Enviando ({enviando})
            </span>
            <span>
              <i className="ed-dot ed-dot--orange" /> Erro ({erro})
            </span>
            <span>
              <i className="ed-dot ed-dot--muted" /> Pendente ({pendente})
            </span>
          </div>
        </section>

        {/* Bottom 2-column details */}
        <div className="ed-detail-grid">
          <section className="ed-card">
            <div className="ed-card-head">
              <span className="sc-kicker sc-kicker--purple">Metadados da campanha</span>
              <span className="sc-mono-muted">Registro salvo</span>
            </div>
            <div className="ed-card-body">
              <dl className="sc-modal-meta">
                <div>
                  <dt>Campaign ID</dt>
                  <dd>
                    <code>{campaign.campaign_id}</code>
                  </dd>
                </div>
                <div>
                  <dt>Enfileirados</dt>
                  <dd>{(campaign.enfileirados || 0).toLocaleString('pt-BR')}</dd>
                </div>
                <div>
                  <dt>Enviados na req.</dt>
                  <dd>{(campaign.total_destinatarios || 0).toLocaleString('pt-BR')}</dd>
                </div>
                <div>
                  <dt>Inválidos API</dt>
                  <dd>{invalidos.length}</dd>
                </div>
                <div>
                  <dt>Botão CTA</dt>
                  <dd>
                    {campaign.botao_url ? (
                      <a
                        href={campaign.botao_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ed-link"
                      >
                        {campaign.botao_texto || 'Abrir link'} ({campaign.botao_url})
                      </a>
                    ) : (
                      'Não configurado'
                    )}
                  </dd>
                </div>
              </dl>

              {invalidos.length > 0 && (
                <div className="ed-invalid-panel">
                  <div className="ed-invalid-header">
                    <strong>Destinatários descartados pela API ({invalidos.length})</strong>
                  </div>
                  <ul className="ed-invalid-list">
                    {invalidos.map((item, idx) => (
                      <li key={`${item}-${idx}`}>
                        <code>{typeof item === 'string' ? item : JSON.stringify(item)}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          <EmailPreviewCard
            tipo={campaign.tipo}
            remetente={campaign.remetente}
            titulo={campaign.titulo}
            descricao={campaign.descricao}
            botao={
              campaign.botao_url
                ? { texto: campaign.botao_texto, url: campaign.botao_url }
                : null
            }
            previewName="{{nome}}"
            readOnly
          />
        </div>
      </div>
    </main>
  )
}

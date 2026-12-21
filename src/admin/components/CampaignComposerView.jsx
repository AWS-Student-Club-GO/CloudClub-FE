import { useMemo, useRef, useState } from 'react'
import { CloseIcon } from '../../components/Icons'
import {
  BATCH_INTERVAL_MINUTES,
  BATCH_SIZE,
  buildSampleCsv,
  CAMPAIGN_TYPES,
  estimateDelivery,
  generateCampaignId,
  GMAIL_DAILY_QUOTA,
  isValidHttpsUrl,
  MAX_DESCRIPTION_LENGTH,
  MAX_RECIPIENTS,
  MAX_TITLE_LENGTH,
  parseRecipientsInput,
  WORKSPACE_DAILY_QUOTA,
} from '../lib/recipients'
import {
  AlertIcon,
  ArrowLeftIcon,
  CheckIcon,
  CopyIcon,
  SendIcon,
  UploadIcon,
} from './AdminIcons'
import EmailPreviewCard from './EmailPreviewCard'

const PREVIEW_PAGE_SIZE = 10

export default function CampaignComposerView({
  initialDraft,
  onBack,
  onSendCampaign,
  onCampaignSent,
  isMockMode,
}) {
  const [campaignId, setCampaignId] = useState(() => generateCampaignId())
  const [tipo, setTipo] = useState(initialDraft?.tipo || 'informativo')
  const [remetente, setRemetente] = useState(initialDraft?.remetente || 'AWS StudentClub GO')
  const [titulo, setTitulo] = useState(initialDraft?.titulo || '')
  const [descricao, setDescricao] = useState(initialDraft?.descricao || '')
  const [hasButton, setHasButton] = useState(
    Boolean(initialDraft?.botao_texto || initialDraft?.botao_url),
  )
  const [botaoTexto, setBotaoTexto] = useState(initialDraft?.botao_texto || '')
  const [botaoUrl, setBotaoUrl] = useState(initialDraft?.botao_url || '')

  const [recipientTab, setRecipientTab] = useState('csv')
  const [rawRecipientsText, setRawRecipientsText] = useState('')
  const [uploadedFileName, setUploadedFileName] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [showInvalidDetails, setShowInvalidDetails] = useState(false)
  const [recipientPage, setRecipientPage] = useState(1)
  const [recipientSearch, setRecipientSearch] = useState('')

  const [previewMode, setPreviewMode] = useState('first')
  const [customPreviewName, setCustomPreviewName] = useState('Ana')

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [retryPreserved, setRetryPreserved] = useState(false)
  const [sentResult, setSentResult] = useState(null)
  const [copiedId, setCopiedId] = useState(false)

  const fileInputRef = useRef(null)
  const titleInputRef = useRef(null)
  const descTextareaRef = useRef(null)

  const parsed = useMemo(() => parseRecipientsInput(rawRecipientsText), [rawRecipientsText])
  const deliveryEstimate = useMemo(
    () => estimateDelivery(parsed.valid.length),
    [parsed.valid.length],
  )

  const firstNamedRecipient = useMemo(
    () => parsed.valid.find((r) => Boolean(r.nome)) || null,
    [parsed.valid],
  )

  const previewName = useMemo(() => {
    if (previewMode === 'empty') return ''
    if (previewMode === 'custom') return customPreviewName
    return firstNamedRecipient?.nome || 'Ana'
  }, [previewMode, customPreviewName, firstNamedRecipient])

  const filteredRecipients = useMemo(() => {
    const q = recipientSearch.trim().toLowerCase()
    if (!q) return parsed.valid
    return parsed.valid.filter(
      (r) => r.email.includes(q) || (r.nome && r.nome.toLowerCase().includes(q)),
    )
  }, [parsed.valid, recipientSearch])

  const totalPages = Math.max(1, Math.ceil(filteredRecipients.length / PREVIEW_PAGE_SIZE))
  const safePage = Math.min(recipientPage, totalPages)
  const pageRecipients = filteredRecipients.slice(
    (safePage - 1) * PREVIEW_PAGE_SIZE,
    safePage * PREVIEW_PAGE_SIZE,
  )

  const validationErrors = useMemo(() => {
    const errors = []
    if (!remetente.trim()) errors.push('Informe o nome do remetente.')
    if (!titulo.trim()) errors.push('Informe o título / assunto do e-mail.')
    if (titulo.length > MAX_TITLE_LENGTH) {
      errors.push(`O título excede o limite de ${MAX_TITLE_LENGTH} caracteres.`)
    }
    if (!descricao.trim()) errors.push('Informe o texto da descrição do e-mail.')
    if (descricao.length > MAX_DESCRIPTION_LENGTH) {
      errors.push(
        `A descrição excede o limite de ${MAX_DESCRIPTION_LENGTH.toLocaleString('pt-BR')} caracteres.`,
      )
    }
    if (hasButton) {
      if (!botaoTexto.trim()) errors.push('Informe o texto do botão opcional.')
      if (!isValidHttpsUrl(botaoUrl)) {
        errors.push('A URL do botão deve ser um link válido começando com https://.')
      }
    }
    if (parsed.valid.length === 0) {
      errors.push('Importe ou cole ao menos um destinatário válido.')
    }
    if (parsed.exceedsLimit) {
      errors.push(
        `A lista ultrapassa o limite máximo de ${MAX_RECIPIENTS.toLocaleString('pt-BR')} destinatários por disparo.`,
      )
    }
    return errors
  }, [remetente, titulo, descricao, hasButton, botaoTexto, botaoUrl, parsed])

  const canReview = validationErrors.length === 0

  const insertPlaceholder = (target) => {
    const token = '{{nome}}'
    if (target === 'titulo') {
      const el = titleInputRef.current
      if (!el) {
        setTitulo((prev) => `${prev}${token}`.slice(0, MAX_TITLE_LENGTH))
        return
      }
      const start = el.selectionStart ?? titulo.length
      const end = el.selectionEnd ?? titulo.length
      const next = `${titulo.slice(0, start)}${token}${titulo.slice(end)}`.slice(
        0,
        MAX_TITLE_LENGTH,
      )
      setTitulo(next)
      requestAnimationFrame(() => {
        el.focus()
        const pos = Math.min(start + token.length, next.length)
        el.setSelectionRange(pos, pos)
      })
      return
    }

    const el = descTextareaRef.current
    if (!el) {
      setDescricao((prev) => `${prev}${token}`.slice(0, MAX_DESCRIPTION_LENGTH))
      return
    }
    const start = el.selectionStart ?? descricao.length
    const end = el.selectionEnd ?? descricao.length
    const next = `${descricao.slice(0, start)}${token}${descricao.slice(end)}`.slice(
      0,
      MAX_DESCRIPTION_LENGTH,
    )
    setDescricao(next)
    requestAnimationFrame(() => {
      el.focus()
      const pos = Math.min(start + token.length, next.length)
      el.setSelectionRange(pos, pos)
    })
  }

  const handleFileLoad = async (file) => {
    if (!file) return
    const text = await file.text()
    setRawRecipientsText(text)
    setUploadedFileName(file.name)
    setRecipientPage(1)
  }

  const handleDrop = async (event) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) {
      await handleFileLoad(file)
    }
  }

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([buildSampleCsv()], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'modelo-destinatarios-cloudclub.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const handleCopyCampaignId = async () => {
    try {
      await navigator.clipboard.writeText(campaignId)
      setCopiedId(true)
      setTimeout(() => setCopiedId(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleConfirmSend = async () => {
    if (!canReview || sending) return
    setSendError('')
    setSending(true)

    const payload = {
      campaign_id: campaignId,
      tipo,
      titulo: titulo.trim(),
      descricao,
      remetente: remetente.trim(),
      destinatarios: parsed.valid,
      ...(hasButton ? { botao: { texto: botaoTexto.trim(), url: botaoUrl.trim() } } : {}),
    }

    try {
      const response = await onSendCampaign(payload)
      setRetryPreserved(false)
      if (Array.isArray(response.invalidos) && response.invalidos.length > 0) {
        setSentResult(response)
      } else {
        setConfirmOpen(false)
        onCampaignSent(response.campaign_id)
      }
    } catch (err) {
      setSendError(err?.message || 'Erro ao enviar campanha para a fila.')
      setRetryPreserved(true)
    } finally {
      setSending(false)
    }
  }

  const activeTypeMeta = CAMPAIGN_TYPES.find((t) => t.value === tipo) || CAMPAIGN_TYPES[0]

  return (
    <main className="ed-main">
      <div className="sc-container">
        <div className="ed-page-head">
          <div>
            <button type="button" className="ed-back-link" onClick={onBack}>
              <ArrowLeftIcon />
              Voltar às campanhas
            </button>
            <span className="sc-kicker sc-kicker--purple">Nova campanha // Enfileiramento</span>
            <h1>Configurar disparo em massa</h1>
          </div>

          <div className="ed-campaign-id-box">
            <span className="ed-campaign-id-label">CAMPAIGN_ID (ÚNICO)</span>
            <div className="ed-campaign-id-row">
              <code>{campaignId}</code>
              <button
                type="button"
                className="sc-icon-btn ed-icon-btn--sm"
                onClick={handleCopyCampaignId}
                title="Copiar campaign_id"
                aria-label="Copiar campaign_id"
              >
                {copiedId ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
            {retryPreserved ? (
              <span className="ed-id-note ed-id-note--warn">
                Mantido fixo para retentativa segura (evita duplicidade).
              </span>
            ) : (
              <button
                type="button"
                className="ed-text-btn"
                onClick={() => setCampaignId(generateCampaignId())}
              >
                Gerar outro ID
              </button>
            )}
          </div>
        </div>

        <div className="ed-composer-grid">
          {/* Left column: Form + Recipients */}
          <div className="ed-composer-left">
            {/* Section 1: Message content */}
            <section className="ed-card">
              <div className="ed-card-head">
                <span className="sc-kicker sc-kicker--blue">01 // Conteúdo do e-mail</span>
                <span className="sc-mono-muted">Texto puro · HTML não interpretado</span>
              </div>

              <div className="ed-card-body">
                {/* Tipo */}
                <div className="ed-field">
                  <label>Tipo da campanha</label>
                  <div className="ed-type-grid" role="radiogroup" aria-label="Tipo da campanha">
                    {CAMPAIGN_TYPES.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        role="radio"
                        aria-checked={tipo === item.value}
                        className={`ed-type-option ed-type-option--${item.accent} ${
                          tipo === item.value ? 'ed-type-option--active' : ''
                        }`}
                        onClick={() => setTipo(item.value)}
                      >
                        <div className="ed-type-option-top">
                          <strong>{item.label}</strong>
                          <span className={`ed-dot ed-dot--${item.accent}`} aria-hidden="true" />
                        </div>
                        <span>{item.description}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Remetente */}
                <div className="ed-field">
                  <label htmlFor="ed-remetente">Remetente (nome exibido)</label>
                  <input
                    id="ed-remetente"
                    type="text"
                    className="ed-input"
                    value={remetente}
                    onChange={(e) => setRemetente(e.target.value)}
                    maxLength={120}
                    placeholder="Ex.: AWS StudentClub GO"
                    required
                  />
                </div>

                {/* Título */}
                <div className="ed-field">
                  <div className="ed-field-row">
                    <label htmlFor="ed-titulo">Título / Assunto do e-mail</label>
                    <div className="ed-field-tools">
                      <button
                        type="button"
                        className="ed-chip-btn"
                        onClick={() => insertPlaceholder('titulo')}
                      >
                        + {'{{nome}}'}
                      </button>
                      <span
                        className={`ed-counter ${titulo.length > MAX_TITLE_LENGTH ? 'ed-counter--error' : ''}`}
                      >
                        {titulo.length} / {MAX_TITLE_LENGTH}
                      </span>
                    </div>
                  </div>
                  <input
                    ref={titleInputRef}
                    id="ed-titulo"
                    type="text"
                    className="ed-input"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    maxLength={MAX_TITLE_LENGTH}
                    placeholder="Ex.: Olá {{nome}}, inscrições abertas para a 3ª Edição!"
                    required
                  />
                </div>

                {/* Descrição */}
                <div className="ed-field">
                  <div className="ed-field-row">
                    <label htmlFor="ed-descricao">Descrição (corpo do e-mail)</label>
                    <div className="ed-field-tools">
                      <button
                        type="button"
                        className="ed-chip-btn"
                        onClick={() => insertPlaceholder('descricao')}
                      >
                        + {'{{nome}}'}
                      </button>
                      <span
                        className={`ed-counter ${
                          descricao.length > MAX_DESCRIPTION_LENGTH ? 'ed-counter--error' : ''
                        }`}
                      >
                        {descricao.length.toLocaleString('pt-BR')} /{' '}
                        {MAX_DESCRIPTION_LENGTH.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>
                  <textarea
                    ref={descTextareaRef}
                    id="ed-descricao"
                    className="ed-textarea"
                    rows={9}
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    maxLength={MAX_DESCRIPTION_LENGTH}
                    placeholder={
                      'Olá {{nome}},\n\nEscreva aqui a mensagem da campanha. Quebras de linha são mantidas automaticamente.\n\nAtenciosamente,\nEquipe AWS StudentClub GO'
                    }
                    required
                  />
                  <span className="ed-field-hint">
                    Use <code>{'{{nome}}'}</code> onde desejar personalizar. O texto é enviado como
                    texto puro (sem HTML).
                  </span>
                </div>

                {/* Botão opcional */}
                <div className="ed-optional-box">
                  <label className="ed-checkbox-row">
                    <input
                      type="checkbox"
                      checked={hasButton}
                      onChange={(e) => setHasButton(e.target.checked)}
                    />
                    <span>Incluir botão de ação (opcional)</span>
                  </label>

                  {hasButton && (
                    <div className="ed-button-fields">
                      <div className="ed-field">
                        <label htmlFor="ed-btn-texto">Texto do botão</label>
                        <input
                          id="ed-btn-texto"
                          type="text"
                          className="ed-input"
                          value={botaoTexto}
                          onChange={(e) => setBotaoTexto(e.target.value)}
                          maxLength={80}
                          placeholder="Ex.: Inscrever-se agora"
                        />
                      </div>
                      <div className="ed-field">
                        <label htmlFor="ed-btn-url">URL do botão (obrigatório https://)</label>
                        <input
                          id="ed-btn-url"
                          type="url"
                          className={`ed-input ${
                            botaoUrl && !isValidHttpsUrl(botaoUrl) ? 'ed-input--error' : ''
                          }`}
                          value={botaoUrl}
                          onChange={(e) => setBotaoUrl(e.target.value)}
                          placeholder="https://www.meetup.com/..."
                        />
                        {botaoUrl && !isValidHttpsUrl(botaoUrl) && (
                          <span className="ed-field-error">
                            A URL precisa começar com <code>https://</code> e ser válida.
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Section 2: Recipients */}
            <section className="ed-card">
              <div className="ed-card-head">
                <span className="sc-kicker sc-kicker--orange">02 // Destinatários</span>
                <span className="sc-mono-muted">
                  Máximo {MAX_RECIPIENTS.toLocaleString('pt-BR')} por disparo
                </span>
              </div>

              <div className="ed-card-body">
                <div className="ed-recipients-top">
                  <div className="sc-segmented" role="tablist" aria-label="Método de importação">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={recipientTab === 'csv'}
                      className={`sc-segmented-btn ${recipientTab === 'csv' ? 'sc-segmented-btn--active' : ''}`}
                      onClick={() => setRecipientTab('csv')}
                    >
                      Importar CSV
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={recipientTab === 'paste'}
                      className={`sc-segmented-btn ${recipientTab === 'paste' ? 'sc-segmented-btn--active' : ''}`}
                      onClick={() => setRecipientTab('paste')}
                    >
                      Colar lista
                    </button>
                  </div>

                  <div className="ed-recipients-utils">
                    <button
                      type="button"
                      className="ed-text-btn"
                      onClick={handleDownloadSampleCsv}
                    >
                      Baixar CSV modelo
                    </button>
                    {rawRecipientsText && (
                      <button
                        type="button"
                        className="ed-text-btn ed-text-btn--danger"
                        onClick={() => {
                          setRawRecipientsText('')
                          setUploadedFileName('')
                          setRecipientPage(1)
                        }}
                      >
                        Limpar lista
                      </button>
                    )}
                  </div>
                </div>

                {recipientTab === 'csv' ? (
                  <div
                    className={`ed-dropzone ${isDragging ? 'ed-dropzone--active' : ''}`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv,.txt,text/csv,text/plain"
                      className="ed-file-input"
                      onChange={(e) => handleFileLoad(e.target.files?.[0])}
                    />
                    <UploadIcon />
                    <strong>
                      {uploadedFileName
                        ? `Arquivo carregado: ${uploadedFileName}`
                        : 'Arraste um arquivo CSV aqui ou clique para selecionar'}
                    </strong>
                    <p>
                      Colunas suportadas: <code>email,nome</code> (delimitado por <code>,</code> ou{' '}
                      <code>;</code>). O nome é opcional.
                    </p>
                    <button
                      type="button"
                      className="sc-btn sc-btn--outline ed-dropzone-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Selecionar arquivo CSV
                    </button>
                  </div>
                ) : (
                  <div className="ed-field">
                    <label htmlFor="ed-paste-recipients">
                      Cole um destinatário por linha
                    </label>
                    <textarea
                      id="ed-paste-recipients"
                      className="ed-textarea ed-textarea--mono"
                      rows={6}
                      value={rawRecipientsText}
                      onChange={(e) => {
                        setRawRecipientsText(e.target.value)
                        setUploadedFileName('')
                        setRecipientPage(1)
                      }}
                      placeholder={
                        'ana@exemplo.com, Ana Silva\nbruno@exemplo.com; Bruno Costa\nCarla Mendes <carla@exemplo.com>\ndiego@exemplo.com'
                      }
                    />
                    {isMockMode && (
                      <span className="ed-field-hint">
                        Dica do modo simulado: e-mails iniciados com <code>erro@</code> simulam
                        falha de entrega durante a fila.
                      </span>
                    )}
                  </div>
                )}

                {/* Validation summary counters */}
                <div className="ed-stat-strip">
                  <div className="ed-stat-box ed-stat-box--green">
                    <span>Válidos únicos</span>
                    <strong>{parsed.valid.length.toLocaleString('pt-BR')}</strong>
                  </div>
                  <div className="ed-stat-box">
                    <span>Duplicados removidos</span>
                    <strong>{parsed.duplicates.length.toLocaleString('pt-BR')}</strong>
                  </div>
                  <div
                    className={`ed-stat-box ${parsed.invalid.length > 0 ? 'ed-stat-box--orange' : ''}`}
                  >
                    <span>Inválidos</span>
                    <strong>{parsed.invalid.length.toLocaleString('pt-BR')}</strong>
                  </div>
                  <div className="ed-stat-box">
                    <span>Total lido</span>
                    <strong>{parsed.rawCount.toLocaleString('pt-BR')}</strong>
                  </div>
                </div>

                {parsed.exceedsLimit && (
                  <div className="ed-alert ed-alert--orange" role="alert">
                    <AlertIcon />
                    <div>
                      <strong>Limite de destinatários excedido</strong>
                      <p>
                        A API aceita até {MAX_RECIPIENTS.toLocaleString('pt-BR')} destinatários por
                        requisição. Sua lista atual possui{' '}
                        {parsed.valid.length.toLocaleString('pt-BR')} e-mails válidos.
                      </p>
                    </div>
                  </div>
                )}

                {parsed.invalid.length > 0 && (
                  <div className="ed-invalid-panel">
                    <button
                      type="button"
                      className="ed-invalid-toggle"
                      onClick={() => setShowInvalidDetails((v) => !v)}
                    >
                      <span>
                        {parsed.invalid.length} linha(s) inválida(s) serão ignoradas no envio
                      </span>
                      <strong>{showInvalidDetails ? 'Ocultar detalhes' : 'Ver detalhes'}</strong>
                    </button>

                    {showInvalidDetails && (
                      <ul className="ed-invalid-list">
                        {parsed.invalid.slice(0, 50).map((item) => (
                          <li key={`${item.lineNumber}-${item.raw}`}>
                            <code>Linha {item.lineNumber}</code>
                            <span>{item.raw}</span>
                            <em>{item.reason}</em>
                          </li>
                        ))}
                        {parsed.invalid.length > 50 && (
                          <li className="ed-invalid-more">
                            + {parsed.invalid.length - 50} linha(s) inválida(s) adicional(is).
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                )}

                {parsed.valid.length > 0 && (
                  <div className="ed-recipients-preview">
                    <div className="ed-recipients-preview-head">
                      <span className="sc-mono-muted">
                        Lista validada ({filteredRecipients.length.toLocaleString('pt-BR')})
                      </span>
                      <input
                        type="search"
                        className="ed-input ed-input--sm ed-recipients-filter"
                        value={recipientSearch}
                        onChange={(e) => {
                          setRecipientSearch(e.target.value)
                          setRecipientPage(1)
                        }}
                        placeholder="Filtrar e-mail ou nome..."
                      />
                    </div>

                    <div className="ed-table-wrap">
                      <table className="ed-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>E-mail</th>
                            <th>Nome ({'{{nome}}'})</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pageRecipients.map((recipient, idx) => (
                            <tr key={recipient.email}>
                              <td className="sc-mono-muted">
                                {(safePage - 1) * PREVIEW_PAGE_SIZE + idx + 1}
                              </td>
                              <td>
                                <code>{recipient.email}</code>
                              </td>
                              <td>
                                {recipient.nome || <span className="sc-mono-muted">(vazio)</span>}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {totalPages > 1 && (
                      <div className="ed-pagination">
                        <button
                          type="button"
                          className="sc-btn sc-btn--outline ed-btn-sm"
                          disabled={safePage <= 1}
                          onClick={() => setRecipientPage((p) => Math.max(1, p - 1))}
                        >
                          Anterior
                        </button>
                        <span className="sc-mono-muted">
                          Página {safePage} de {totalPages}
                        </span>
                        <button
                          type="button"
                          className="sc-btn sc-btn--outline ed-btn-sm"
                          disabled={safePage >= totalPages}
                          onClick={() => setRecipientPage((p) => Math.min(totalPages, p + 1))}
                        >
                          Próxima
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* Footer action bar */}
            <section className="ed-submit-bar">
              <div className="ed-submit-info">
                {canReview ? (
                  <>
                    <strong>
                      Pronto para revisar: {parsed.valid.length.toLocaleString('pt-BR')} destinatário(s)
                    </strong>
                    <span>
                      ~{deliveryEstimate.batches} lote(s) de até {BATCH_SIZE} a cada{' '}
                      {BATCH_INTERVAL_MINUTES} min (~{deliveryEstimate.minutes} min).
                    </span>
                  </>
                ) : (
                  <>
                    <strong>Preencha os campos obrigatórios para continuar</strong>
                    <span>{validationErrors[0]}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                className="sc-btn sc-btn--primary"
                disabled={!canReview}
                onClick={() => {
                  setSendError('')
                  setSentResult(null)
                  setConfirmOpen(true)
                }}
              >
                <SendIcon />
                Revisar e disparar
              </button>
            </section>
          </div>

          {/* Right column: Sticky live preview */}
          <aside className="ed-composer-right">
            <EmailPreviewCard
              tipo={tipo}
              remetente={remetente}
              titulo={titulo}
              descricao={descricao}
              botao={hasButton ? { texto: botaoTexto, url: botaoUrl } : null}
              previewName={previewName}
              previewMode={previewMode}
              onPreviewModeChange={setPreviewMode}
              customPreviewName={customPreviewName}
              onCustomPreviewNameChange={setCustomPreviewName}
              firstNamedRecipient={firstNamedRecipient}
            />
          </aside>
        </div>
      </div>

      {/* Pre-send Confirmation Modal */}
      {confirmOpen && (
        <div
          className="sc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ed-confirm-title"
          onClick={() => !sending && !sentResult && setConfirmOpen(false)}
        >
          <div className="sc-modal ed-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sc-modal-bar">
              <span className="sc-modal-code">
                CONFIRMAÇÃO // <span>{sentResult ? 'ENFILEIRADA' : 'DISPARO EM MASSA'}</span>
              </span>
              {!sending && (
                <button
                  type="button"
                  className="sc-icon-btn"
                  onClick={() => {
                    if (sentResult) {
                      onCampaignSent(sentResult.campaign_id)
                    } else {
                      setConfirmOpen(false)
                    }
                  }}
                  aria-label="Fechar modal"
                >
                  <CloseIcon />
                </button>
              )}
            </div>

            {sentResult ? (
              <div className="sc-modal-body">
                <span className="sc-badge sc-badge--green">Campanha enfileirada com sucesso</span>
                <h2 id="ed-confirm-title">
                  {sentResult.enfileirados.toLocaleString('pt-BR')} e-mail(s) na fila
                </h2>
                <p className="sc-modal-desc">
                  A campanha <code>{sentResult.campaign_id}</code> foi aceita pela API e salva no
                  histórico. A API descartou {sentResult.invalidos.length} destinatário(s)
                  inválido(s):
                </p>
                <ul className="ed-invalid-list">
                  {sentResult.invalidos.map((inv, idx) => (
                    <li key={`${inv}-${idx}`}>
                      <code>{typeof inv === 'string' ? inv : JSON.stringify(inv)}</code>
                    </li>
                  ))}
                </ul>
                <div className="sc-modal-actions">
                  <button
                    type="button"
                    className="sc-btn sc-btn--primary"
                    onClick={() => onCampaignSent(sentResult.campaign_id)}
                  >
                    Acompanhar status da campanha
                  </button>
                </div>
              </div>
            ) : (
              <div className="sc-modal-body">
                <h2 id="ed-confirm-title">Confirmar enfileiramento da campanha</h2>

                <div className="ed-confirm-count">
                  <span>DESTINATÁRIOS VÁLIDOS QUE RECEBERÃO ESTE E-MAIL</span>
                  <strong>{parsed.valid.length.toLocaleString('pt-BR')}</strong>
                </div>

                <dl className="sc-modal-meta">
                  <div>
                    <dt>Campaign ID</dt>
                    <dd>
                      <code>{campaignId}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>Tipo</dt>
                    <dd>{activeTypeMeta.label}</dd>
                  </div>
                  <div>
                    <dt>Remetente</dt>
                    <dd>{remetente.trim()}</dd>
                  </div>
                  <div>
                    <dt>Assunto</dt>
                    <dd>{titulo.trim()}</dd>
                  </div>
                  <div>
                    <dt>Botão</dt>
                    <dd>
                      {hasButton ? `${botaoTexto.trim()} (${botaoUrl.trim()})` : 'Sem botão'}
                    </dd>
                  </div>
                  <div>
                    <dt>Estimativa</dt>
                    <dd>
                      {deliveryEstimate.batches} lote(s) de até {BATCH_SIZE} a cada{' '}
                      {BATCH_INTERVAL_MINUTES} min (~{deliveryEstimate.minutes} min)
                    </dd>
                  </div>
                </dl>

                {(deliveryEstimate.exceedsGmailDaily || deliveryEstimate.exceedsWorkspaceDaily) && (
                  <div className="ed-alert ed-alert--blue">
                    <AlertIcon />
                    <div>
                      <strong>Atenção à cota diária do Google</strong>
                      <p>
                        {deliveryEstimate.exceedsWorkspaceDaily
                          ? `O volume (${parsed.valid.length.toLocaleString('pt-BR')}) supera a cota típica de ~${WORKSPACE_DAILY_QUOTA.toLocaleString('pt-BR')}/dia no Google Workspace; os lotes excedentes aguardarão a renovação da cota.`
                          : `Acima de ~${GMAIL_DAILY_QUOTA}/dia em Gmail comum (Workspace suporta ~${WORKSPACE_DAILY_QUOTA.toLocaleString('pt-BR')}/dia). O envio continua automaticamente em lotes.`}
                      </p>
                    </div>
                  </div>
                )}

                {sendError && (
                  <div className="ed-alert ed-alert--orange" role="alert">
                    <AlertIcon />
                    <div>
                      <strong>Não foi possível enfileirar</strong>
                      <p>{sendError}</p>
                      <p className="ed-retry-hint">
                        O mesmo <code>campaign_id</code> será reutilizado se você tentar novamente,
                        evitando disparos duplicados.
                      </p>
                    </div>
                  </div>
                )}

                <div className="sc-modal-actions">
                  <button
                    type="button"
                    className="sc-btn sc-btn--primary"
                    onClick={handleConfirmSend}
                    disabled={sending}
                  >
                    <SendIcon />
                    {sending
                      ? 'Enfileirando na API...'
                      : sendError
                        ? 'Tentar novamente (mesmo ID)'
                        : `Confirmar disparo (${parsed.valid.length.toLocaleString('pt-BR')})`}
                  </button>
                  <button
                    type="button"
                    className="sc-btn sc-btn--outline"
                    onClick={() => setConfirmOpen(false)}
                    disabled={sending}
                  >
                    Voltar e revisar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

import { CAMPAIGN_TYPES, renderEmailTemplate } from '../lib/recipients'
import { ExternalIcon } from '../../components/Icons'

const TYPE_BADGE_MAP = {
  informativo: 'sc-badge--blue',
  aviso: 'sc-badge--orange',
  promocional: 'sc-badge--grey',
}

export default function EmailPreviewCard({
  tipo,
  remetente,
  titulo,
  descricao,
  botao,
  previewName,
  onPreviewModeChange,
  previewMode,
  customPreviewName,
  onCustomPreviewNameChange,
  firstNamedRecipient,
  readOnly = false,
}) {
  const typeMeta = CAMPAIGN_TYPES.find((item) => item.value === tipo) || CAMPAIGN_TYPES[0]
  const renderedTitle = renderEmailTemplate(titulo || '(Sem assunto definido)', previewName)
  const renderedDescription = renderEmailTemplate(
    descricao || 'Digite o conteúdo da campanha para visualizar aqui em texto puro.',
    previewName,
  )

  return (
    <div className="ed-preview-card">
      <div className="ed-preview-topbar">
        <span className="sc-kicker sc-kicker--green">Pré-visualização // Texto puro</span>
        <span className={`sc-badge ${TYPE_BADGE_MAP[tipo] || 'sc-badge--blue'}`}>
          {typeMeta.label}
        </span>
      </div>

      {!readOnly && (
        <div className="ed-preview-controls">
          <span className="ed-preview-controls-label">Simular {'{{nome}}'}:</span>
          <div className="sc-segmented ed-segmented-sm" role="group" aria-label="Modo de nome na prévia">
            <button
              type="button"
              className={`sc-segmented-btn ${previewMode === 'first' ? 'sc-segmented-btn--active' : ''}`}
              onClick={() => onPreviewModeChange('first')}
            >
              {firstNamedRecipient ? firstNamedRecipient.nome : 'Exemplo (Ana)'}
            </button>
            <button
              type="button"
              className={`sc-segmented-btn ${previewMode === 'empty' ? 'sc-segmented-btn--active' : ''}`}
              onClick={() => onPreviewModeChange('empty')}
            >
              Sem nome
            </button>
            <button
              type="button"
              className={`sc-segmented-btn ${previewMode === 'custom' ? 'sc-segmented-btn--active' : ''}`}
              onClick={() => onPreviewModeChange('custom')}
            >
              Personalizado
            </button>
          </div>

          {previewMode === 'custom' && (
            <input
              type="text"
              className="ed-input ed-input--sm"
              value={customPreviewName}
              onChange={(e) => onCustomPreviewNameChange(e.target.value)}
              placeholder="Digite um nome para testar..."
              aria-label="Nome de teste para {{nome}}"
            />
          )}
        </div>
      )}

      <div className="ed-email-envelope">
        <div className="ed-email-meta-row">
          <span className="ed-email-meta-key">DE</span>
          <span className="ed-email-meta-val">{remetente?.trim() || 'AWS StudentClub GO'}</span>
        </div>
        <div className="ed-email-meta-row">
          <span className="ed-email-meta-key">ASSUNTO</span>
          <strong className="ed-email-meta-val ed-email-subject">{renderedTitle}</strong>
        </div>
      </div>

      <div className={`ed-email-canvas ed-email-canvas--${typeMeta.accent}`}>
        <div className="ed-email-canvas-accent" aria-hidden="true" />
        <div className="ed-email-canvas-inner">
          <div className="ed-email-canvas-head">
            <span className={`sc-tag sc-tag--${typeMeta.accent}`}>{typeMeta.label.toUpperCase()}</span>
            <span className="sc-mono-muted">{remetente?.trim() || 'AWS StudentClub GO'}</span>
          </div>

          <h3 className="ed-email-canvas-title">{renderedTitle}</h3>

          {/* Renderização estritamente como texto puro (React escapa HTML automaticamente) */}
          <p className="ed-email-canvas-body">{renderedDescription}</p>

          {botao && (botao.texto || botao.url) && (
            <div className="ed-email-canvas-cta">
              <span className="ed-email-cta-btn">
                {botao.texto?.trim() || 'Saiba mais'}
                <ExternalIcon />
              </span>
              <span className="ed-email-cta-url">{botao.url?.trim() || 'https://...'}</span>
            </div>
          )}
        </div>
      </div>

      <p className="ed-preview-note">
        HTML não é interpretado pela API: tags como <code>&lt;b&gt;</code> aparecem literalmente,
        e quebras de linha são mantidas.
      </p>
    </div>
  )
}

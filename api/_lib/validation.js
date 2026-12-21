export const ALLOWED_CAMPAIGN_TYPES = ['informativo', 'aviso', 'promocional']
export const MAX_TITLE_LENGTH = 200
export const MAX_DESCRIPTION_LENGTH = 20_000
export const MAX_RECIPIENTS = 5_000

export function isValidHttpsUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function validateSendPayload(body) {
  const campaignId = typeof body.campaign_id === 'string' ? body.campaign_id.trim() : ''
  if (!campaignId || campaignId.length > 120) {
    return { valid: false, erro: 'campaign_id inválido ou ausente.' }
  }

  const tipo = typeof body.tipo === 'string' ? body.tipo.trim() : ''
  if (!ALLOWED_CAMPAIGN_TYPES.includes(tipo)) {
    return {
      valid: false,
      erro: 'tipo deve ser "informativo", "aviso" ou "promocional".',
    }
  }

  const titulo = typeof body.titulo === 'string' ? body.titulo.trim() : ''
  if (!titulo) {
    return { valid: false, erro: 'titulo é obrigatório.' }
  }
  if (titulo.length > MAX_TITLE_LENGTH) {
    return { valid: false, erro: `titulo deve ter no máximo ${MAX_TITLE_LENGTH} caracteres.` }
  }

  const descricao = typeof body.descricao === 'string' ? body.descricao : ''
  if (!descricao.trim()) {
    return { valid: false, erro: 'descricao é obrigatória.' }
  }
  if (descricao.length > MAX_DESCRIPTION_LENGTH) {
    return {
      valid: false,
      erro: `descricao deve ter no máximo ${MAX_DESCRIPTION_LENGTH.toLocaleString('pt-BR')} caracteres.`,
    }
  }

  const remetente = typeof body.remetente === 'string' ? body.remetente.trim() : ''
  if (!remetente || remetente.length > 120) {
    return { valid: false, erro: 'remetente é obrigatório (até 120 caracteres).' }
  }

  let botao = undefined
  if (body.botao !== undefined && body.botao !== null) {
    if (typeof body.botao !== 'object' || Array.isArray(body.botao)) {
      return { valid: false, erro: 'botao deve ser um objeto { texto, url }.' }
    }
    const texto = typeof body.botao.texto === 'string' ? body.botao.texto.trim() : ''
    const url = typeof body.botao.url === 'string' ? body.botao.url.trim() : ''
    if (!texto || texto.length > 80) {
      return { valid: false, erro: 'botao.texto é obrigatório (até 80 caracteres).' }
    }
    if (!isValidHttpsUrl(url)) {
      return { valid: false, erro: 'botao.url deve ser uma URL válida começando com https://.' }
    }
    botao = { texto, url }
  }

  if (!Array.isArray(body.destinatarios) || body.destinatarios.length === 0) {
    return { valid: false, erro: 'Informe ao menos um destinatário.' }
  }
  if (body.destinatarios.length > MAX_RECIPIENTS) {
    return {
      valid: false,
      erro: `Limite máximo de ${MAX_RECIPIENTS.toLocaleString('pt-BR')} destinatários por requisição.`,
    }
  }

  const destinatarios = []
  for (const item of body.destinatarios) {
    if (typeof item === 'string') {
      const email = item.trim()
      if (email) destinatarios.push(email)
    } else if (item && typeof item === 'object' && !Array.isArray(item)) {
      const email = typeof item.email === 'string' ? item.email.trim() : ''
      const nome = typeof item.nome === 'string' ? item.nome.trim() : ''
      if (email) {
        destinatarios.push(nome ? { email, nome } : { email })
      }
    }
  }

  if (destinatarios.length === 0) {
    return { valid: false, erro: 'Nenhum destinatário válido encontrado na lista.' }
  }

  const payload = {
    acao: 'enviar',
    campaign_id: campaignId,
    tipo,
    titulo,
    descricao,
    remetente,
    destinatarios,
    ...(botao ? { botao } : {}),
  }

  return { valid: true, payload }
}

export function validateStatusPayload(body) {
  const campaignId = typeof body.campaign_id === 'string' ? body.campaign_id.trim() : ''
  if (!campaignId || campaignId.length > 120) {
    return { valid: false, erro: 'campaign_id inválido ou ausente.' }
  }
  return {
    valid: true,
    payload: {
      acao: 'status',
      campaign_id: campaignId,
    },
  }
}

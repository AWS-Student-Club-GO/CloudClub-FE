const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Estado em memória para simular o Google Apps Script quando MOCK_EMAIL_API=true
const mockCampaignStore = new Map()

export function simulateAppsScript(payload) {
  if (payload.acao === 'enviar') {
    const campaignId = payload.campaign_id
    if (mockCampaignStore.has(campaignId)) {
      return {
        ok: false,
        erro: `campaign_id "${campaignId}" já foi utilizado. Gere um novo identificador para outra campanha.`,
      }
    }

    const seen = new Set()
    const valid = []
    const invalidos = []

    for (const item of payload.destinatarios) {
      const rawEmail = typeof item === 'string' ? item : item?.email || ''
      const email = rawEmail.trim().toLowerCase()

      if (!EMAIL_REGEX.test(email)) {
        invalidos.push(rawEmail || '(vazio)')
        continue
      }
      if (seen.has(email)) continue
      seen.add(email)
      valid.push(email)
    }

    const simulatedErrors = valid.filter(
      (email) => email.startsWith('erro@') || email.includes('+erro@'),
    ).length

    mockCampaignStore.set(campaignId, {
      createdAt: Date.now(),
      total: valid.length,
      simulatedErrors,
    })

    return {
      ok: true,
      campaign_id: campaignId,
      enfileirados: valid.length,
      invalidos,
    }
  }

  if (payload.acao === 'status') {
    const entry = mockCampaignStore.get(payload.campaign_id)
    if (!entry) {
      return {
        ok: false,
        erro: `Campanha "${payload.campaign_id}" não encontrada na fila simulada.`,
      }
    }

    const elapsedSeconds = Math.max(0, (Date.now() - entry.createdAt) / 1000)
    // Simula progressão em lotes (~100% em ~35s para facilitar testes visuais)
    const progress = Math.min(1, elapsedSeconds / 35)
    const processed = Math.min(entry.total, Math.floor(entry.total * progress))
    const remaining = Math.max(0, entry.total - processed)
    const enviando = remaining > 0 ? Math.min(remaining, Math.max(1, Math.ceil(entry.total * 0.08))) : 0
    const pendente = Math.max(0, remaining - enviando)
    const erro = Math.min(entry.simulatedErrors, processed)
    const enviado = Math.max(0, processed - erro)

    return {
      ok: true,
      campaign_id: payload.campaign_id,
      status: {
        pendente,
        enviando,
        enviado,
        erro,
      },
    }
  }

  return { ok: false, erro: 'Ação não suportada.' }
}

import { isValidEmail } from './recipients'

const MOCK_SESSION_KEY = 'cloudclub-email-mock-session'
const MOCK_CAMPAIGNS_KEY = 'cloudclub-email-mock-campaigns-v1'
const MOCK_ALLOWLIST = [
  'admin@cloudclub.go',
  'organizador@cloudclub.go',
  'pedro@cloudclub.go',
]

function buildSeedCampaigns() {
  const now = Date.now()
  const twoHoursAgo = new Date(now - 2 * 60 * 60 * 1000).toISOString()
  const threeDaysAgo = new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString()

  return [
    {
      id: 'mock-uuid-01',
      campaign_id: 'camp-20261221-ed03-convite',
      tipo: 'promocional',
      titulo: 'Olá {{nome}}, inscrições abertas para a 3ª Edição do AWS StudentClub GO!',
      descricao:
        'Olá {{nome}},\n\nAs inscrições para a 3ª edição do AWS StudentClub GO estão oficialmente abertas!\n\nTeremos palestras técnicas sobre arquitetura serverless, hands-on em nuvem e networking com a comunidade de Goiás.\n\nGaranta sua vaga pelo botão abaixo e compartilhe com seus colegas de faculdade.\n\nNos vemos lá!\nEquipe AWS StudentClub GO',
      botao_texto: 'Garantir minha vaga',
      botao_url: 'https://www.meetup.com/aws-cloud-club-at-faculdade-senac-goias/',
      remetente: 'AWS StudentClub GO',
      total_destinatarios: 140,
      enfileirados: 140,
      invalidos: [],
      status_pendente: 38,
      status_enviando: 12,
      status_enviado: 90,
      status_erro: 0,
      last_status_at: new Date(now - 25 * 1000).toISOString(),
      created_by: 'mock-user-1',
      created_by_email: 'admin@cloudclub.go',
      created_at: twoHoursAgo,
      updated_at: now,
      _mockMeta: {
        startedAt: now - 18 * 1000,
        simulatedErrors: 0,
        liveProgress: true,
      },
    },
    {
      id: 'mock-uuid-02',
      campaign_id: 'camp-20261218-aviso-certificados',
      tipo: 'aviso',
      titulo: 'Certificados da 2ª Edição disponíveis para download',
      descricao:
        'Olá {{nome}},\n\nOs certificados de participação da 2ª edição do AWS StudentClub GO já estão disponíveis.\n\nCaso encontre qualquer divergência no seu nome, responda pelo grupo oficial da comunidade.\n\nAbraços,\nEquipe AWS StudentClub GO',
      botao_texto: 'Acessar certificados',
      botao_url: 'https://awsstudentclubgo.com.br/#eventos',
      remetente: 'AWS StudentClub GO',
      total_destinatarios: 86,
      enfileirados: 84,
      invalidos: ['contato-invalido@', 'sem-dominio'],
      status_pendente: 0,
      status_enviando: 0,
      status_enviado: 82,
      status_erro: 2,
      last_status_at: threeDaysAgo,
      created_by: 'mock-user-1',
      created_by_email: 'organizador@cloudclub.go',
      created_at: threeDaysAgo,
      updated_at: threeDaysAgo,
      _mockMeta: {
        startedAt: now - 3 * 24 * 60 * 60 * 1000,
        simulatedErrors: 2,
        liveProgress: false,
      },
    },
  ]
}

function readCampaignsRaw() {
  try {
    const raw = localStorage.getItem(MOCK_CAMPAIGNS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // ignore storage errors
  }
  const seeds = buildSeedCampaigns()
  saveCampaignsRaw(seeds)
  return seeds
}

function saveCampaignsRaw(list) {
  try {
    localStorage.setItem(MOCK_CAMPAIGNS_KEY, JSON.stringify(list))
  } catch {
    // ignore storage errors
  }
}

function advanceMockStatus(campaign) {
  const meta = campaign._mockMeta
  if (!meta || !meta.liveProgress) return campaign

  const total = campaign.enfileirados || 0
  if (total === 0) return campaign

  const elapsedSeconds = Math.max(0, (Date.now() - meta.startedAt) / 1000)
  // Progresso suave em ~45 segundos para facilitar validação da barra e do polling
  const ratio = Math.min(1, elapsedSeconds / 45)
  const processed = Math.min(total, Math.floor(total * ratio))
  const remaining = Math.max(0, total - processed)
  const enviando = remaining > 0 ? Math.min(remaining, Math.max(1, Math.ceil(total * 0.08))) : 0
  const pendente = Math.max(0, remaining - enviando)
  const erro = Math.min(meta.simulatedErrors || 0, processed)
  const enviado = Math.max(0, processed - erro)

  return {
    ...campaign,
    status_pendente: pendente,
    status_enviando: enviando,
    status_enviado: enviado,
    status_erro: erro,
    last_status_at: new Date().toISOString(),
    _mockMeta: {
      ...meta,
      liveProgress: pendente > 0 || enviando > 0,
    },
  }
}

function stripMockMeta(campaign) {
  const copy = { ...campaign }
  delete copy._mockMeta
  return copy
}

function delay(ms = 320) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const mockBackend = {
  demoHintEmails: MOCK_ALLOWLIST,

  async getSession() {
    try {
      const raw = localStorage.getItem(MOCK_SESSION_KEY)
      if (!raw) return { user: null, isAdmin: false }
      const user = JSON.parse(raw)
      const isAdmin = MOCK_ALLOWLIST.includes((user?.email || '').toLowerCase())
      return { user, isAdmin }
    } catch {
      return { user: null, isAdmin: false }
    }
  },

  async signIn(email, password) {
    await delay(250)
    const normalized = (email || '').trim().toLowerCase()
    if (!isValidEmail(normalized)) {
      throw new Error('Informe um e-mail válido.')
    }
    if (!password || password.length < 4) {
      throw new Error('Informe uma senha com pelo menos 4 caracteres.')
    }

    const user = {
      id: `mock-user-${normalized}`,
      email: normalized,
    }
    try {
      localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(user))
    } catch {
      // ignore storage errors
    }

    const isAdmin = MOCK_ALLOWLIST.includes(normalized)
    return { user, isAdmin }
  },

  async signOut() {
    try {
      localStorage.removeItem(MOCK_SESSION_KEY)
    } catch {
      // ignore storage errors
    }
  },

  async listCampaigns() {
    await delay(180)
    const list = readCampaignsRaw()
    return list
      .map(stripMockMeta)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  },

  async getCampaign(campaignId) {
    await delay(120)
    const list = readCampaignsRaw()
    const found = list.find((c) => c.campaign_id === campaignId)
    return found ? stripMockMeta(found) : null
  },

  async sendCampaign(payload) {
    await delay(480)
    const session = await this.getSession()
    if (!session.user || !session.isAdmin) {
      throw new Error('Acesso negado: usuário não está na allowlist simulada.')
    }

    const list = readCampaignsRaw()
    if (list.some((c) => c.campaign_id === payload.campaign_id)) {
      throw new Error(
        `campaign_id "${payload.campaign_id}" já foi utilizado anteriormente (rejeitado pela API).`,
      )
    }

    const seen = new Set()
    const valid = []
    const invalidos = []

    for (const item of payload.destinatarios) {
      const rawEmail = typeof item === 'string' ? item : item?.email || ''
      const normalized = rawEmail.trim().toLowerCase()
      if (!isValidEmail(normalized)) {
        invalidos.push(rawEmail || '(vazio)')
        continue
      }
      if (seen.has(normalized)) continue
      seen.add(normalized)
      valid.push(normalized)
    }

    if (valid.length === 0) {
      throw new Error('Nenhum destinatário válido para enfileirar.')
    }

    const simulatedErrors = valid.filter(
      (email) => email.startsWith('erro@') || email.includes('+erro@'),
    ).length
    const nowIso = new Date().toISOString()

    const newCampaign = {
      id: `mock-${Date.now()}`,
      campaign_id: payload.campaign_id,
      tipo: payload.tipo,
      titulo: payload.titulo,
      descricao: payload.descricao,
      botao_texto: payload.botao?.texto || null,
      botao_url: payload.botao?.url || null,
      remetente: payload.remetente,
      total_destinatarios: payload.destinatarios.length,
      enfileirados: valid.length,
      invalidos,
      status_pendente: valid.length,
      status_enviando: 0,
      status_enviado: 0,
      status_erro: 0,
      last_status_at: nowIso,
      created_by: session.user.id,
      created_by_email: session.user.email,
      created_at: nowIso,
      updated_at: nowIso,
      _mockMeta: {
        startedAt: Date.now(),
        simulatedErrors,
        liveProgress: true,
      },
    }

    saveCampaignsRaw([newCampaign, ...list])

    return {
      ok: true,
      mode: 'mock',
      campaign_id: payload.campaign_id,
      enfileirados: valid.length,
      invalidos,
      campaign: stripMockMeta(newCampaign),
    }
  },

  async fetchCampaignStatus(campaignId, { registerIfMissing = false } = {}) {
    await delay(260)
    const session = await this.getSession()
    if (!session.user || !session.isAdmin) {
      throw new Error('Acesso negado: usuário não está na allowlist simulada.')
    }

    const list = readCampaignsRaw()
    const index = list.findIndex((c) => c.campaign_id === campaignId)

    if (index === -1) {
      if (!registerIfMissing) {
        throw new Error(`Campanha "${campaignId}" não encontrada na API simulada.`)
      }
      const nowIso = new Date().toISOString()
      const imported = {
        id: `mock-import-${Date.now()}`,
        campaign_id: campaignId,
        tipo: 'informativo',
        titulo: `Campanha importada (${campaignId})`,
        descricao:
          'Campanha adicionada ao histórico via consulta por ID no modo simulado.',
        botao_texto: null,
        botao_url: null,
        remetente: 'Importada por ID',
        total_destinatarios: 50,
        enfileirados: 50,
        invalidos: [],
        status_pendente: 20,
        status_enviando: 5,
        status_enviado: 25,
        status_erro: 0,
        last_status_at: nowIso,
        created_by: session.user.id,
        created_by_email: session.user.email,
        created_at: nowIso,
        updated_at: nowIso,
        _mockMeta: {
          startedAt: Date.now() - 22 * 1000,
          simulatedErrors: 0,
          liveProgress: true,
        },
      }
      saveCampaignsRaw([imported, ...list])
      return {
        ok: true,
        mode: 'mock',
        campaign_id: campaignId,
        status: {
          pendente: imported.status_pendente,
          enviando: imported.status_enviando,
          enviado: imported.status_enviado,
          erro: imported.status_erro,
        },
        campaign: stripMockMeta(imported),
      }
    }

    const updated = advanceMockStatus(list[index])
    const nextList = [...list]
    nextList[index] = updated
    saveCampaignsRaw(nextList)

    return {
      ok: true,
      mode: 'mock',
      campaign_id: campaignId,
      status: {
        pendente: updated.status_pendente,
        enviando: updated.status_enviando,
        enviado: updated.status_enviado,
        erro: updated.status_erro,
      },
      campaign: stripMockMeta(updated),
    }
  },
}

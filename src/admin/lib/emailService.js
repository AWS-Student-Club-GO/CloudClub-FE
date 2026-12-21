import { mockBackend } from './mockBackend'
import { isFullMockMode, isSupabaseConfigured, supabase } from './supabase'

async function getAccessToken() {
  if (!supabase) throw new Error('Supabase não configurado.')
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()
  if (error || !session?.access_token) {
    throw new Error('Sessão expirada. Faça login novamente.')
  }
  return session.access_token
}

async function checkSupabaseAllowlist(email) {
  if (!supabase || !email) return false
  const { data, error } = await supabase
    .from('email_admins')
    .select('email, nome')
    .eq('email', email.trim().toLowerCase())
    .maybeSingle()

  if (error) {
    throw new Error(
      'Não foi possível consultar a allowlist (email_admins) no Supabase. Verifique se a migration SQL foi executada.',
    )
  }
  return Boolean(data)
}

async function callServerEmailsApi(payload) {
  const token = await getAccessToken()
  const response = await fetch('/api/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => null)
  if (!data || typeof data !== 'object') {
    throw new Error(`Erro de comunicação com /api/emails (HTTP ${response.status}).`)
  }
  if (!response.ok || !data.ok) {
    throw new Error(data.erro || `Falha na requisição (HTTP ${response.status}).`)
  }
  return data
}

export const emailService = {
  isFullMockMode,
  isSupabaseConfigured,

  async getBackendStatus() {
    if (isFullMockMode) {
      return {
        mode: 'mock',
        source: 'local-mock',
        appsScriptConfigured: false,
        supabaseConfigured: isSupabaseConfigured,
      }
    }

    try {
      const response = await fetch('/api/emails', { method: 'GET' })
      const data = await response.json().catch(() => null)
      if (data?.ok) {
        return {
          mode: data.mode === 'mock' ? 'mock' : 'live',
          source: 'server',
          appsScriptConfigured: Boolean(data.apps_script_configured),
          supabaseConfigured: Boolean(data.supabase_configured),
        }
      }
    } catch {
      // fallback if server status check fails
    }

    return {
      mode: 'live',
      source: 'server',
      appsScriptConfigured: true,
      supabaseConfigured: isSupabaseConfigured,
    }
  },

  async getSessionState() {
    if (isFullMockMode) {
      return mockBackend.getSession()
    }
    if (!supabase) {
      return { user: null, isAdmin: false, configMissing: true }
    }

    const {
      data: { session },
      error,
    } = await supabase.auth.getSession()

    if (error || !session?.user) {
      return { user: null, isAdmin: false }
    }

    const isAdmin = await checkSupabaseAllowlist(session.user.email)
    return { user: session.user, isAdmin }
  },

  async signIn(email, password) {
    if (isFullMockMode) {
      return mockBackend.signIn(email, password)
    }
    if (!supabase) {
      throw new Error('Supabase não configurado neste ambiente.')
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      if (error.message?.toLowerCase().includes('invalid login')) {
        throw new Error('E-mail ou senha inválidos.')
      }
      throw new Error(error.message || 'Não foi possível autenticar no Supabase.')
    }

    const isAdmin = await checkSupabaseAllowlist(data.user?.email)
    return { user: data.user, isAdmin }
  },

  async signOut() {
    if (isFullMockMode) {
      return mockBackend.signOut()
    }
    if (supabase) {
      await supabase.auth.signOut()
    }
  },

  async listCampaigns() {
    if (isFullMockMode) {
      return mockBackend.listCampaigns()
    }
    if (!supabase) return []

    const { data, error } = await supabase
      .from('email_campaigns')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200)

    if (error) {
      throw new Error(
        error.message || 'Erro ao carregar histórico de campanhas no Supabase.',
      )
    }
    return data || []
  },

  async getCampaign(campaignId) {
    if (isFullMockMode) {
      return mockBackend.getCampaign(campaignId)
    }
    if (!supabase) return null

    const { data, error } = await supabase
      .from('email_campaigns')
      .select('*')
      .eq('campaign_id', campaignId)
      .maybeSingle()

    if (error) {
      throw new Error(error.message || 'Erro ao carregar campanha no Supabase.')
    }
    return data || null
  },

  async sendCampaign(payload) {
    if (isFullMockMode) {
      return mockBackend.sendCampaign(payload)
    }
    return callServerEmailsApi({
      acao: 'enviar',
      ...payload,
    })
  },

  async fetchCampaignStatus(campaignId, options = {}) {
    if (isFullMockMode) {
      return mockBackend.fetchCampaignStatus(campaignId, options)
    }
    return callServerEmailsApi({
      acao: 'status',
      campaign_id: campaignId,
      register_if_missing: Boolean(options.registerIfMissing),
    })
  },
}

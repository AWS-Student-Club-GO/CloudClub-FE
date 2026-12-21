import { createClient } from '@supabase/supabase-js'
import { simulateAppsScript } from './_lib/mockEngine.js'
import { validateSendPayload, validateStatusPayload } from './_lib/validation.js'

const json = (body, status = 200) => Response.json(body, { status })

function getConfig() {
  const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim() || ''
  const appsScriptToken = process.env.APPS_SCRIPT_TOKEN?.trim() || ''
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim()
  const supabaseAnonKey = (
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ''
  ).trim()
  const isMock = process.env.MOCK_EMAIL_API === 'true'

  return {
    appsScriptUrl,
    appsScriptToken,
    supabaseUrl,
    supabaseAnonKey,
    isMock,
  }
}

export async function GET() {
  const { appsScriptUrl, appsScriptToken, supabaseUrl, supabaseAnonKey, isMock } = getConfig()
  return json({
    ok: true,
    mode: isMock ? 'mock' : 'live',
    apps_script_configured: Boolean(appsScriptUrl && appsScriptToken),
    supabase_configured: Boolean(supabaseUrl && supabaseAnonKey),
  })
}

async function authenticateAdmin(request, supabaseUrl, supabaseAnonKey) {
  const authorization = request.headers.get('authorization') || ''
  const match = authorization.match(/^Bearer\s+(.+)$/i)
  if (!match) {
    return { error: json({ ok: false, erro: 'Token de autenticação ausente.' }, 401) }
  }

  const accessToken = match[1].trim()
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  })

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser(accessToken)

  if (authError || !user?.email) {
    return {
      error: json({ ok: false, erro: 'Sessão inválida ou expirada. Faça login novamente.' }, 401),
    }
  }

  const normalizedEmail = user.email.trim().toLowerCase()
  const { data: adminRow, error: adminError } = await supabase
    .from('email_admins')
    .select('email, nome')
    .eq('email', normalizedEmail)
    .maybeSingle()

  if (adminError) {
    console.error('Falha ao consultar allowlist email_admins:', adminError.message)
    return {
      error: json(
        {
          ok: false,
          erro: 'Não foi possível verificar permissões no Supabase. Verifique se a migration foi aplicada.',
        },
        503,
      ),
    }
  }

  if (!adminRow) {
    return {
      error: json(
        {
          ok: false,
          erro: 'Acesso negado: seu e-mail não está autorizado na allowlist de disparos.',
        },
        403,
      ),
    }
  }

  return { supabase, user, admin: adminRow }
}

async function callAppsScript(appsScriptUrl, appsScriptToken, payload) {
  const response = await fetch(appsScriptUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, token: appsScriptToken }),
    signal: AbortSignal.timeout(50_000),
  })

  const rawText = await response.text()
  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch {
    throw new Error('INVALID_JSON_RESPONSE')
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('INVALID_JSON_RESPONSE')
  }

  return parsed
}

export async function POST(request) {
  const { appsScriptUrl, appsScriptToken, supabaseUrl, supabaseAnonKey, isMock } = getConfig()

  if (!supabaseUrl || !supabaseAnonKey) {
    return json(
      { ok: false, erro: 'Supabase não configurado no servidor (SUPABASE_URL / SUPABASE_ANON_KEY).' },
      503,
    )
  }

  const auth = await authenticateAdmin(request, supabaseUrl, supabaseAnonKey)
  if (auth.error) return auth.error

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ ok: false, erro: 'Corpo JSON inválido.' }, 400)
  }

  if (body.acao !== 'enviar' && body.acao !== 'status') {
    return json({ ok: false, erro: 'Campo "acao" deve ser "enviar" ou "status".' }, 400)
  }

  const validation =
    body.acao === 'enviar' ? validateSendPayload(body) : validateStatusPayload(body)
  if (!validation.valid) {
    return json({ ok: false, erro: validation.erro }, 400)
  }

  if (!isMock && (!appsScriptUrl || !appsScriptToken)) {
    return json(
      {
        ok: false,
        erro: 'Integração com o Google Apps Script não configurada (APPS_SCRIPT_URL / APPS_SCRIPT_TOKEN).',
      },
      503,
    )
  }

  let result
  try {
    result = isMock
      ? simulateAppsScript(validation.payload)
      : await callAppsScript(appsScriptUrl, appsScriptToken, validation.payload)
  } catch (error) {
    console.error('Falha ao chamar o Apps Script:', error?.message || error?.name)
    const isInvalidJson = error?.message === 'INVALID_JSON_RESPONSE'
    return json(
      {
        ok: false,
        erro: isInvalidJson
          ? 'O Apps Script retornou uma resposta inválida (não-JSON). Verifique a implantação do Web App.'
          : 'Serviço de e-mail indisponível ou tempo esgotado. Tente novamente mantendo o mesmo campaign_id.',
      },
      502,
    )
  }

  // O Apps Script costuma responder HTTP 200 mesmo em erro: validamos o campo "ok"
  if (!result.ok) {
    return json(
      {
        ok: false,
        erro: typeof result.erro === 'string' && result.erro ? result.erro : 'Erro ao processar solicitação na API.',
      },
      400,
    )
  }

  const nowIso = new Date().toISOString()

  if (body.acao === 'enviar') {
    const enfileirados = Number.isFinite(Number(result.enfileirados))
      ? Math.max(0, Number(result.enfileirados))
      : validation.payload.destinatarios.length
    const invalidos = Array.isArray(result.invalidos) ? result.invalidos : []

    const { data: savedCampaign, error: dbError } = await auth.supabase
      .from('email_campaigns')
      .insert({
        campaign_id: validation.payload.campaign_id,
        tipo: validation.payload.tipo,
        titulo: validation.payload.titulo,
        descricao: validation.payload.descricao,
        botao_texto: validation.payload.botao?.texto || null,
        botao_url: validation.payload.botao?.url || null,
        remetente: validation.payload.remetente,
        total_destinatarios: validation.payload.destinatarios.length,
        enfileirados,
        invalidos,
        status_pendente: enfileirados,
        status_enviando: 0,
        status_enviado: 0,
        status_erro: 0,
        last_status_at: nowIso,
        created_by: auth.user.id,
        created_by_email: auth.user.email.toLowerCase(),
      })
      .select()
      .single()

    if (dbError) {
      console.error('Campanha enfileirada, mas falhou ao gravar no Supabase:', dbError.message)
    }

    return json({
      ...result,
      mode: isMock ? 'mock' : 'live',
      campaign: savedCampaign || null,
      db_warning: dbError
        ? 'A campanha foi enfileirada no Apps Script, mas houve falha ao salvar no histórico do Supabase.'
        : undefined,
    })
  }

  // acao === 'status'
  const statusObj = result.status && typeof result.status === 'object' ? result.status : {}
  const pendente = Math.max(0, Number(statusObj.pendente) || 0)
  const enviando = Math.max(0, Number(statusObj.enviando) || 0)
  const enviado = Math.max(0, Number(statusObj.enviado) || 0)
  const erro = Math.max(0, Number(statusObj.erro) || 0)

  const { data: updatedRows, error: updateError } = await auth.supabase
    .from('email_campaigns')
    .update({
      status_pendente: pendente,
      status_enviando: enviando,
      status_enviado: enviado,
      status_erro: erro,
      last_status_at: nowIso,
    })
    .eq('campaign_id', validation.payload.campaign_id)
    .select()

  let campaignRecord = Array.isArray(updatedRows) && updatedRows.length > 0 ? updatedRows[0] : null

  if (!updateError && !campaignRecord && body.register_if_missing === true) {
    const inferredTotal = pendente + enviando + enviado + erro
    const { data: insertedCampaign } = await auth.supabase
      .from('email_campaigns')
      .insert({
        campaign_id: validation.payload.campaign_id,
        tipo: 'informativo',
        titulo: `Campanha importada (${validation.payload.campaign_id})`,
        descricao:
          'Campanha adicionada ao histórico via consulta por ID. O conteúdo original não é retornado pela API do Apps Script.',
        remetente: 'Importada por ID',
        total_destinatarios: inferredTotal,
        enfileirados: inferredTotal,
        invalidos: [],
        status_pendente: pendente,
        status_enviando: enviando,
        status_enviado: enviado,
        status_erro: erro,
        last_status_at: nowIso,
        created_by: auth.user.id,
        created_by_email: auth.user.email.toLowerCase(),
      })
      .select()
      .single()

    campaignRecord = insertedCampaign || null
  }

  return json({
    ...result,
    mode: isMock ? 'mock' : 'live',
    status: { pendente, enviando, enviado, erro },
    campaign: campaignRecord,
  })
}

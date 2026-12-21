import { createHash, timingSafeEqual } from 'node:crypto'

const json = (body, status = 200) => Response.json(body, { status })
const sha256 = (value) => createHash('sha256').update(value).digest()

// Repassa o disparo ao Apps Script. O token dele fica só no servidor;
// quem chama se identifica com "Authorization: Bearer <EMAIL_ADMIN_KEY>".
export async function POST(request) {
  const { APPS_SCRIPT_URL, APPS_SCRIPT_TOKEN, EMAIL_ADMIN_KEY } = process.env
  if (!APPS_SCRIPT_URL || !APPS_SCRIPT_TOKEN || !EMAIL_ADMIN_KEY) {
    return json({ ok: false, erro: 'Disparo de e-mails não configurado' }, 503)
  }

  const authorization = request.headers.get('authorization') || ''
  if (!timingSafeEqual(sha256(authorization), sha256(`Bearer ${EMAIL_ADMIN_KEY}`))) {
    return json({ ok: false, erro: 'Não autorizado' }, 401)
  }

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ ok: false, erro: 'JSON inválido' }, 400)
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, token: APPS_SCRIPT_TOKEN }),
      signal: AbortSignal.timeout(50_000),
    })
    const result = await response.json()
    return json(result, result.ok ? 200 : 400)
  } catch (error) {
    console.error('Falha ao chamar o Apps Script:', error.name)
    return json({ ok: false, erro: 'Serviço de e-mail indisponível' }, 502)
  }
}

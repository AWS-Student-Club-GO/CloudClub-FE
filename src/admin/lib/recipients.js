export const MAX_TITLE_LENGTH = 200
export const MAX_DESCRIPTION_LENGTH = 20_000
export const MAX_RECIPIENTS = 5_000
export const BATCH_SIZE = 100
export const BATCH_INTERVAL_MINUTES = 5
export const GMAIL_DAILY_QUOTA = 100
export const WORKSPACE_DAILY_QUOTA = 1_500

export const CAMPAIGN_TYPES = [
  {
    value: 'informativo',
    label: 'Informativo',
    description: 'Novidades da comunidade, conteúdos técnicos e recados gerais.',
    accent: 'blue',
  },
  {
    value: 'aviso',
    label: 'Aviso',
    description: 'Comunicados importantes, confirmação de presença ou mudanças de horário.',
    accent: 'orange',
  },
  {
    value: 'promocional',
    label: 'Promocional',
    description: 'Convites para novos encontros, inscrições abertas e oportunidades.',
    accent: 'purple',
  },
]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim())
}

export function isValidHttpsUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function generateCampaignId() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const randomPart =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `camp-${y}${m}${d}-${randomPart}`
}

function splitCsvLine(line, delimiter) {
  const cells = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  cells.push(current.trim())
  return cells
}

function detectDelimiter(lines) {
  const sample = lines.slice(0, 5)
  let semicolons = 0
  let commas = 0
  let tabs = 0
  for (const line of sample) {
    semicolons += (line.match(/;/g) || []).length
    commas += (line.match(/,/g) || []).length
    tabs += (line.match(/\t/g) || []).length
  }
  if (tabs > semicolons && tabs > commas) return '\t'
  if (semicolons > commas) return ';'
  return ','
}

function looksLikeHeader(cells) {
  const normalized = cells.map((c) => c.toLowerCase().replace(/[^a-z0-9]/g, ''))
  const hasEmailHeader = normalized.some((c) => c === 'email' || c === 'mail' || c === 'e-mail')
  const hasEmailValue = cells.some((c) => c.includes('@'))
  return hasEmailHeader && !hasEmailValue
}

function parseNameAngleEmail(rawLine) {
  const match = rawLine.match(/^"?([^"<]+?)"?\s*<([^>\s]+@[^>\s]+)>$/)
  if (!match) return null
  return {
    nome: match[1].trim(),
    email: match[2].trim(),
  }
}

export function parseRecipientsInput(rawText) {
  const cleanText = (rawText || '').replace(/^\uFEFF/, '')
  const rawLines = cleanText.split(/\r?\n/)

  const nonEmptyEntries = []
  for (let idx = 0; idx < rawLines.length; idx += 1) {
    const trimmed = rawLines[idx].trim()
    if (trimmed) {
      nonEmptyEntries.push({ lineNumber: idx + 1, text: trimmed })
    }
  }

  if (nonEmptyEntries.length === 0) {
    return {
      rawCount: 0,
      valid: [],
      duplicates: [],
      invalid: [],
      headerSkipped: false,
      exceedsLimit: false,
    }
  }

  const delimiter = detectDelimiter(nonEmptyEntries.map((entry) => entry.text))
  let emailIndex = 0
  let nameIndex = 1
  let startIndex = 0
  let headerSkipped = false

  const firstCells = splitCsvLine(nonEmptyEntries[0].text, delimiter)
  if (looksLikeHeader(firstCells)) {
    headerSkipped = true
    startIndex = 1
    const lowerCells = firstCells.map((c) => c.toLowerCase().replace(/[^a-z0-9]/g, ''))
    const foundEmail = lowerCells.findIndex((c) => c === 'email' || c === 'mail')
    const foundName = lowerCells.findIndex(
      (c) => c === 'nome' || c === 'name' || c === 'participante' || c === 'aluno',
    )
    if (foundEmail !== -1) emailIndex = foundEmail
    if (foundName !== -1) nameIndex = foundName
  }

  const seen = new Set()
  const valid = []
  const duplicates = []
  const invalid = []

  for (let i = startIndex; i < nonEmptyEntries.length; i += 1) {
    const { lineNumber, text } = nonEmptyEntries[i]

    let email
    let nome = ''

    const angleParsed = parseNameAngleEmail(text)
    if (angleParsed) {
      email = angleParsed.email
      nome = angleParsed.nome
    } else {
      const cells = splitCsvLine(text, delimiter)
      if (cells.length === 1) {
        email = cells[0]
      } else {
        // Detecta automaticamente se a pessoa colou "Nome, email@dominio.com" sem cabeçalho
        const candidateEmail = cells[emailIndex] || ''
        const candidateName = cells[nameIndex] || ''
        if (!headerSkipped && !candidateEmail.includes('@') && candidateName.includes('@')) {
          email = candidateName
          nome = candidateEmail
        } else {
          email = candidateEmail
          nome = candidateName
        }
      }
    }

    const normalizedEmail = email.trim().toLowerCase()
    const cleanName = nome.trim()

    if (!isValidEmail(normalizedEmail)) {
      invalid.push({
        lineNumber,
        raw: text,
        reason: normalizedEmail ? 'Formato de e-mail inválido' : 'E-mail ausente',
      })
      continue
    }

    if (seen.has(normalizedEmail)) {
      duplicates.push({
        lineNumber,
        email: normalizedEmail,
        nome: cleanName,
      })
      continue
    }

    seen.add(normalizedEmail)
    valid.push(cleanName ? { email: normalizedEmail, nome: cleanName } : { email: normalizedEmail })
  }

  return {
    rawCount: nonEmptyEntries.length - (headerSkipped ? 1 : 0),
    valid,
    duplicates,
    invalid,
    headerSkipped,
    exceedsLimit: valid.length > MAX_RECIPIENTS,
  }
}

export function renderEmailTemplate(text, recipientName) {
  if (!text) return ''
  const replacement = typeof recipientName === 'string' ? recipientName.trim() : ''
  return text.replace(/\{\{\s*nome\s*\}\}/gi, replacement)
}

export function estimateDelivery(count) {
  if (!count || count <= 0) {
    return {
      batches: 0,
      minutes: 0,
      exceedsGmailDaily: false,
      exceedsWorkspaceDaily: false,
    }
  }
  const batches = Math.ceil(count / BATCH_SIZE)
  const minutes = batches * BATCH_INTERVAL_MINUTES
  return {
    batches,
    minutes,
    exceedsGmailDaily: count > GMAIL_DAILY_QUOTA,
    exceedsWorkspaceDaily: count > WORKSPACE_DAILY_QUOTA,
  }
}

export function buildSampleCsv() {
  return [
    'email,nome',
    'ana.silva@exemplo.com,Ana Silva',
    'bruno.costa@exemplo.com,Bruno Costa',
    'carla.mendes@exemplo.com,Carla Mendes',
    'sem.nome@exemplo.com,',
  ].join('\n')
}

export function formatDateTime(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function getCampaignLifecycle(campaign) {
  const pendente = Number(campaign?.status_pendente) || 0
  const enviando = Number(campaign?.status_enviando) || 0
  const enviado = Number(campaign?.status_enviado) || 0
  const erro = Number(campaign?.status_erro) || 0
  const total = Math.max(Number(campaign?.enfileirados) || 0, pendente + enviando + enviado + erro)
  const inProgress = pendente > 0 || enviando > 0

  if (inProgress) {
    return { key: 'running', label: 'Em andamento', accent: 'blue', total, inProgress }
  }
  if (erro > 0 && enviado === 0) {
    return { key: 'error', label: 'Falhou', accent: 'orange', total, inProgress }
  }
  if (erro > 0) {
    return { key: 'partial', label: 'Concluída com erros', accent: 'orange', total, inProgress }
  }
  return { key: 'done', label: 'Concluída', accent: 'green', total, inProgress }
}

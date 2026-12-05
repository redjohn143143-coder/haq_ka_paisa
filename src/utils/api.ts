const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

export interface ExtractResponse {
  ok: true
  documentType: string
  fields: {
    accountHolderName: { value: string | null; confidence: number }
    bankName: { value: string | null; confidence: number }
    branchName: { value: string | null; confidence: number }
    accountNumberLast4: { value: string | null; confidence: number }
    lastEntryDate: { value: string | null; confidence: number }
  }
  warnings: string[]
}

async function readResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(typeof body.message === 'string' ? body.message : `Request failed (${response.status})`)
  }
  return body as T
}

export async function extractDocument(file: File, language: string): Promise<ExtractResponse> {
  const form = new FormData()
  form.append('image', file)
  form.append('language', language)
  const response = await fetch(`${API_BASE}/api/extract`, { method: 'POST', body: form })
  return readResponse<ExtractResponse>(response)
}

export async function fetchNameVariants(name: string): Promise<string[]> {
  const response = await fetch(`${API_BASE}/api/variants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
  const result = await readResponse<{ ok: true; variants: string[] }>(response)
  return result.variants
}

export async function fetchClaimLetter(input: {
  language: string
  claimant: { name: string; relationship: string; address: string; phone: string }
  deceased: { name: string; dateOfDeath: string }
  bank: { name: string; branch: string; address: string }
  accountHint?: string
  checklistScenarioId: string
}): Promise<string> {
  const response = await fetch(`${API_BASE}/api/letter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, assetId: 'bank_deposit' }),
  })
  const result = await readResponse<{ ok: true; subject: string; lines: string[]; footer: string }>(response)
  const lines = result.lines.some((line) => line.toLowerCase().startsWith('subject:'))
    ? result.lines
    : [`Subject: ${result.subject}`, ...result.lines]
  return [...lines, result.footer]
    .filter(Boolean)
    .join('\n')
}

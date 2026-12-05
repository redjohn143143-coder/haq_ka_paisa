import { BANK_MERGERS } from '../data/knowledgeBase'
import type {
  BankMergerInfo,
  ChecklistItem,
  ClaimProfile,
  Language,
  RelationshipId,
} from '../types/claim'

export const RELATIONSHIP_LABELS: Record<
  RelationshipId,
  Record<Language, string>
> = {
  grandfather: {
    en: 'Grandfather (Dadaji / Thatha)',
    hi: 'दादाजी / नानाजी',
    kn: 'ತಾತ (Dadaji / Thatha)',
  },
  grandmother: {
    en: 'Grandmother (Dadi / Ajji)',
    hi: 'दादीजी / नानीजी',
    kn: 'ಅಜ್ಜಿ (Dadi / Ajji)',
  },
  father: {
    en: 'Father (Pita / Appa)',
    hi: 'पिताजी',
    kn: 'ತಂದೆ (Appa)',
  },
  mother: {
    en: 'Mother (Mata / Amma)',
    hi: 'माताजी',
    kn: 'ತಾಯಿ (Amma)',
  },
  spouse: {
    en: 'Spouse (Husband / Wife)',
    hi: 'जीवनसाथी (पति / पत्नी)',
    kn: 'ಪತಿ / ಪತ್ನಿ',
  },
  other: {
    en: 'Other Relative',
    hi: 'अन्य परिजन',
    kn: 'ಇತರ ಸಂಬಂಧಿಕರು',
  },
}

export function findMergedBank(query: string): BankMergerInfo | null {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return null

  for (const bank of BANK_MERGERS) {
    if (
      bank.legacyName.toLowerCase().includes(normalized) ||
      normalized.includes(bank.legacyName.toLowerCase()) ||
      bank.aliases.some(
        (alias) => normalized.includes(alias) || alias.includes(normalized),
      )
    ) {
      return bank
    }
  }
  return null
}

const PHONETIC_SWAPS: Array<[RegExp, string]> = [
  [/choudhary/gi, 'Chaudhary'],
  [/chaudhary/gi, 'Choudhary'],
  [/subramanian/gi, 'Subramanyam'],
  [/subramanyam/gi, 'Subramanian'],
  [/rao/gi, 'Raw'],
  [/nair/gi, 'Nayar'],
  [/sharma/gi, 'Sarma'],
  [/verma/gi, 'Varma'],
  [/varma/gi, 'Verma'],
  [/murthy/gi, 'Murti'],
  [/lakshmi/gi, 'Laxmi'],
  [/laxmi/gi, 'Lakshmi'],
  [/shanta/gi, 'Shantha'],
  [/ramachandra/gi, 'Ramchandra'],
]

const HONORIFIC_PREFIX = /^(late|shri|sri|smt|mr|mrs|ms|dr)\.?\s+/i

export function generateNameVariants(rawName: string): string[] {
  const cleaned = rawName
    .replace(HONORIFIC_PREFIX, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return []

  const parts = cleaned.split(' ').filter(Boolean)
  const variants = new Set<string>()
  variants.add(cleaned)

  if (parts.length >= 2) {
    const first = parts[0]
    const last = parts[parts.length - 1]
    const middle = parts.slice(1, -1)

    // Initials + Last Name (e.g., R. C. Rao / R. Rao)
    const allInitials = parts
      .slice(0, -1)
      .map((p) => `${p[0].toUpperCase()}.`)
      .join(' ')
    variants.add(`${allInitials} ${last}`)
    variants.add(`${first[0].toUpperCase()}. ${last}`)
    variants.add(`${first[0].toUpperCase()}${middle.map((m) => m[0].toUpperCase()).join('')} ${last}`)

    // Surname first (common in older passbooks)
    variants.add(`${last} ${parts.slice(0, -1).join(' ')}`)

    // First + Last without middle name
    if (middle.length > 0) {
      variants.add(`${first} ${last}`)
      variants.add(`${first} ${middle.map((m) => `${m[0].toUpperCase()}.`).join(' ')} ${last}`)
    }
  }

  // Phonetic / spelling variations commonly found in legacy Indian registers
  for (const [pattern, replacement] of PHONETIC_SWAPS) {
    if (pattern.test(cleaned)) {
      variants.add(cleaned.replace(pattern, replacement))
    }
  }

  // With Shri / Smt prefix for older physical ledgers
  variants.add(`Shri ${cleaned}`)

  return Array.from(variants).slice(0, 9)
}

export function buildPersonalizedChecklist(profile: ClaimProfile): ChecklistItem[] {
  const items: ChecklistItem[] = [
    {
      id: 'portal-search',
      title: 'Search all name variants on matched official portals',
      detail:
        'Test initials-first and surname-first spellings on RBI UDGAM (and IEPFA / Bima Bharosa / MITRA if selected). Note down any reference ID.',
      tag: 'Portal Step',
    },
    {
      id: 'death-cert-kyc',
      title: 'Gather Death Certificate & Claimant KYC',
      detail:
        'Keep the official municipal/panchayat death certificate, your photo ID, and a copy of your active bank passbook/cancelled cheque ready for bank verification.',
      tag: 'Identity',
    },
  ]

  if (profile.document.mergedInto) {
    items.push({
      id: 'merged-bank-visit',
      title: `Route claim to ${profile.document.mergedInto.currentBank} (merged from ${profile.document.mergedInto.legacyName})`,
      detail: profile.document.mergedInto.note,
      tag: 'Branch Visit',
    })
  }

  if (profile.nomineeStatus === 'nominee_yes') {
    items.push({
      id: 'rbi-nominee-fasttrack',
      title: 'Use RBI 2025 Simplified Nominee Claim Path',
      detail:
        'Under 2025 RBI directions, registered nominees do not require a court succession certificate. Track bank acknowledgement against the reported 15-day settlement deadline.',
      tag: 'RBI 2025 Rule',
    })
  } else {
    items.push({
      id: 'rbi-no-nominee',
      title: 'Prepare Legal Heir Declaration / Indemnity (No Succession Cert. for simplified slabs)',
      detail:
        'If no nominee is recorded, banks provide a standard Claim Form + Legal Heir Declaration / NOC from co-heirs under RBI simplified threshold guidelines before asking for court certificates.',
      tag: 'RBI 2025 Rule',
    })
  }

  if (profile.assetTypes.includes('shares')) {
    items.push({
      id: 'iepfa-five',
      title: 'File IEPFA-5 online & forward physical dossier to company RTA',
      detail:
        'After locating dividends or shares on iepfa.gov.in, submit Form IEPF-5 and send self-attested copies to the company Nodal Officer.',
      tag: 'Portal Step',
    })
  }

  items.push({
    id: 'submit-letter',
    title: 'Submit the generated Claim Letter at the home/nodal branch',
    detail:
      'Carry originals for in-person verification only. Never share OTPs or pay an agent commission — banks verify and credit claims directly.',
    tag: 'Branch Visit',
  })

  return items
}

export function generateClaimLetter(
  profile: ClaimProfile,
  variants: string[],
): string {
  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const targetBank = profile.document.mergedInto
    ? `${profile.document.mergedInto.currentBank} (Successor to ${profile.document.mergedInto.legacyName})`
    : profile.document.detectedBank || '[Bank / Insurer / Institution Name]'

  const branchLine = profile.document.branchHint || profile.cityState || '[Branch Name & City]'
  const deceased = profile.deceasedName.trim() || '[Deceased Family Member Name]'
  const claimant = profile.claimantName.trim() || '[Your Full Name]'
  const refNo = profile.document.accountOrPolicyRef || '[Passbook / FD / Policy / Folio No. if known]'

  const nomineeLine =
    profile.nomineeStatus === 'nominee_yes'
      ? 'I am submitting this claim as the registered Nominee / authorized family claimant.'
      : 'No nominee is currently visible on the surviving old records; I am applying as a legal heir / family claimant and request your standard simplified claim form & co-heir NOC format.'

  const variantBlock =
    variants.length > 0
      ? variants.map((v, idx) => `   ${idx + 1}. ${v}`).join('\n')
      : '   1. [Name as per old record]'

  return `Date: ${today}

To,
The Branch Manager / Nodal Officer (Unclaimed Deposits & Deceased Claims),
${targetBank}
${branchLine}

Subject: Request for Trace & Settlement of Deceased Family Member’s Unclaimed Account / Assets
Ref: Late ${deceased} | Old Record Ref: ${refNo}

Respected Sir / Madam,

I am writing as the ${profile.relationship.toUpperCase()} / family member of Late ${deceased}${profile.cityState ? ` (formerly residing in ${profile.cityState})` : ''}, whose old account/instrument was active around ${profile.yearsActive || 'earlier years'}.

${nomineeLine}

As old ledgers and RBI UDGAM / DEAF records sometimes carry initials or alternate spellings, kindly check your core banking and DEAF archives against the following name variants:
${variantBlock}

In accordance with the RBI 2025 Claim Directions for Settlement of Claims in respect of Deceased Customers (including simplified documentation without insisting on a court succession certificate within applicable norms and the 15-day settlement timeline), I request you to:
1. Confirm the current status and balance of the account(s) / deposit(s) linked to the above details${profile.document.mergedInto ? ` (including legacy ${profile.document.mergedInto.legacyName} records merged into ${profile.document.mergedInto.currentBank})` : ''}.
2. Provide the official Deceased Claim Application Form and confirm the exact checklist of documents required from our family.

Enclosures (Copies for Verification — Originals to be shown in person):
- Copy of Official Death Certificate of Late ${deceased}
- Copy of old Passbook / Deposit Receipt / Policy Paper (where available)
- Copy of Claimant’s Photo ID & Active Bank Account Details for direct credit
- Family Relationship / Co-Heir details (as required by the bank)

Thanking you,

Yours sincerely,
${claimant}
Location: ${profile.cityState || '[City, State]'}
Contact Phone / Email: [Enter at branch submission]

---
Drafted locally with Haq Ka Paisa (Safe by Design: Zero OTP / Zero Aadhaar stored).
Final verification and settlement are performed exclusively by the concerned bank/institution.`
}

export function detectDocumentHeuristics(fileName: string): {
  docType: string
  detectedBank: string
  accountOrPolicyRef: string
  branchHint: string
  extractedLines: string[]
} {
  const lower = fileName.toLowerCase()
  const matchedMerger = findMergedBank(lower)

  let docType = 'Old Financial Document'
  if (lower.includes('passbook') || lower.includes('pb')) docType = 'Passbook'
  else if (lower.includes('fd') || lower.includes('deposit')) docType = 'FD Receipt'
  else if (lower.includes('lic') || lower.includes('policy') || lower.includes('insur'))
    docType = 'Insurance Policy'
  else if (lower.includes('share') || lower.includes('cert') || lower.includes('folio'))
    docType = 'Share Certificate'

  let detectedBank = matchedMerger?.legacyName || ''
  if (!detectedBank) {
    if (lower.includes('sbi') || lower.includes('state bank')) detectedBank = 'State Bank of India (SBI)'
    else if (lower.includes('canara')) detectedBank = 'Canara Bank'
    else if (lower.includes('bob') || lower.includes('baroda')) detectedBank = 'Bank of Baroda'
    else if (lower.includes('pnb') || lower.includes('punjab')) detectedBank = 'Punjab National Bank (PNB)'
    else if (lower.includes('lic')) detectedBank = 'Life Insurance Corporation (LIC)'
    else detectedBank = 'Bank / Institution from uploaded image (confirm below)'
  }

  return {
    docType,
    detectedBank,
    accountOrPolicyRef: 'Detected from uploaded document — verify printed number before submission',
    branchHint: 'Verify branch stamp / IFSC on page 1',
    extractedLines: [
      `FILE SCANNED LOCALLY: ${fileName}`,
      `DOCUMENT TYPE DETECTED: ${docType.toUpperCase()}`,
      `INSTITUTION MATCH: ${detectedBank.toUpperCase()}`,
      matchedMerger
        ? `MERGER ALERT: ${matchedMerger.legacyName.toUpperCase()} → ${matchedMerger.currentBank.toUpperCase()} (${matchedMerger.mergerYear})`
        : 'STATUS: READY FOR PORTAL SEARCH & BRANCH CLAIM LETTER',
    ],
  }
}

export function speakText(text: string, lang: Language, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false
  }
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN'
    utterance.rate = 0.95
    if (onEnd) {
      utterance.onend = onEnd
      utterance.onerror = onEnd
    }
    window.speechSynthesis.speak(utterance)
    return true
  } catch {
    return false
  }
}

export function stopSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

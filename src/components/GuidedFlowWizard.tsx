import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Landmark,
  Mic,
  MicOff,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  Upload,
  Volume2,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { OFFICIAL_PORTALS, SAMPLE_DOCUMENTS } from '../data/knowledgeBase'
import type { CopyBundle } from '../data/translations'
import type {
  AssetCategory,
  ClaimProfile,
  Language,
  NomineeStatus,
  RelationshipId,
  SampleDocument,
} from '../types/claim'
import {
  RELATIONSHIP_LABELS,
  buildPersonalizedChecklist,
  detectDocumentHeuristics,
  findMergedBank,
  generateClaimLetter,
  generateNameVariants,
  speakText,
} from '../utils/claimLogic'
import { extractDocument, fetchClaimLetter, fetchNameVariants } from '../utils/api'
import { ScrollReveal } from './ScrollReveal'
import type { RevealDirection } from './ScrollReveal'

interface GuidedFlowWizardProps {
  lang: Language
  copy: CopyBundle['wizard']
  profile: ClaimProfile
  setProfile: React.Dispatch<React.SetStateAction<ClaimProfile>>
  activeStep: number
  setActiveStep: React.Dispatch<React.SetStateAction<number>>
  onSelectSample: (sample: SampleDocument, jumpToStep?: number) => void
}

const ASSET_OPTIONS: Array<{ id: AssetCategory; label: string; hint: string }> = [
  { id: 'bank', label: 'Bank Savings / FD', hint: 'RBI UDGAM' },
  { id: 'insurance', label: 'LIC / Insurance', hint: 'Bima Bharosa' },
  { id: 'shares', label: 'Shares / Dividends', hint: 'IEPFA' },
  { id: 'mutual_funds', label: 'Mutual Funds', hint: 'SEBI MITRA' },
  { id: 'epf', label: 'Provident Fund', hint: 'EPFO' },
]

const NOMINEE_OPTIONS: Array<{ id: NomineeStatus; label: string; sub: string }> = [
  {
    id: 'nominee_yes',
    label: 'Yes, nominee is named',
    sub: 'RBI 2025: no succession certificate needed',
  },
  {
    id: 'nominee_no',
    label: 'No nominee recorded',
    sub: 'Uses simplified Legal Heir / Co-heir NOC path',
  },
  {
    id: 'unsure',
    label: 'Not sure / old papers',
    sub: 'We include search + bank verification steps',
  },
]

interface BrowserSpeechRecognition {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

export function GuidedFlowWizard({
  lang,
  copy,
  profile,
  setProfile,
  activeStep,
  setActiveStep,
  onSelectSample,
}: GuidedFlowWizardProps) {
  const [isListening, setIsListening] = useState(false)
  const [voiceNote, setVoiceNote] = useState<string>('')
  const [isScanning, setIsScanning] = useState(false)
  const [customVariantInput, setCustomVariantInput] = useState('')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [apiVariants, setApiVariants] = useState<string[]>([])
  const [apiLetter, setApiLetter] = useState<string | null>(null)
  const [scanMessage, setScanMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const variants = useMemo(() => {
    const auto = generateNameVariants(profile.deceasedName)
    return Array.from(new Set([...auto, ...apiVariants, ...profile.customVariants]))
  }, [profile.deceasedName, profile.customVariants, apiVariants])

  useEffect(() => {
    let cancelled = false
    const name = profile.deceasedName.trim()
    setApiVariants([])
    if (name) {
      void fetchNameVariants(name)
        .then((result) => { if (!cancelled) setApiVariants(result) })
        .catch(() => { /* Keep the local variants available if the API is offline. */ })
    }
    return () => { cancelled = true }
  }, [profile.deceasedName])

  const matchedPortals = useMemo(() => {
    if (profile.assetTypes.length === 0) return OFFICIAL_PORTALS
    return OFFICIAL_PORTALS.filter((p) => profile.assetTypes.includes(p.id))
  }, [profile.assetTypes])

  const checklist = useMemo(() => buildPersonalizedChecklist(profile), [profile])

  const localLetterText = useMemo(
    () => generateClaimLetter(profile, variants),
    [profile, variants],
  )
  const letterText = apiLetter ?? localLetterText

  const completedCount = checklist.filter((item) =>
    profile.checkedIds.includes(item.id),
  ).length

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev))
      }, 1800)
    } catch {
      setCopiedKey(null)
    }
  }

  const handleVoiceNameCapture = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition
    }
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition

    if (!SpeechRec) {
      setVoiceNote(
        'Browser microphone speech-to-text is unavailable here — filled sample name "Ramachandra Rao" so you can test right away.',
      )
      if (!profile.deceasedName.trim()) {
        setProfile((prev) => ({ ...prev, deceasedName: 'Ramachandra Rao' }))
      }
      return
    }

    try {
      const rec = new SpeechRec()
      rec.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN'
      rec.interimResults = false
      rec.maxAlternatives = 1
      setIsListening(true)
      setVoiceNote('')

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim()
        if (transcript) {
          setProfile((prev) => ({ ...prev, deceasedName: transcript }))
          setVoiceNote(`Heard: "${transcript}"`)
        }
      }
      rec.onerror = () => {
        setIsListening(false)
        setVoiceNote('Could not access microphone. You can type the name or click a demo scenario below.')
      }
      rec.onend = () => {
        setIsListening(false)
      }
      rec.start()
    } catch {
      setIsListening(false)
      setVoiceNote('Microphone permission unavailable; type name or choose a demo below.')
    }
  }

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setScanMessage('Choose a JPEG, PNG, or WebP image. PDF scanning is not supported yet.')
      return
    }
    setIsScanning(true)
    setScanMessage('')
    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : undefined
    const heuristics = detectDocumentHeuristics(file.name)
    let extracted: Awaited<ReturnType<typeof extractDocument>> | null = null
    let extractionIssue = ''
    try {
      extracted = await extractDocument(file, lang)
    } catch (error) {
      extractionIssue = error instanceof Error ? error.message : 'Document scan failed.'
    }

    const detectedBank = extracted?.fields.bankName.value || heuristics.detectedBank
    const accountLast4 = extracted?.fields.accountNumberLast4.value
    const extractedName = extracted?.fields.accountHolderName.value
    const extractedBranch = extracted?.fields.branchName.value
    const detectedType = extracted?.documentType || heuristics.docType

    {
      setProfile((prev) => ({
        ...prev,
        ...(extractedName ? { deceasedName: extractedName } : {}),
        document: {
          mode: 'upload',
          fileName: file.name,
          previewUrl,
          docType: detectedType,
          detectedBank,
          mergedInto: findMergedBank(detectedBank),
          accountOrPolicyRef: accountLast4 ? `Last 4 digits: ${accountLast4}` : heuristics.accountOrPolicyRef,
          branchHint: extractedBranch || heuristics.branchHint,
          extractedLines: extracted
            ? [
                `Document type: ${detectedType}`,
                ...(extractedName ? [`Name found: ${extractedName}`] : []),
                ...(detectedBank ? [`Institution found: ${detectedBank}`] : []),
                ...(extractedBranch ? [`Branch found: ${extractedBranch}`] : []),
                ...(accountLast4 ? [`Account ending: ${accountLast4}`] : []),
              ]
            : heuristics.extractedLines,
          confidenceNote: extracted
            ? 'Scanned by the backend. Check every field against the original document; only the last four account digits are shown.'
            : 'Automatic scan was unavailable; showing filename-based demo hints. Confirm all details manually.',
        },
      }))
      setIsScanning(false)
      setScanMessage(extractionIssue ? `Automatic scan unavailable: ${extractionIssue}` : '')
    }
  }

  const toggleAsset = (asset: AssetCategory) => {
    setProfile((prev) => {
      const exists = prev.assetTypes.includes(asset)
      const next = exists
        ? prev.assetTypes.filter((a) => a !== asset)
        : [...prev.assetTypes, asset]
      return { ...prev, assetTypes: next }
    })
  }

  const toggleCheck = (id: string) => {
    setProfile((prev) => {
      const exists = prev.checkedIds.includes(id)
      const next = exists
        ? prev.checkedIds.filter((c) => c !== id)
        : [...prev.checkedIds, id]
      return { ...prev, checkedIds: next }
    })
  }

  const handleDownloadLetter = () => {
    const blob = new Blob([letterText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const slug = (profile.deceasedName || 'family-claim')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
    link.href = url
    link.download = `haq-ka-paisa-claim-${slug}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleAddCustomVariant = () => {
    const val = customVariantInput.trim()
    if (!val) return
    setProfile((prev) => ({
      ...prev,
      customVariants: Array.from(new Set([...prev.customVariants, val])),
    }))
    setCustomVariantInput('')
  }

  const handleReadNextSteps = () => {
    const targetBank = profile.document.mergedInto
      ? `${profile.document.mergedInto.currentBank}, which merged with ${profile.document.mergedInto.legacyName}`
      : profile.document.detectedBank || 'the concerned bank'
    const summary =
      lang === 'hi'
        ? `हक़ का पैसा गाइड। ${profile.deceasedName || 'परिजन'} के लिए ${variants.length} नाम विकल्प तैयार हैं। ${targetBank} में आरबीआई 2025 नियमों के तहत अपना क्लेम पत्र जमा करें।`
        : lang === 'kn'
          ? `ಹಕ್ಕಿನ ಹಣ ಮಾರ್ಗದರ್ಶಿ. ${profile.deceasedName || 'ಕುಟುಂಬದವರ'} ಹೆಸರಿನ ${variants.length} ರೂಪಗಳು ಸಿದ್ಧವಾಗಿವೆ. ${targetBank} ಶಾಖೆಯಲ್ಲಿ ನಿಮ್ಮ ಕ್ಲೇಮ್ ಪತ್ರ ಸಲ್ಲಿಸಿ.`
          : `Haq Ka Paisa summary. We prepared ${variants.length} name search variants for ${profile.deceasedName || 'your family member'}. Submit your claim letter at ${targetBank} under RBI 2025 directions.`
    speakText(summary, lang)
  }

  const handleOpenLetter = async () => {
    setApiLetter(null)
    if (
      profile.assetTypes.includes('bank') &&
      profile.nomineeStatus === 'nominee_yes' &&
      profile.claimantName.trim() &&
      profile.deceasedName.trim()
    ) {
      try {
        const bankName = profile.document.mergedInto?.currentBank || profile.document.detectedBank || 'Bank'
        const result = await fetchClaimLetter({
          language: lang,
          claimant: {
            name: profile.claimantName.trim(),
            relationship: RELATIONSHIP_LABELS[profile.relationship].en,
            address: 'Not provided',
            phone: 'Not provided',
          },
          deceased: { name: profile.deceasedName.trim(), dateOfDeath: 'Not provided' },
          bank: {
            name: bankName,
            branch: profile.document.branchHint || profile.cityState || 'Not provided',
            address: 'Not provided',
          },
          accountHint: profile.document.accountOrPolicyRef.match(/\d{4}$/)?.[0] || 'Not provided',
          checklistScenarioId: 'with_nominee',
        })
        setApiLetter(result)
      } catch {
        setApiLetter(null)
      }
    }
    setActiveStep(3)
  }

  return (
    <section id="guided-flow" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="zoom" className="no-print mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-civic">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base text-ink-muted">{copy.sub}</p>
        </ScrollReveal>

        {/* 4-Step Interactive Tab Bar */}
        <div className="no-print mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {copy.steps.map((step, index) => {
            const isActive = activeStep === index
            const isCompleted = activeStep > index
            const dirs: RevealDirection[] = ['left', 'bottom', 'top', 'right']
            return (
              <ScrollReveal
                key={step.num}
                direction={dirs[index] ?? 'bottom'}
                delayMs={index * 75}
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 active:scale-[0.98] ${
                    isActive
                      ? 'border-brass/60 bg-emerald-deep text-ink shadow-lg'
                      : isCompleted
                        ? 'border-emerald-civic/50 bg-[#121f1a] text-ink hover:border-emerald-civic'
                        : 'border-ink/12 bg-[#121f1a]/80 text-ink hover:border-ink/30'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-brass' : 'text-emerald-civic'
                      }`}
                    >
                      {step.num} {step.code}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-civic" />
                    )}
                  </div>
                  <span className="mt-2 font-display text-base font-semibold sm:text-lg">
                    {step.label}
                  </span>
                  <span
                    className={`mt-0.5 text-xs ${
                      isActive ? 'text-ink/80' : 'text-ink-muted'
                    }`}
                  >
                    {step.desc}
                  </span>
                </button>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Active Step Container */}
        <div
          key={`wizard-step-${activeStep}`}
          className="animate-step-pop mt-6 rounded-3xl border border-ink/12 bg-[#121f1a] p-5 shadow-xl sm:p-8"
        >
          {/* STEP 1: TAP */}
          {activeStep === 0 && (
            <div className="no-print space-y-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {copy.step1Title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{copy.step1Prompt}</p>
                </div>

                {/* Quick sample scenario pills */}
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {copy.demoPillsLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_DOCUMENTS.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => onSelectSample(sample)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-brass/45 bg-brass-soft/80 px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-brass-soft"
                      >
                        <Sparkles className="h-3 w-3 text-brass" />
                        <span>{sample.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Relationship cards */}
              <div>
                <label className="block text-sm font-semibold text-ink">
                  {copy.relationLabel}
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  {(Object.keys(RELATIONSHIP_LABELS) as RelationshipId[]).map((relId) => {
                    const selected = profile.relationship === relId
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({ ...prev, relationship: relId }))
                        }
                        className={`rounded-xl border px-3 py-3 text-left text-xs font-semibold transition-all sm:text-sm ${
                          selected
                            ? 'border-emerald-civic bg-emerald-civic/18 text-brass ring-2 ring-emerald-civic/30'
                            : 'border-ink/12 bg-[#0c1612] text-ink hover:border-ink/30'
                        }`}
                      >
                        {RELATIONSHIP_LABELS[relId][lang]}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Names & City inputs */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="deceased-name"
                      className="text-sm font-semibold text-ink"
                    >
                      {copy.deceasedNameLabel}
                    </label>
                    <button
                      type="button"
                      onClick={handleVoiceNameCapture}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        isListening
                          ? 'animate-pulse-gentle bg-terracotta text-white'
                          : 'bg-emerald-civic/10 text-emerald-civic hover:bg-emerald-civic/20'
                      }`}
                    >
                      {isListening ? (
                        <MicOff className="h-3.5 w-3.5" />
                      ) : (
                        <Mic className="h-3.5 w-3.5" />
                      )}
                      <span>{isListening ? copy.voiceListening : copy.voiceBtn}</span>
                    </button>
                  </div>
                  <input
                    id="deceased-name"
                    type="text"
                    value={profile.deceasedName}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, deceasedName: e.target.value }))
                    }
                    placeholder={copy.deceasedNamePlaceholder}
                    className="mt-2 w-full rounded-xl border border-ink/20 bg-[#0c1612] px-4 py-3 text-base text-ink outline-none transition-colors focus:border-emerald-civic focus:bg-[#162620]"
                  />
                  {voiceNote && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-civic">
                      {voiceNote}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="claimant-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    {copy.claimantNameLabel}
                  </label>
                  <input
                    id="claimant-name"
                    type="text"
                    value={profile.claimantName}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, claimantName: e.target.value }))
                    }
                    placeholder={copy.claimantNamePlaceholder}
                    className="mt-2 w-full rounded-xl border border-ink/20 bg-[#0c1612] px-4 py-3 text-base text-ink outline-none transition-colors focus:border-emerald-civic focus:bg-[#162620]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city-state"
                    className="block text-sm font-semibold text-ink"
                  >
                    {copy.cityLabel}
                  </label>
                  <input
                    id="city-state"
                    type="text"
                    value={profile.cityState}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, cityState: e.target.value }))
                    }
                    placeholder={copy.cityPlaceholder}
                    className="mt-2 w-full rounded-xl border border-ink/20 bg-[#0c1612] px-4 py-3 text-base text-ink outline-none transition-colors focus:border-emerald-civic focus:bg-[#162620]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="years-active"
                    className="block text-sm font-semibold text-ink"
                  >
                    {copy.yearsLabel}
                  </label>
                  <input
                    id="years-active"
                    type="text"
                    value={profile.yearsActive}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, yearsActive: e.target.value }))
                    }
                    placeholder="e.g., 1995–2010"
                    className="mt-2 w-full rounded-xl border border-ink/20 bg-[#0c1612] px-4 py-3 text-base text-ink outline-none transition-colors focus:border-emerald-civic focus:bg-[#162620]"
                  />
                </div>
              </div>

              {/* Nominee Status */}
              <div>
                <label className="block text-sm font-semibold text-ink">
                  {copy.nomineeLabel}
                </label>
                <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {NOMINEE_OPTIONS.map((opt) => {
                    const selected = profile.nomineeStatus === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({ ...prev, nomineeStatus: opt.id }))
                        }
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          selected
                            ? 'border-emerald-civic bg-emerald-civic/10 ring-2 ring-emerald-civic/25'
                            : 'border-ink/12 bg-parchment/45 hover:border-ink/30'
                        }`}
                      >
                        <p className="text-sm font-semibold text-ink">{opt.label}</p>
                        <p className="mt-0.5 text-xs text-ink-muted">{opt.sub}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Asset categories */}
              <div>
                <label className="block text-sm font-semibold text-ink">
                  {copy.assetsLabel}
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {ASSET_OPTIONS.map((asset) => {
                    const active = profile.assetTypes.includes(asset.id)
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => toggleAsset(asset.id)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                          active
                            ? 'border-brass/50 bg-emerald-deep text-ink shadow-xs'
                            : 'border-ink/15 bg-[#0c1612] text-ink hover:border-ink/35'
                        }`}
                      >
                        {active && <Check className="h-4 w-4 text-brass" />}
                        <span>{asset.label}</span>
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                            active
                              ? 'bg-white/15 text-brass'
                              : 'bg-parchment-deep text-ink-muted'
                          }`}
                        >
                          {asset.hint}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex justify-end border-t border-ink/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-civic px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-deep"
                >
                  <span>{copy.nextBtn}: 02 ▣ Capture</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CAPTURE */}
          {activeStep === 1 && (
            <div className="no-print space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {copy.step2Title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-ink-muted">
                    {copy.step2Desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-civic/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-civic">
                  <ShieldCheck className="h-4 w-4" />
                  {copy.localOnlyBadge}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Dropzone + Sample picker */}
                <div className="space-y-4 lg:col-span-6">
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      handleFileUpload(e.dataTransfer.files?.[0])
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/25 bg-parchment/55 px-6 py-9 text-center transition-all hover:border-emerald-civic hover:bg-parchment"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0])}
                    />
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-deep text-brass shadow-xs transition-transform group-hover:scale-105">
                      <Camera className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-ink">
                      {copy.uploadPrompt}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{copy.uploadSub}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-[#162620] px-3 py-1.5 text-xs font-semibold text-ink">
                      <Upload className="h-3.5 w-3.5" />
                      Choose Photo / Scan
                    </span>
                  </div>
                  {scanMessage && <p role="status" className="text-xs text-terracotta">{scanMessage}</p>}

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {copy.samplesLabel}
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {SAMPLE_DOCUMENTS.map((sample) => {
                        const isSelected =
                          profile.document.mode === 'sample' &&
                          profile.document.fileName === sample.title
                        return (
                          <button
                            key={sample.id}
                            type="button"
                            onClick={() => onSelectSample(sample, 1)}
                            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                              isSelected
                                ? 'border-emerald-civic bg-emerald-civic/15 ring-2 ring-emerald-civic/25'
                                : 'border-ink/12 bg-[#0c1612] hover:border-ink/30'
                            }`}
                          >
                            <div>
                              <p className="text-sm font-semibold text-ink">
                                {sample.title}
                              </p>
                              <p className="text-xs text-ink-muted">
                                {sample.subtitle}
                              </p>
                            </div>
                            <span className="rounded-md bg-[#182923] px-2 py-1 font-mono text-[11px] font-semibold text-brass shadow-2xs">
                              {sample.docType}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Live Extraction + Merger Resolution Panel */}
                <div className="space-y-4 lg:col-span-6">
                  <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-emerald-deep p-5 text-ink">
                    {isScanning && (
                      <div className="scan-beam pointer-events-none absolute right-0 left-0 h-1 bg-brass shadow-[0_0_14px_#e09f3e]" />
                    )}

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brass">
                        {isScanning
                          ? 'Scanning document locally…'
                          : 'Extracted Ledger Intelligence'}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px]">
                        {profile.document.mode === 'none'
                          ? 'Awaiting doc'
                          : profile.document.docType}
                      </span>
                    </div>

                    {profile.document.previewUrl && (
                      <div className="mt-3 overflow-hidden rounded-xl border border-ink/20 bg-black/30">
                        <img
                          src={profile.document.previewUrl}
                          alt="Uploaded document preview"
                          className="max-h-40 w-full object-contain"
                        />
                      </div>
                    )}

                    <div className="mt-4 space-y-1.5 rounded-xl bg-black/35 p-3.5 font-mono text-xs text-ink/90">
                      {profile.document.extractedLines.length > 0 ? (
                        profile.document.extractedLines.map((line) => (
                          <div key={line} className="leading-relaxed">
                            {line}
                          </div>
                        ))
                      ) : (
                        <p className="text-ink-muted">
                          Upload a passbook/FD image or click an illustrative sample on the left — or enter the bank name manually below.
                        </p>
                      )}
                    </div>

                    {profile.document.mergedInto && (
                      <div className="mt-4 rounded-xl border border-brass/50 bg-brass/15 p-3.5">
                        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brass">
                          <Building2 className="h-4 w-4" />
                          <span>
                            Bank Merger Detected ({profile.document.mergedInto.mergerYear})
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {profile.document.mergedInto.legacyName} →{' '}
                          {profile.document.mergedInto.currentBank}
                        </p>
                        <p className="mt-1 text-xs text-ink/85">
                          {profile.document.mergedInto.note}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Manual confirmation / override fields */}
                  <div className="grid grid-cols-1 gap-3 rounded-2xl border border-ink/12 bg-[#0c1612] p-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink-muted">
                        Detected / Suspected Bank or Insurer
                      </label>
                      <input
                        type="text"
                        value={profile.document.detectedBank}
                        onChange={(e) => {
                          const val = e.target.value
                          const mergedInto = findMergedBank(val)
                          setProfile((prev) => ({
                            ...prev,
                            document: {
                              ...prev.document,
                              detectedBank: val,
                              mergedInto,
                            },
                          }))
                        }}
                        placeholder="e.g., Syndicate Bank, Vijaya Bank, SBI"
                        className="mt-1 w-full rounded-lg border border-ink/20 bg-[#162620] px-3 py-2 text-sm text-ink outline-none focus:border-emerald-civic"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-muted">
                        Old Account / Policy / Folio Ref
                      </label>
                      <input
                        type="text"
                        value={profile.document.accountOrPolicyRef}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            document: {
                              ...prev.document,
                              accountOrPolicyRef: e.target.value,
                            },
                          }))
                        }
                        placeholder="Optional if unknown"
                        className="mt-1 w-full rounded-lg border border-ink/20 bg-[#162620] px-3 py-2 text-sm text-ink outline-none focus:border-emerald-civic"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ink/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStep(0)}
                  className="inline-flex items-center gap-2 rounded-xl border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-parchment"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-civic px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-deep"
                >
                  <span>{copy.nextBtn}: 03 ✓ Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: GUIDE */}
          {activeStep === 2 && (
            <div className="no-print space-y-7">
              <div className="border-b border-ink/10 pb-5">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {copy.step3Title}
                </h3>
                {profile.document.mergedInto && (
                  <div className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-xl border border-brass/40 bg-brass-soft px-3.5 py-2 text-xs font-semibold text-ink">
                    <Landmark className="h-4 w-4 text-brass" />
                    <span>
                      Merged Bank Routing: <strong>{profile.document.mergedInto.legacyName}</strong> is now{' '}
                      <strong>{profile.document.mergedInto.currentBank}</strong>
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left column: Name Variants + Matched Official Portals */}
                <div className="space-y-6 lg:col-span-6">
                  {/* Name Variants */}
                  <div className="rounded-2xl border border-ink/12 bg-[#0c1612] p-5">
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {copy.variantsTitle}
                    </h4>
                    <p className="mt-1 text-xs text-ink-muted">{copy.variantsSub}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {variants.length > 0 ? (
                        variants.map((variant) => (
                          <button
                            key={variant}
                            type="button"
                            onClick={() => copyToClipboard(variant, `var-${variant}`)}
                            className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-[#162620] px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-emerald-civic"
                          >
                            <span>{variant}</span>
                            {copiedKey === `var-${variant}` ? (
                              <Check className="h-3.5 w-3.5 text-emerald-civic" />
                            ) : (
                              <Copy className="h-3 w-3 text-ink-muted" />
                            )}
                          </button>
                        ))
                      ) : (
                        <p className="text-xs text-terracotta">
                          Enter a name in Step 01 to generate searchable variants.
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <input
                        type="text"
                        value={customVariantInput}
                        onChange={(e) => setCustomVariantInput(e.target.value)}
                        placeholder="Add village/maiden spelling..."
                        className="flex-1 rounded-lg border border-ink/20 bg-[#162620] px-3 py-1.5 text-xs text-ink outline-none focus:border-emerald-civic"
                      />
                      <button
                        type="button"
                        onClick={handleAddCustomVariant}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-civic px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#25a072]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>

                  {/* Matched Official Portals */}
                  <div className="rounded-2xl border border-ink/12 bg-[#0c1612] p-5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-lg font-semibold text-ink">
                        {copy.portalsTitle}
                      </h4>
                      <span className="rounded-full bg-emerald-civic/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-civic">
                        OFFICIAL LINKS ONLY
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      {matchedPortals.map((portal) => (
                        <div
                          key={portal.id}
                          className="rounded-xl border border-ink/10 bg-[#162620] p-3.5 shadow-2xs"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-bold text-ink">{portal.name}</p>
                              <p className="font-mono text-[11px] text-ink-muted">
                                {portal.regulator}
                              </p>
                            </div>
                            <a
                              href={portal.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-civic px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-deep"
                            >
                              <span>{portal.displayUrl}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="mt-2 text-xs text-ink-muted">{portal.covers}</p>
                          <p className="mt-1.5 rounded-md bg-parchment px-2.5 py-1.5 text-[11px] font-medium text-ink">
                            Tip: {portal.searchTip}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column: Interactive Claim Checklist */}
                <div className="rounded-2xl border border-ink/12 bg-[#0c1612] p-5 lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {copy.checklistTitle}
                    </h4>
                    <span className="font-mono text-xs font-bold text-emerald-civic">
                      {completedCount} / {checklist.length} done
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className="h-full rounded-full bg-emerald-civic transition-all duration-300"
                      style={{
                        width: `${checklist.length ? (completedCount / checklist.length) * 100 : 0}%`,
                      }}
                    />
                  </div>

                  <div className="mt-4 space-y-3">
                    {checklist.map((item) => {
                      const checked = profile.checkedIds.includes(item.id)
                      return (
                        <label
                          key={item.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                            checked
                              ? 'border-emerald-civic/45 bg-emerald-civic/12'
                              : 'border-ink/10 bg-[#162620] hover:border-ink/25'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCheck(item.id)}
                            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-emerald-civic"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  checked ? 'line-through text-ink-muted' : 'text-ink'
                                }`}
                              >
                                {item.title}
                              </span>
                              <span className="rounded-md bg-parchment-deep px-2 py-0.5 font-mono text-[10px] font-semibold text-ink">
                                {item.tag}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                              {item.detail}
                            </p>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-ink/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-parchment"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleOpenLetter()}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-civic px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-deep"
                >
                  <span>{copy.nextBtn}: 04 ↓ Download Letter</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: DOWNLOAD LETTER */}
          {activeStep === 3 && (
            <div className="space-y-6">
              <div className="no-print flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {copy.step4Title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-ink-muted">
                    {copy.step4Desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleReadNextSteps}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-ink/20 bg-parchment px-3.5 py-2 text-xs font-semibold text-ink hover:bg-parchment-deep"
                  >
                    <Volume2 className="h-4 w-4 text-emerald-civic" />
                    <span>{copy.speakSummaryBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => copyToClipboard(letterText, 'letter')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-ink/20 bg-[#162620] px-3.5 py-2 text-xs font-semibold text-ink hover:bg-parchment-deep"
                  >
                    {copiedKey === 'letter' ? (
                      <Check className="h-4 w-4 text-emerald-civic" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>{copiedKey === 'letter' ? copy.copiedBtn : copy.copyBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadLetter}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-civic px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#25a072]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{copy.downloadBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brass px-4 py-2 text-xs font-semibold text-[#070d0b] shadow-xs hover:bg-[#f5bf66]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{copy.printBtn}</span>
                  </button>
                </div>
              </div>

              {/* Letter Paper Preview (also prints cleanly via .print-only-letter) */}
              <div className="print-only-letter rounded-2xl border border-ink/15 bg-[#0b1512] p-6 shadow-inner sm:p-10">
                <div className="no-print mb-4 flex items-center justify-between border-b border-ink/10 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-ink-muted">
                    <FileText className="h-4 w-4 text-emerald-civic" />
                    <span>FORMAL DECEASED CLAIM LETTER • PRINT-READY DRAFT</span>
                  </div>
                  <span className="rounded-full bg-emerald-civic/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-civic">
                    CITES RBI 2025 DIRECTIONS
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">
                  {letterText}
                </pre>
              </div>

              <div className="no-print flex items-center justify-between border-t border-ink/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-parchment"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{copy.backBtn}</span>
                </button>
                <span className="font-mono text-xs text-ink-muted">
                  No OTP • No Aadhaar/PAN • Take printed letter + originals to bank branch
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

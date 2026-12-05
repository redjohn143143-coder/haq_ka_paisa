import { useState } from 'react'
import { BeforeAfterAndTrust } from './components/BeforeAfterAndTrust'
import { CrisisAndTimeline } from './components/CrisisAndTimeline'
import { DadajiChatbot } from './components/DadajiChatbot'
import { Footer } from './components/Footer'
import { GuidedFlowWizard } from './components/GuidedFlowWizard'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ScrollProgressBar } from './components/ScrollReveal'
import { SAMPLE_DOCUMENTS } from './data/knowledgeBase'
import { TRANSLATIONS } from './data/translations'
import type { BankMergerInfo, ClaimProfile, Language, SampleDocument } from './types/claim'
import { findMergedBank, speakText, stopSpeech } from './utils/claimLogic'

const INITIAL_PROFILE: ClaimProfile = {
  relationship: 'grandfather',
  deceasedName: 'Ramachandra Rao',
  claimantName: '',
  cityState: 'Bengaluru, Karnataka',
  yearsActive: '1994–2008',
  nomineeStatus: 'unsure',
  assetTypes: ['bank'],
  customVariants: [],
  checkedIds: [],
  document: {
    mode: 'none',
    fileName: '',
    docType: 'Passbook',
    detectedBank: 'Syndicate Bank',
    mergedInto: findMergedBank('Syndicate Bank'),
    accountOrPolicyRef: '',
    branchHint: '',
    extractedLines: [],
    confidenceNote: '',
  },
}

export function App() {
  const [lang, setLang] = useState<Language>('en')
  const [profile, setProfile] = useState<ClaimProfile>(INITIAL_PROFILE)
  const [activeStep, setActiveStep] = useState<number>(0)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const copy = TRANSLATIONS[lang]

  const scrollToFlow = () => {
    const el = document.getElementById('guided-flow')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectSample = (sample: SampleDocument, jumpToStep?: number) => {
    const mergedInto = findMergedBank(sample.detectedBank)
    setProfile((prev) => ({
      ...prev,
      relationship: sample.relationship,
      deceasedName: sample.deceasedName,
      cityState: sample.cityState,
      yearsActive: sample.yearsActive,
      nomineeStatus: sample.nomineeStatus,
      assetTypes: sample.assetTypes,
      document: {
        mode: 'sample',
        fileName: sample.title,
        docType: sample.docType,
        detectedBank: sample.detectedBank,
        mergedInto,
        accountOrPolicyRef: sample.accountOrPolicyRef,
        branchHint: sample.branchHint,
        extractedLines: sample.extractedLines,
        confidenceNote: 'Illustrative sample document loaded locally.',
      },
    }))
    if (typeof jumpToStep === 'number') {
      setActiveStep(jumpToStep)
    }
  }

  const handleLoadQuickDemo = () => {
    handleSelectSample(SAMPLE_DOCUMENTS[0], 1)
    scrollToFlow()
  }

  const handleUseMergedBank = (bank: BankMergerInfo) => {
    setProfile((prev) => ({
      ...prev,
      assetTypes: prev.assetTypes.includes('bank')
        ? prev.assetTypes
        : ['bank', ...prev.assetTypes],
      document: {
        ...prev.document,
        mode: prev.document.mode === 'none' ? 'sample' : prev.document.mode,
        detectedBank: bank.legacyName,
        mergedInto: bank,
        extractedLines: [
          `LEGACY INSTITUTION: ${bank.legacyName.toUpperCase()}`,
          `MERGED INTO (${bank.mergerYear}): ${bank.currentBank.toUpperCase()}`,
          `ROUTING: SUBMIT CLAIM AT ${bank.currentBank.toUpperCase()}`,
        ],
      },
    }))
    setActiveStep(2)
    scrollToFlow()
  }

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeech()
      setIsSpeaking(false)
      return
    }
    const overview = `${copy.hero.titleLine1} ${copy.hero.titleLine2} ${copy.hero.subtitle}`
    const started = speakText(overview, lang, () => setIsSpeaking(false))
    setIsSpeaking(started)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-parchment text-ink">
      <ScrollProgressBar />
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        copy={copy.nav}
        isSpeaking={isSpeaking}
        onToggleSpeak={handleToggleSpeak}
      />

      <main>
        <HeroSection
          copy={copy.hero}
          onLoadQuickDemo={handleLoadQuickDemo}
        />

        <CrisisAndTimeline copy={copy.crisis} />

        <GuidedFlowWizard
          lang={lang}
          copy={copy.wizard}
          profile={profile}
          setProfile={setProfile}
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          onSelectSample={handleSelectSample}
        />

        <BeforeAfterAndTrust
          copy={copy.compare}
          onUseMergedBank={handleUseMergedBank}
        />
      </main>

      <Footer copy={copy.footer} />

      <DadajiChatbot lang={lang} />
    </div>
  )
}

export default App

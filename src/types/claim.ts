export type Language = 'en' | 'hi' | 'kn'

export type RelationshipId =
  | 'grandfather'
  | 'grandmother'
  | 'father'
  | 'mother'
  | 'spouse'
  | 'other'

export type AssetCategory = 'bank' | 'insurance' | 'shares' | 'mutual_funds' | 'epf'

export type NomineeStatus = 'nominee_yes' | 'nominee_no' | 'unsure'

export interface BankMergerInfo {
  legacyName: string
  aliases: string[]
  currentBank: string
  mergerYear: string
  note: string
}

export interface SampleDocument {
  id: string
  title: string
  subtitle: string
  docType: 'Passbook' | 'FD Receipt' | 'Insurance Policy' | 'Share Certificate'
  deceasedName: string
  relationship: RelationshipId
  cityState: string
  yearsActive: string
  nomineeStatus: NomineeStatus
  assetTypes: AssetCategory[]
  detectedBank: string
  accountOrPolicyRef: string
  branchHint: string
  extractedLines: string[]
}

export interface UploadedDocumentState {
  mode: 'none' | 'sample' | 'upload'
  fileName: string
  previewUrl?: string
  docType: string
  detectedBank: string
  mergedInto?: BankMergerInfo | null
  accountOrPolicyRef: string
  branchHint: string
  extractedLines: string[]
  confidenceNote: string
}

export interface OfficialPortal {
  id: AssetCategory
  name: string
  regulator: string
  url: string
  displayUrl: string
  covers: string
  searchTip: string
}

export interface ChecklistItem {
  id: string
  title: string
  detail: string
  tag: 'RBI 2025 Rule' | 'Identity' | 'Portal Step' | 'Branch Visit'
}

export interface ClaimProfile {
  relationship: RelationshipId
  deceasedName: string
  claimantName: string
  cityState: string
  yearsActive: string
  nomineeStatus: NomineeStatus
  assetTypes: AssetCategory[]
  customVariants: string[]
  checkedIds: string[]
  document: UploadedDocumentState
}

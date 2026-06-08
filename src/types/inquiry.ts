export type InquiryStatus =
  | 'pending'
  | 'email-draft'
  | 'sent'
  | 'read'
  | 'replied'
  | 'follow-up'
  | 'quoted'
  | 'rejected'
  | 'converted'

export type CreatorInquiry = {
  id: string
  creatorId: string
  campaignId: string
  mode: 'ai-email' | 'manual'
  status: InquiryStatus
  subject: string
  emailBody: string
  manualScript: string
  quotedPrice?: number
  schedule?: string
  notes?: string
}

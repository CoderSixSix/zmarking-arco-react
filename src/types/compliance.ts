export type ComplianceSeverity = 'low' | 'medium' | 'high'

export type ComplianceCheck = {
  id: string
  campaignId: string
  assetType: '标题' | '脚本' | '口播' | '直播话术' | '图文笔记'
  platform: string
  conclusion: '通过' | '需修改' | '高风险'
  severity: ComplianceSeverity
  issue: string
  suggestion: string
}

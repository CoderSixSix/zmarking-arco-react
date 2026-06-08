export type CampaignOverview = {
  name: string
  brand: string
  category: string
  objective: string
  budget: number
  platforms: string[]
  stage: string
  nextAction: string
  risk: string
  expectedExposure: number
  expectedInteractions: number
  expectedConversions: number
  expectedRoi: number
  progress: number
}

export type PerformanceMetric = {
  platform: string
  exposure: number
  interactions: number
  conversions: number
  roi: number
  contribution: number
}

export type CreatorTier = 'S' | 'A' | 'B' | 'C' | 'Local'

export type CreatorProfile = {
  id: string
  name: string
  platform: string
  tier: CreatorTier
  category: string
  city: string
  followers: number
  avgViews: number
  engagementRate: number
  priceRange: [number, number]
  fulfillmentScore: number
  riskLevel: 'low' | 'medium' | 'high'
  tags: string[]
  recommendation: string
  source: 'agent' | 'manual' | 'history'
  contactStatus: 'unknown' | 'available' | 'mcn' | 'platform-only'
}

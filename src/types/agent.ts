export type AgentSearchTask = {
  id: string
  brief: string
  targetPlatforms: string[]
  keywords: string[]
  status: 'planning' | 'searching' | 'extracting' | 'filtering' | 'completed'
  progress: number
  candidateCount: number
  recommendedCount: number
  riskCount: number
  logs: string[]
}

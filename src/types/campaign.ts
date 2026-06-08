export type CampaignWorkflowStep = {
  title: string
  owner: string
  status: 'finish' | 'process' | 'wait'
  description: string
}

export type CaseStudy = {
  title: string
  platform: string
  objective: string
  result: string
  tags: string[]
}

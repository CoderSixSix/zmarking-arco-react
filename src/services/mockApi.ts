import { agentSearchTask } from '../data/agentSearchLogs'
import { campaignOptions, campaignOverview } from '../data/campaignOverview'
import { complianceChecks } from '../data/complianceChecks'
import { creators } from '../data/creators'
import { inquiries } from '../data/inquiries'
import { performanceReview } from '../data/performanceReview'
import { platforms } from '../data/platforms'
import { quoteItems } from '../data/quoteItems'

const wait = async () => new Promise((resolve) => setTimeout(resolve, 120))

export async function getWorkspaceSummary() {
  await wait()
  return {
    campaignName: campaignOverview.name,
    stage: campaignOverview.stage,
    candidateCreators: agentSearchTask.candidateCount,
    recommendedCreators: agentSearchTask.recommendedCount,
    quoteRecovered: inquiries.filter((item) => item.status === 'quoted').length,
    riskItems: complianceChecks.filter((item) => item.severity !== 'low').length,
    expectedExposure: campaignOverview.expectedExposure,
    expectedRoi: campaignOverview.expectedRoi,
    nextAction: campaignOverview.nextAction,
  }
}

export async function getCampaignOverview() {
  await wait()
  return campaignOverview
}

export async function getCampaigns() {
  await wait()
  return campaignOptions
}

export async function getAgentTask() {
  await wait()
  return agentSearchTask
}

export async function getPlatforms() {
  await wait()
  return platforms
}

export async function getCreators() {
  await wait()
  return creators
}

export async function getInquiries() {
  await wait()
  return inquiries
}

export async function getQuoteItems() {
  await wait()
  return quoteItems
}

export async function getComplianceChecks() {
  await wait()
  return complianceChecks
}

export async function getPerformanceReview() {
  await wait()
  return performanceReview
}

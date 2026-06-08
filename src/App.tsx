import { Divider } from '@arco-design/web-react'
import { BarChart3, MailCheck, SearchCheck, ShieldCheck } from 'lucide-react'
import { AgentSearchConsole } from './components/AgentSearchConsole'
import { AppHeader } from './components/AppHeader'
import { BudgetCalculator } from './components/BudgetCalculator'
import { CampaignCommandCenter } from './components/CampaignCommandCenter'
import { CaseStudyGrid } from './components/CaseStudyGrid'
import { ComplianceReviewPanel } from './components/ComplianceReviewPanel'
import { CreatorLibrary } from './components/CreatorLibrary'
import { CreatorPortalPreview } from './components/CreatorPortalPreview'
import { DemoWorkspace } from './components/DemoWorkspace'
import { HeroConsole } from './components/HeroConsole'
import { InquiryWorkspace } from './components/InquiryWorkspace'
import { MetricCard } from './components/MetricCard'
import { PerformanceReview } from './components/PerformanceReview'
import { PlatformMatrix } from './components/PlatformMatrix'
import { QuoteBreakdown } from './components/QuoteBreakdown'
import { WorkflowTimeline } from './components/WorkflowTimeline'

function App() {
  return (
    <main>
      <AppHeader />
      <HeroConsole />
      <section className="metrics-band" aria-label="ZMarking key metrics">
        <MetricCard title="候选达人" value="126" icon={<SearchCheck size={18} />} />
        <MetricCard title="优先询价" value="18" icon={<MailCheck size={18} />} />
        <MetricCard title="风险过滤" value="9" icon={<ShieldCheck size={18} />} />
        <MetricCard title="预计曝光" value="520" suffix="万" icon={<BarChart3 size={18} />} />
      </section>
      <Divider />
      <DemoWorkspace />
      <CampaignCommandCenter />
      <PlatformMatrix />
      <AgentSearchConsole />
      <CreatorLibrary />
      <InquiryWorkspace />
      <BudgetCalculator />
      <QuoteBreakdown />
      <ComplianceReviewPanel />
      <PerformanceReview />
      <WorkflowTimeline />
      <CaseStudyGrid />
      <CreatorPortalPreview />
      <footer className="app-footer">
        <strong>ZMarking</strong>
        <span>达人检索、询价报价、内容审核和数据复盘统一在一个工作台中完成。</span>
      </footer>
    </main>
  )
}

export default App

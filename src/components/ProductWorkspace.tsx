import {
  Alert,
  Button,
  Card,
  Dropdown,
  Form,
  Input,
  InputNumber,
  Layout,
  Menu,
  Modal,
  Progress,
  Select,
  Space,
  Steps,
  Statistic,
  Table,
  Tag,
  Message,
} from '@arco-design/web-react'
import {
  BarChart3,
  Bot,
  Calculator,
  ChevronDown,
  ClipboardList,
  FileCheck,
  LayoutDashboard,
  MailCheck,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AgentSearchTask } from '../types/agent'
import type { CampaignOverview, PerformanceMetric } from '../types/performance'
import type { ComplianceCheck } from '../types/compliance'
import type { CreatorProfile } from '../types/creator'
import type { CreatorInquiry } from '../types/inquiry'
import type { DomesticPlatform } from '../types/platform'
import type { QuoteItem } from '../types/quote'
import {
  getAgentTask,
  getCampaignOverview,
  getCampaigns,
  getComplianceChecks,
  getCreators,
  getInquiries,
  getPerformanceReview,
  getPlatforms,
  getQuoteItems,
  getWorkspaceSummary,
} from '../services/mockApi'
import { setAppLanguage } from '../i18n'

const { Sider, Content } = Layout
const SearchInput = Input.Search
const Step = Steps.Step

type WorkspaceSummary = Awaited<ReturnType<typeof getWorkspaceSummary>>
type ViewKey = 'overview' | 'campaign' | 'agent' | 'creators' | 'inquiry' | 'budget' | 'compliance' | 'review'
type Translate = (key: string) => string
type CreateModalType = 'campaign' | 'creator' | 'inquiry' | 'quote' | 'compliance' | 'performance'

const navItems: Array<{ key: ViewKey; labelKey: string; icon: ReactNode }> = [
  { key: 'overview', labelKey: 'nav.overview', icon: <LayoutDashboard size={17} /> },
  { key: 'campaign', labelKey: 'nav.campaign', icon: <ClipboardList size={17} /> },
  { key: 'agent', labelKey: 'nav.agent', icon: <Bot size={17} /> },
  { key: 'creators', labelKey: 'nav.creators', icon: <Users size={17} /> },
  { key: 'inquiry', labelKey: 'nav.inquiry', icon: <MailCheck size={17} /> },
  { key: 'budget', labelKey: 'nav.budget', icon: <Calculator size={17} /> },
  { key: 'compliance', labelKey: 'nav.compliance', icon: <ShieldCheck size={17} /> },
  { key: 'review', labelKey: 'nav.review', icon: <BarChart3 size={17} /> },
]

const workflowSteps: Array<{ key: ViewKey; title: string }> = [
  { key: 'campaign', title: 'Campaign' },
  { key: 'agent', title: 'Agent' },
  { key: 'creators', title: '达人' },
  { key: 'inquiry', title: '询价' },
  { key: 'budget', title: '预算' },
  { key: 'compliance', title: '合规' },
  { key: 'review', title: '复盘' },
]

export function ProductWorkspace() {
  const { t, i18n } = useTranslation()
  const [activeView, setActiveView] = useState<ViewKey>('overview')
  const [summary, setSummary] = useState<WorkspaceSummary | null>(null)
  const [campaigns, setCampaigns] = useState<CampaignOverview[]>([])
  const [campaign, setCampaign] = useState<CampaignOverview | null>(null)
  const [agentTask, setAgentTask] = useState<AgentSearchTask | null>(null)
  const [platforms, setPlatforms] = useState<DomesticPlatform[]>([])
  const [creators, setCreators] = useState<CreatorProfile[]>([])
  const [inquiries, setInquiries] = useState<CreatorInquiry[]>([])
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([])
  const [complianceChecks, setComplianceChecks] = useState<ComplianceCheck[]>([])
  const [performance, setPerformance] = useState<PerformanceMetric[]>([])
  const [creatorKeyword, setCreatorKeyword] = useState('')
  const [createModalType, setCreateModalType] = useState<CreateModalType | null>(null)
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    brand: '',
    category: '',
    objective: '',
    budget: 500000,
    platforms: ['小红书', '抖音'] as string[],
  })
  const [newCreator, setNewCreator] = useState({
    name: '',
    platform: '小红书',
    category: '',
    city: '上海',
    followers: 120000,
    engagementRate: 4.5,
    minPrice: 12000,
    maxPrice: 30000,
    fulfillmentScore: 86,
    tags: '',
  })
  const [newInquiry, setNewInquiry] = useState({
    creatorId: '',
    mode: 'manual' as CreatorInquiry['mode'],
    quotedPrice: 0,
    schedule: '',
    notes: '',
  })
  const [newQuoteItem, setNewQuoteItem] = useState({
    platform: '小红书',
    itemCategory: '达人费用',
    itemName: '',
    unitPrice: 10000,
    quantity: 1,
    notes: '',
  })
  const [newComplianceCheck, setNewComplianceCheck] = useState({
    assetType: '图文笔记' as ComplianceCheck['assetType'],
    platform: '小红书',
    conclusion: '需修改' as ComplianceCheck['conclusion'],
    severity: 'medium' as ComplianceCheck['severity'],
    issue: '',
    suggestion: '',
  })
  const [newPerformanceMetric, setNewPerformanceMetric] = useState({
    platform: '小红书',
    exposure: 100000,
    interactions: 8000,
    conversions: 300,
    roi: 2.2,
    contribution: 10,
  })

  useEffect(() => {
    async function loadWorkspace() {
      const [
        summaryData,
        campaignListData,
        campaignData,
        agentData,
        platformData,
        creatorData,
        inquiryData,
        quoteData,
        complianceData,
        performanceData,
      ] = await Promise.all([
        getWorkspaceSummary(),
        getCampaigns(),
        getCampaignOverview(),
        getAgentTask(),
        getPlatforms(),
        getCreators(),
        getInquiries(),
        getQuoteItems(),
        getComplianceChecks(),
        getPerformanceReview(),
      ])

      setSummary(summaryData)
      setCampaigns(campaignListData)
      setCampaign(campaignData)
      setAgentTask(agentData)
      setPlatforms(platformData)
      setCreators(creatorData)
      setInquiries(inquiryData)
      setQuoteItems(quoteData)
      setComplianceChecks(complianceData)
      setPerformance(performanceData)
    }

    void loadWorkspace()
  }, [])

  const campaignCreators = useMemo(() => {
    if (!campaign) return creators
    return creators.filter((creator) => campaign.platforms.includes(creator.platform))
  }, [campaign, creators])

  const filteredCreators = useMemo(() => {
    return campaignCreators.filter((creator) => {
      if (!creatorKeyword) return true
      return [creator.name, creator.platform, creator.category, creator.city, ...creator.tags].some((item) =>
        item.includes(creatorKeyword),
      )
    })
  }, [campaignCreators, creatorKeyword])

  const campaignInquiries = inquiries.filter((item) => !campaign || item.campaignId === campaign.id)
  const campaignQuoteItems = quoteItems.filter((item) => !campaign || item.campaignId === campaign.id)
  const campaignComplianceChecks = complianceChecks.filter((item) => !campaign || item.campaignId === campaign.id)
  const campaignPerformance = performance.filter((item) => !campaign || item.campaignId === campaign.id)
  const quoteTotal = campaignQuoteItems.reduce((sum, item) => sum + item.total, 0)
  const totalExposure = campaignPerformance.reduce((sum, item) => sum + item.exposure, 0)
  const totalConversions = campaignPerformance.reduce((sum, item) => sum + item.conversions, 0)
  const currentSummary = summary && campaign ? {
    ...summary,
    campaignName: campaign.name,
    stage: campaign.stage,
    candidateCreators: agentTask?.candidateCount || 0,
    recommendedCreators: agentTask?.recommendedCount || 0,
    quoteRecovered: campaignInquiries.filter((item) => item.status === 'quoted' || item.status === 'converted').length,
    riskItems: campaignComplianceChecks.filter((item) => item.severity !== 'low').length,
    expectedExposure: campaign.expectedExposure,
    expectedRoi: campaign.expectedRoi,
    nextAction: campaign.nextAction,
  } : summary
  const currentWorkflowIndex = workflowSteps.findIndex((item) => item.key === activeView)
  const currentStepIndex = currentWorkflowIndex >= 0 ? currentWorkflowIndex : 0
  const nextWorkflowStep = workflowSteps[currentStepIndex + 1]

  const goNextStep = () => {
    if (activeView === 'overview') {
      setActiveView('campaign')
      return
    }

    if (nextWorkflowStep) {
      setActiveView(nextWorkflowStep.key)
    }
  }

  const selectCampaign = (campaignId: string) => {
    const nextCampaign = campaigns.find((item) => item.id === campaignId)
    if (!nextCampaign) return
    setCampaign(nextCampaign)
    setSummary((current) => current ? {
      ...current,
      campaignName: nextCampaign.name,
      stage: nextCampaign.stage,
      expectedExposure: nextCampaign.expectedExposure,
      expectedRoi: nextCampaign.expectedRoi,
      nextAction: nextCampaign.nextAction,
    } : current)
  }

  const updateCampaign = (patch: Partial<CampaignOverview>) => {
    setCampaign((current) => {
      if (!current) return current
      const updated = { ...current, ...patch }
      setCampaigns((items) => items.map((item) => (item.id === updated.id ? updated : item)))
      setSummary((summaryCurrent) => summaryCurrent ? {
        ...summaryCurrent,
        campaignName: updated.name,
        stage: updated.stage,
        expectedExposure: updated.expectedExposure,
        expectedRoi: updated.expectedRoi,
        nextAction: updated.nextAction,
      } : summaryCurrent)
      return updated
    })
  }

  const runAgent = () => {
    setAgentTask((current) => {
      if (!current) return current
      const targetPlatforms = campaign?.platforms.length ? campaign.platforms : current.targetPlatforms
      return {
        ...current,
        status: 'completed',
        progress: 100,
        targetPlatforms,
        candidateCount: Math.max(current.candidateCount, campaignCreators.length + 24),
        recommendedCount: Math.max(current.recommendedCount, Math.min(campaignCreators.length, 8)),
        riskCount: Math.max(current.riskCount, campaignComplianceChecks.filter((item) => item.severity !== 'low').length),
        logs: [
          `已按 ${targetPlatforms.join(' / ')} 更新检索策略`,
          '已完成公开资料抽取与联系方式状态判断',
          '已同步候选达人质量分布和推荐询价名单',
          ...current.logs,
        ].filter((item, index, items) => items.indexOf(item) === index),
      }
    })
    updateCampaign({
      stage: '达人筛选中',
      progress: Math.max(campaign?.progress || 0, 58),
      nextAction: '查看 Agent 推荐达人，并选择合适对象进入询价。',
    })
    setActiveView('agent')
    Message.success('Agent 任务已运行完成')
  }

  const createCampaign = () => {
    if (!newCampaign.name || !newCampaign.brand || !newCampaign.category || newCampaign.platforms.length === 0) {
      Message.warning('请填写 Campaign 名称、品牌、品类和目标平台')
      return
    }

    const createdCampaign: CampaignOverview = {
      id: `camp-${Date.now()}`,
      name: newCampaign.name,
      brand: newCampaign.brand,
      category: newCampaign.category,
      objective: newCampaign.objective || '新品种草与内容转化',
      budget: newCampaign.budget,
      platforms: newCampaign.platforms,
      stage: 'Brief 配置中',
      nextAction: '完善 Brief，并启动 Agent 检索候选达人。',
      risk: '待补充行业规则、平台规则和品牌合规要求。',
      expectedExposure: Math.round(newCampaign.budget * 5.5),
      expectedInteractions: Math.round(newCampaign.budget * 0.35),
      expectedConversions: Math.round(newCampaign.budget * 0.012),
      expectedRoi: 2.2,
      progress: 12,
    }

    setCampaigns((items) => [createdCampaign, ...items])
    setCampaign(createdCampaign)
    setSummary((current) => current ? {
      ...current,
      campaignName: createdCampaign.name,
      stage: createdCampaign.stage,
      expectedExposure: createdCampaign.expectedExposure,
      expectedRoi: createdCampaign.expectedRoi,
      nextAction: createdCampaign.nextAction,
    } : current)
    setActiveView('campaign')
    setCreateModalType(null)
    setNewCampaign({
      name: '',
      brand: '',
      category: '',
      objective: '',
      budget: 500000,
      platforms: ['小红书', '抖音'],
    })
  }

  const createCreator = () => {
    if (!newCreator.name || !newCreator.category) {
      Message.warning('请填写达人名称和垂类')
      return
    }

    const createdCreator: CreatorProfile = {
      id: `creator-${Date.now()}`,
      name: newCreator.name,
      platform: newCreator.platform,
      tier: 'B',
      category: newCreator.category,
      city: newCreator.city,
      followers: newCreator.followers,
      avgViews: Math.round(newCreator.followers * 0.42),
      engagementRate: newCreator.engagementRate,
      priceRange: [newCreator.minPrice, newCreator.maxPrice],
      fulfillmentScore: newCreator.fulfillmentScore,
      riskLevel: 'low',
      tags: newCreator.tags.split(/[,，]/).map((item) => item.trim()).filter(Boolean),
      recommendation: '手动补充达人，可进入询价环节进一步确认报价和档期。',
      source: 'manual',
      contactStatus: 'unknown',
    }

    setCreators((items) => [createdCreator, ...items])
    setCreateModalType(null)
    setNewCreator({
      name: '',
      platform: '小红书',
      category: '',
      city: '上海',
      followers: 120000,
      engagementRate: 4.5,
      minPrice: 12000,
      maxPrice: 30000,
      fulfillmentScore: 86,
      tags: '',
    })
  }

  const createInquiry = () => {
    const creatorId = newInquiry.creatorId || campaignCreators[0]?.id
    if (!creatorId) {
      Message.warning('请先选择或新增达人')
      return
    }

    const createdInquiry: CreatorInquiry = {
      id: `inq-${Date.now()}`,
      creatorId,
      campaignId: campaign?.id || 'current-campaign',
      mode: newInquiry.mode,
      status: newInquiry.quotedPrice ? 'quoted' : 'pending',
      subject: `${campaign?.brand || '品牌'} ${campaign?.category || '项目'} 合作询价`,
      emailBody: '您好，我们希望了解本次合作报价、档期和内容形式。',
      manualScript: '请确认报价、档期、内容形式和可交付素材。',
      quotedPrice: newInquiry.quotedPrice || undefined,
      schedule: newInquiry.schedule,
      notes: newInquiry.notes,
    }

    setInquiries((items) => [createdInquiry, ...items])
    setCreateModalType(null)
    setNewInquiry({
      creatorId: '',
      mode: 'manual',
      quotedPrice: 0,
      schedule: '',
      notes: '',
    })
  }

  const createQuoteItem = () => {
    if (!newQuoteItem.itemName) {
      Message.warning('请填写预算项目名称')
      return
    }
    const subtotal = newQuoteItem.unitPrice * newQuoteItem.quantity
    const serviceFee = Math.round(subtotal * 0.08)
    const tax = Math.round((subtotal + serviceFee) * 0.06)

    const createdQuoteItem: QuoteItem = {
      quoteId: `quote-${Date.now()}`,
      campaignId: campaign?.id || 'current-campaign',
      platform: newQuoteItem.platform,
      itemCategory: newQuoteItem.itemCategory,
      itemName: newQuoteItem.itemName,
      unitPrice: newQuoteItem.unitPrice,
      unit: '项',
      quantity: newQuoteItem.quantity,
      subtotal,
      discount: 0,
      serviceFee,
      tax,
      total: subtotal + serviceFee + tax,
      notes: newQuoteItem.notes,
    }

    setQuoteItems((items) => [createdQuoteItem, ...items])
    setCreateModalType(null)
    setNewQuoteItem({
      platform: '小红书',
      itemCategory: '达人费用',
      itemName: '',
      unitPrice: 10000,
      quantity: 1,
      notes: '',
    })
  }

  const createComplianceCheck = () => {
    if (!newComplianceCheck.issue || !newComplianceCheck.suggestion) {
      Message.warning('请填写发现问题和修改建议')
      return
    }

    const createdCheck: ComplianceCheck = {
      id: `check-${Date.now()}`,
      campaignId: campaign?.id || 'current-campaign',
      assetType: newComplianceCheck.assetType,
      platform: newComplianceCheck.platform,
      conclusion: newComplianceCheck.conclusion,
      severity: newComplianceCheck.severity,
      issue: newComplianceCheck.issue,
      suggestion: newComplianceCheck.suggestion,
    }

    setComplianceChecks((items) => [createdCheck, ...items])
    setCreateModalType(null)
    setNewComplianceCheck({
      assetType: '图文笔记',
      platform: '小红书',
      conclusion: '需修改',
      severity: 'medium',
      issue: '',
      suggestion: '',
    })
  }

  const createPerformanceMetric = () => {
    if (!newPerformanceMetric.platform) return

    setPerformance((items) => [
      {
        campaignId: campaign?.id || 'current-campaign',
        platform: newPerformanceMetric.platform,
        exposure: newPerformanceMetric.exposure,
        interactions: newPerformanceMetric.interactions,
        conversions: newPerformanceMetric.conversions,
        roi: newPerformanceMetric.roi,
        contribution: newPerformanceMetric.contribution,
      },
      ...items.filter((item) => item.campaignId !== (campaign?.id || 'current-campaign') || item.platform !== newPerformanceMetric.platform),
    ])
    setCreateModalType(null)
    setNewPerformanceMetric({
      platform: '小红书',
      exposure: 100000,
      interactions: 8000,
      conversions: 300,
      roi: 2.2,
      contribution: 10,
    })
  }

  const handleCreateConfirm = () => {
    if (createModalType === 'campaign') createCampaign()
    if (createModalType === 'creator') createCreator()
    if (createModalType === 'inquiry') createInquiry()
    if (createModalType === 'quote') createQuoteItem()
    if (createModalType === 'compliance') createComplianceCheck()
    if (createModalType === 'performance') createPerformanceMetric()
  }

  const createModalTitle = {
    campaign: t('workspace.newCampaign'),
    creator: t('workspace.addCreator'),
    inquiry: t('workspace.newInquiry'),
    quote: t('workspace.addQuoteItem'),
    compliance: t('workspace.addComplianceCheck'),
    performance: t('workspace.addMetric'),
  }[createModalType || 'campaign']

  return (
    <Layout className="product-shell">
      <Sider className="product-sider" width={232}>
        <div className="product-brand">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <div>
            <strong>ZMarking</strong>
            <span>{t('workspace.subtitle')}</span>
          </div>
        </div>
        <Menu selectedKeys={[activeView]} onClickMenuItem={(key) => setActiveView(key as ViewKey)}>
          {navItems.map((item) => (
            <Menu.Item key={item.key}>
              <span className="menu-item-label">{item.icon}{t(item.labelKey)}</span>
            </Menu.Item>
          ))}
        </Menu>
      </Sider>

      <Layout>
        <header className="product-topbar">
          <div>
            <span className="eyebrow">{t('workspace.currentCampaign')}</span>
            <Select
              className="campaign-switcher"
              value={campaign?.id}
              onChange={selectCampaign}
              placeholder={t('workspace.loadingCampaign')}
            >
              {campaigns.map((item) => (
                <Select.Option key={item.id} value={item.id}>{item.name}</Select.Option>
              ))}
            </Select>
          </div>
          <Space wrap>
            <Tag color="orange">{currentSummary?.stage || '加载中'}</Tag>
            <Dropdown
              droplist={
                <Menu>
                  <Menu.Item key="zh" onClick={() => setAppLanguage('zh-CN')}>中文</Menu.Item>
                  <Menu.Item key="en" onClick={() => setAppLanguage('en-US')}>English</Menu.Item>
                </Menu>
              }
            >
              <Button>
                {i18n.language === 'en-US' ? 'EN' : '中文'}
                <ChevronDown size={14} />
              </Button>
            </Dropdown>
            <Button onClick={() => setCreateModalType('campaign')}><Plus size={15} />{t('workspace.newCampaign')}</Button>
            <Button type="primary" onClick={() => setActiveView('campaign')}>{t('workspace.viewCampaign')}</Button>
          </Space>
        </header>

        <Content className="product-content">
          <WorkflowGuide
            activeView={activeView}
            campaign={campaign}
            agentTask={agentTask}
            creators={campaignCreators}
            inquiries={campaignInquiries}
            quoteTotal={quoteTotal}
            complianceChecks={campaignComplianceChecks}
            performance={campaignPerformance}
            onOpenView={setActiveView}
          />
          {activeView === 'overview' ? (
            <OverviewView
              summary={currentSummary}
              campaign={campaign}
              complianceChecks={campaignComplianceChecks}
              performance={campaignPerformance}
              onOpenView={setActiveView}
              onNext={goNextStep}
              t={t}
            />
          ) : null}

          {activeView === 'campaign' && campaign ? (
            <CampaignView
              campaign={campaign}
              platforms={platforms}
              onChange={updateCampaign}
              onCreate={() => setCreateModalType('campaign')}
              onNext={goNextStep}
              t={t}
            />
          ) : null}
          {activeView === 'agent' && agentTask ? <AgentView agentTask={agentTask} onRun={runAgent} onNext={goNextStep} t={t} /> : null}
          {activeView === 'creators' ? (
            <CreatorsView
              creators={filteredCreators}
              keyword={creatorKeyword}
              onKeywordChange={setCreatorKeyword}
              onCreate={() => setCreateModalType('creator')}
              onNext={goNextStep}
              t={t}
            />
          ) : null}
          {activeView === 'inquiry' ? (
            <InquiryView inquiries={campaignInquiries} creators={campaignCreators} onCreate={() => setCreateModalType('inquiry')} onNext={goNextStep} t={t} />
          ) : null}
          {activeView === 'budget' ? (
            <BudgetView quoteItems={campaignQuoteItems} quoteTotal={quoteTotal} onCreate={() => setCreateModalType('quote')} onNext={goNextStep} t={t} />
          ) : null}
          {activeView === 'compliance' ? (
            <ComplianceView checks={campaignComplianceChecks} onCreate={() => setCreateModalType('compliance')} onNext={goNextStep} t={t} />
          ) : null}
          {activeView === 'review' ? (
            <ReviewView
              performance={campaignPerformance}
              totalExposure={totalExposure}
              totalConversions={totalConversions}
              onCreate={() => setCreateModalType('performance')}
              t={t}
            />
          ) : null}
        </Content>
      </Layout>
      <Modal
        title={createModalTitle}
        visible={Boolean(createModalType)}
        onOk={handleCreateConfirm}
        onCancel={() => setCreateModalType(null)}
        okText={createModalType === 'campaign' ? t('workspace.createAndEnter') : t('workspace.add')}
        cancelText={t('workspace.cancel')}
      >
        <Form layout="vertical">
          {createModalType === 'campaign' ? (
            <>
              <Form.Item label="Campaign 名称" required>
                <Input value={newCampaign.name} onChange={(name) => setNewCampaign((current) => ({ ...current, name }))} />
              </Form.Item>
              <Form.Item label="品牌" required>
                <Input value={newCampaign.brand} onChange={(brand) => setNewCampaign((current) => ({ ...current, brand }))} />
              </Form.Item>
              <Form.Item label="品类" required>
                <Input value={newCampaign.category} onChange={(category) => setNewCampaign((current) => ({ ...current, category }))} />
              </Form.Item>
              <Form.Item label="投放目标">
                <Input value={newCampaign.objective} onChange={(objective) => setNewCampaign((current) => ({ ...current, objective }))} />
              </Form.Item>
              <Form.Item label="总预算">
                <InputNumber value={newCampaign.budget} min={100000} step={50000} prefix="¥" onChange={(budget) => setNewCampaign((current) => ({ ...current, budget: Number(budget || 0) }))} />
              </Form.Item>
              <Form.Item label="目标平台" required>
                <Select mode="multiple" value={newCampaign.platforms} onChange={(platformNames) => setNewCampaign((current) => ({ ...current, platforms: platformNames }))}>
                  {platforms.map((platform) => (
                    <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </>
          ) : null}

          {createModalType === 'creator' ? (
            <>
              <Form.Item label="达人名称" required>
                <Input value={newCreator.name} onChange={(name) => setNewCreator((current) => ({ ...current, name }))} />
              </Form.Item>
              <Form.Item label="平台">
                <Select value={newCreator.platform} onChange={(platform) => setNewCreator((current) => ({ ...current, platform }))}>
                  {platforms.map((platform) => <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="垂类" required>
                <Input value={newCreator.category} onChange={(category) => setNewCreator((current) => ({ ...current, category }))} />
              </Form.Item>
              <Form.Item label="城市">
                <Input value={newCreator.city} onChange={(city) => setNewCreator((current) => ({ ...current, city }))} />
              </Form.Item>
              <Form.Item label="粉丝量">
                <InputNumber value={newCreator.followers} min={0} onChange={(followers) => setNewCreator((current) => ({ ...current, followers: Number(followers || 0) }))} />
              </Form.Item>
              <Form.Item label="互动率">
                <InputNumber value={newCreator.engagementRate} min={0} max={100} suffix="%" onChange={(engagementRate) => setNewCreator((current) => ({ ...current, engagementRate: Number(engagementRate || 0) }))} />
              </Form.Item>
              <Form.Item label="报价区间">
                <Space>
                  <InputNumber value={newCreator.minPrice} min={0} prefix="¥" onChange={(minPrice) => setNewCreator((current) => ({ ...current, minPrice: Number(minPrice || 0) }))} />
                  <InputNumber value={newCreator.maxPrice} min={0} prefix="¥" onChange={(maxPrice) => setNewCreator((current) => ({ ...current, maxPrice: Number(maxPrice || 0) }))} />
                </Space>
              </Form.Item>
              <Form.Item label="标签">
                <Input value={newCreator.tags} placeholder="逗号分隔" onChange={(tags) => setNewCreator((current) => ({ ...current, tags }))} />
              </Form.Item>
            </>
          ) : null}

          {createModalType === 'inquiry' ? (
            <>
              <Form.Item label="达人">
                <Select value={newInquiry.creatorId || campaignCreators[0]?.id} onChange={(creatorId) => setNewInquiry((current) => ({ ...current, creatorId }))}>
                  {campaignCreators.map((creator) => <Select.Option key={creator.id} value={creator.id}>{creator.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="询价方式">
                <Select value={newInquiry.mode} onChange={(mode) => setNewInquiry((current) => ({ ...current, mode }))}>
                  <Select.Option value="manual">手动询价</Select.Option>
                  <Select.Option value="ai-email">AI 邮件</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label="报价">
                <InputNumber value={newInquiry.quotedPrice} min={0} prefix="¥" onChange={(quotedPrice) => setNewInquiry((current) => ({ ...current, quotedPrice: Number(quotedPrice || 0) }))} />
              </Form.Item>
              <Form.Item label="档期">
                <Input value={newInquiry.schedule} onChange={(schedule) => setNewInquiry((current) => ({ ...current, schedule }))} />
              </Form.Item>
              <Form.Item label="备注">
                <Input value={newInquiry.notes} onChange={(notes) => setNewInquiry((current) => ({ ...current, notes }))} />
              </Form.Item>
            </>
          ) : null}

          {createModalType === 'quote' ? (
            <>
              <Form.Item label="平台">
                <Select value={newQuoteItem.platform} onChange={(platform) => setNewQuoteItem((current) => ({ ...current, platform }))}>
                  {platforms.map((platform) => <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="类别">
                <Input value={newQuoteItem.itemCategory} onChange={(itemCategory) => setNewQuoteItem((current) => ({ ...current, itemCategory }))} />
              </Form.Item>
              <Form.Item label="项目" required>
                <Input value={newQuoteItem.itemName} onChange={(itemName) => setNewQuoteItem((current) => ({ ...current, itemName }))} />
              </Form.Item>
              <Form.Item label="单价">
                <InputNumber value={newQuoteItem.unitPrice} min={0} prefix="¥" onChange={(unitPrice) => setNewQuoteItem((current) => ({ ...current, unitPrice: Number(unitPrice || 0) }))} />
              </Form.Item>
              <Form.Item label="数量">
                <InputNumber value={newQuoteItem.quantity} min={1} onChange={(quantity) => setNewQuoteItem((current) => ({ ...current, quantity: Number(quantity || 1) }))} />
              </Form.Item>
              <Form.Item label="备注">
                <Input value={newQuoteItem.notes} onChange={(notes) => setNewQuoteItem((current) => ({ ...current, notes }))} />
              </Form.Item>
            </>
          ) : null}

          {createModalType === 'compliance' ? (
            <>
              <Form.Item label="素材类型">
                <Select value={newComplianceCheck.assetType} onChange={(assetType) => setNewComplianceCheck((current) => ({ ...current, assetType }))}>
                  {['标题', '脚本', '口播', '直播话术', '图文笔记'].map((item) => <Select.Option key={item} value={item}>{item}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="平台">
                <Select value={newComplianceCheck.platform} onChange={(platform) => setNewComplianceCheck((current) => ({ ...current, platform }))}>
                  {platforms.map((platform) => <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="结论">
                <Select value={newComplianceCheck.conclusion} onChange={(conclusion) => setNewComplianceCheck((current) => ({ ...current, conclusion }))}>
                  {['通过', '需修改', '高风险'].map((item) => <Select.Option key={item} value={item}>{item}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="风险等级">
                <Select value={newComplianceCheck.severity} onChange={(severity) => setNewComplianceCheck((current) => ({ ...current, severity }))}>
                  <Select.Option value="low">低</Select.Option>
                  <Select.Option value="medium">中</Select.Option>
                  <Select.Option value="high">高</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label="发现问题" required>
                <Input value={newComplianceCheck.issue} onChange={(issue) => setNewComplianceCheck((current) => ({ ...current, issue }))} />
              </Form.Item>
              <Form.Item label="修改建议" required>
                <Input value={newComplianceCheck.suggestion} onChange={(suggestion) => setNewComplianceCheck((current) => ({ ...current, suggestion }))} />
              </Form.Item>
            </>
          ) : null}

          {createModalType === 'performance' ? (
            <>
              <Form.Item label="平台">
                <Select value={newPerformanceMetric.platform} onChange={(platform) => setNewPerformanceMetric((current) => ({ ...current, platform }))}>
                  {platforms.map((platform) => <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item label="曝光">
                <InputNumber value={newPerformanceMetric.exposure} min={0} onChange={(exposure) => setNewPerformanceMetric((current) => ({ ...current, exposure: Number(exposure || 0) }))} />
              </Form.Item>
              <Form.Item label="互动">
                <InputNumber value={newPerformanceMetric.interactions} min={0} onChange={(interactions) => setNewPerformanceMetric((current) => ({ ...current, interactions: Number(interactions || 0) }))} />
              </Form.Item>
              <Form.Item label="转化">
                <InputNumber value={newPerformanceMetric.conversions} min={0} onChange={(conversions) => setNewPerformanceMetric((current) => ({ ...current, conversions: Number(conversions || 0) }))} />
              </Form.Item>
              <Form.Item label="ROI">
                <InputNumber value={newPerformanceMetric.roi} min={0} step={0.1} suffix="x" onChange={(roi) => setNewPerformanceMetric((current) => ({ ...current, roi: Number(roi || 0) }))} />
              </Form.Item>
              <Form.Item label="贡献">
                <InputNumber value={newPerformanceMetric.contribution} min={0} max={100} suffix="%" onChange={(contribution) => setNewPerformanceMetric((current) => ({ ...current, contribution: Number(contribution || 0) }))} />
              </Form.Item>
            </>
          ) : null}
        </Form>
      </Modal>
    </Layout>
  )
}

function WorkflowGuide({
  activeView,
  campaign,
  agentTask,
  creators,
  inquiries,
  quoteTotal,
  complianceChecks,
  performance,
  onOpenView,
}: {
  activeView: ViewKey
  campaign: CampaignOverview | null
  agentTask: AgentSearchTask | null
  creators: CreatorProfile[]
  inquiries: CreatorInquiry[]
  quoteTotal: number
  complianceChecks: ComplianceCheck[]
  performance: PerformanceMetric[]
  onOpenView: (view: ViewKey) => void
}) {
  const stageStepKey = getCampaignStageStep(campaign?.stage)
  const activeWorkflowIndex = workflowSteps.findIndex((item) => item.key === activeView)
  const stageWorkflowIndex = workflowSteps.findIndex((item) => item.key === stageStepKey)
  const current = activeWorkflowIndex >= 0 ? activeWorkflowIndex : -1
  const quotedCount = inquiries.filter((item) => item.status === 'quoted' || item.status === 'converted').length
  const riskCount = complianceChecks.filter((item) => item.severity !== 'low').length
  const bestRoi = performance.length ? Math.max(...performance.map((item) => item.roi)) : 0
  const completedChecks = complianceChecks.filter((item) => item.severity === 'low').length
  const flowStatus: Record<ViewKey, { status: string; summary: string; done: boolean }> = {
    overview: { status: '总览', summary: '全链路状态', done: true },
    campaign: {
      status: campaign?.stage || '待配置',
      summary: `${campaign?.platforms.length || 0} 个平台 · ¥${(campaign?.budget || 0).toLocaleString()}`,
      done: Boolean(campaign),
    },
    agent: {
      status: agentTask?.progress ? `${agentTask.progress}%` : '待启动',
      summary: `${agentTask?.candidateCount || 0} 候选 · ${agentTask?.recommendedCount || 0} 推荐`,
      done: Boolean(agentTask?.recommendedCount),
    },
    creators: {
      status: creators.length ? '已建池' : '待筛选',
      summary: `${creators.length} 位达人 · ${new Set(creators.map((item) => item.platform)).size} 平台`,
      done: creators.length > 0,
    },
    inquiry: {
      status: quotedCount ? '已回价' : '待询价',
      summary: `${inquiries.length} 个询价 · ${quotedCount} 个报价`,
      done: quotedCount > 0,
    },
    budget: {
      status: quoteTotal ? '已汇总' : '待报价',
      summary: `报价合计 ¥${quoteTotal.toLocaleString()}`,
      done: quoteTotal > 0,
    },
    compliance: {
      status: riskCount ? '需处理' : '通过',
      summary: `${completedChecks} 项通过 · ${riskCount} 项风险`,
      done: complianceChecks.length > 0 && riskCount === 0,
    },
    review: {
      status: performance.length ? '有数据' : '待发布',
      summary: `最佳 ROI ${bestRoi.toFixed(1)}x · ${performance.length} 平台`,
      done: performance.length > 0,
    },
  }
  const stageStep = workflowSteps[stageWorkflowIndex] || workflowSteps[0]
  const activeStepTitle = activeView === 'overview' ? 'Overview' : (workflowSteps[current] || workflowSteps[0]).title

  return (
    <Card bordered className="workflow-guide">
      <div className="workflow-guide-head">
        <div>
          <span className="eyebrow">Campaign Flow</span>
          <strong>{campaign?.name || '从配置到复盘的完整工作流'}</strong>
          <span className="muted">业务阶段对照：{campaign?.stage || '加载中'}</span>
        </div>
        <Space wrap>
          <Tag color="orange">业务阶段：{stageStep.title}</Tag>
          <Tag color="arcoblue">当前页面：{activeStepTitle}</Tag>
        </Space>
      </div>
      <Steps current={current} size="small">
        {workflowSteps.map((step) => (
          <Step
            key={step.key}
            title={step.title}
            onClick={() => onOpenView(step.key)}
          />
        ))}
      </Steps>
      <div className="workflow-compare-grid">
        {workflowSteps.map((step, index) => {
          const status = flowStatus[step.key]
          return (
            <button
              className={[
                'workflow-compare-item',
                step.key === activeView ? 'active' : '',
                step.key === stageStepKey ? 'stage-marker' : '',
              ].filter(Boolean).join(' ')}
              key={step.key}
              type="button"
              onClick={() => onOpenView(step.key)}
            >
              <span className="workflow-index">{index + 1}</span>
              <span className="workflow-copy">
                <strong>{step.title}</strong>
                <small>{status.summary}</small>
              </span>
              <span className="workflow-tags">
                <Tag color={status.done ? 'green' : 'gray'}>{status.status}</Tag>
                {step.key === stageStepKey ? <Tag color="orange">业务阶段</Tag> : null}
              </span>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

function getCampaignStageStep(stage?: string): ViewKey {
  if (!stage) return 'campaign'
  if (stage.includes('筛选')) return 'creators'
  if (stage.includes('询价')) return 'inquiry'
  if (stage.includes('审核')) return 'compliance'
  if (stage.includes('发布') || stage.includes('复盘')) return 'review'
  return 'campaign'
}

function OverviewView({
  summary,
  campaign,
  complianceChecks,
  performance,
  onOpenView,
  onNext,
  t,
}: {
  summary: WorkspaceSummary | null
  campaign: CampaignOverview | null
  complianceChecks: ComplianceCheck[]
  performance: PerformanceMetric[]
  onOpenView: (view: ViewKey) => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Overview</span>
          <h2>{t('workspace.overview')}</h2>
        </div>
        <Space>
          <Button onClick={() => onOpenView('agent')}>{t('workspace.startAgentTask')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.enterCampaign')}</Button>
        </Space>
      </div>

      <div className="workspace-metrics">
        <Card><Statistic title={t('workspace.candidateCreators')} value={summary?.candidateCreators || 0} /></Card>
        <Card><Statistic title={t('workspace.recommendedInquiry')} value={summary?.recommendedCreators || 0} /></Card>
        <Card><Statistic title={t('workspace.riskItems')} value={summary?.riskItems || 0} /></Card>
        <Card><Statistic title={t('workspace.expectedRoi')} value={summary?.expectedRoi || 0} suffix="x" /></Card>
      </div>

      <div className="workspace-grid">
        <Card bordered>
          <div className="card-title"><FileCheck size={18} /><strong>{t('workspace.nextAction')}</strong></div>
          <p className="muted">{summary?.nextAction}</p>
          <Progress percent={campaign?.progress || 0} color="#F97316" />
        </Card>
        <Card bordered>
          <div className="card-title"><ShieldCheck size={18} /><strong>{t('workspace.complianceOverview')}</strong></div>
          <div className="status-list">
            {complianceChecks.slice(0, 3).map((item) => (
              <div key={item.id}>
                <span>{item.assetType} · {item.platform}</span>
                <Tag color={item.severity === 'high' ? 'red' : item.severity === 'medium' ? 'gold' : 'green'}>{item.conclusion}</Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card bordered>
        <div className="card-title"><BarChart3 size={18} /><strong>{t('workspace.platformPerformance')}</strong></div>
        <div className="platform-funnel">
          {performance.map((item) => (
            <div key={item.platform}>
              <div className="funnel-label">
                <strong>{item.platform}</strong>
                <span>{item.contribution}% 贡献 · ROI {item.roi}x</span>
              </div>
              <Progress percent={item.contribution} color={item.roi >= 3 ? '#16A34A' : '#F97316'} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function CampaignView({
  campaign,
  platforms,
  onChange,
  onCreate,
  onNext,
  t,
}: {
  campaign: CampaignOverview
  platforms: DomesticPlatform[]
  onChange: (patch: Partial<CampaignOverview>) => void
  onCreate: () => void
  onNext: () => void
  t: Translate
}) {
  const selectedPlatforms = platforms.filter((platform) => campaign.platforms.includes(platform.name))

  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Campaign</span>
          <h2>{t('workspace.campaignConfig')}</h2>
        </div>
        <Space>
          <Tag color="orange">{campaign.stage}</Tag>
          <Button onClick={onCreate}><Plus size={15} />{t('workspace.newCampaign')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextAgent')}</Button>
        </Space>
      </div>
      <Card bordered>
        <Form layout="vertical" className="campaign-form">
          <Form.Item label="Campaign 名称">
            <Input value={campaign.name} onChange={(name) => onChange({ name })} />
          </Form.Item>
          <Form.Item label="品牌">
            <Input value={campaign.brand} onChange={(brand) => onChange({ brand })} />
          </Form.Item>
          <Form.Item label="品类">
            <Input value={campaign.category} onChange={(category) => onChange({ category })} />
          </Form.Item>
          <Form.Item label="总预算">
            <InputNumber value={campaign.budget} onChange={(budget) => onChange({ budget: Number(budget || 0) })} prefix="¥" />
          </Form.Item>
          <Form.Item label="投放目标">
            <Input value={campaign.objective} onChange={(objective) => onChange({ objective })} />
          </Form.Item>
          <Form.Item label="当前阶段">
            <Select value={campaign.stage} onChange={(stage) => onChange({ stage })}>
              {['Brief 配置中', '达人筛选中', '达人询价中', '内容审核中', '发布监控中', '数据复盘中'].map((stage) => (
                <Select.Option key={stage} value={stage}>{stage}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="目标平台">
            <Select mode="multiple" value={campaign.platforms} onChange={(platformNames) => onChange({ platforms: platformNames })}>
              {platforms.map((platform) => (
                <Select.Option key={platform.id} value={platform.name}>{platform.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="风险提示">
            <Input value={campaign.risk} onChange={(risk) => onChange({ risk })} />
          </Form.Item>
          <Form.Item label="下一步动作">
            <Input value={campaign.nextAction} onChange={(nextAction) => onChange({ nextAction })} />
          </Form.Item>
        </Form>
      </Card>
      <Card bordered>
        <Table
          rowKey="id"
          pagination={false}
          data={selectedPlatforms}
          columns={[
            { title: '平台', dataIndex: 'name', render: (value, record) => <Tag color={record.color}>{value}</Tag> },
            { title: '内容形态', dataIndex: 'contentForms', render: (items) => items.join(' / ') },
            { title: '推荐场景', dataIndex: 'bestFor', render: (items) => items.join(' / ') },
            { title: '核心指标', dataIndex: 'keyMetrics', render: (items) => items.join(' / ') },
            { title: '风险点', dataIndex: 'riskNotes', render: (items) => items.join(' / ') },
          ]}
        />
      </Card>
    </div>
  )
}

function AgentView({
  agentTask,
  onRun,
  onNext,
  t,
}: {
  agentTask: AgentSearchTask
  onRun: () => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Browser Agent</span>
          <h2>{t('workspace.agentTask')}</h2>
        </div>
        <Space>
          <Button onClick={onRun}>{t('workspace.runAgent')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextCreators')}</Button>
        </Space>
      </div>
      <div className="workspace-grid">
        <Card bordered>
          <div className="card-title"><Bot size={18} /><strong>任务配置</strong></div>
          <p className="muted">{agentTask.brief}</p>
          <div className="tag-row">
            {agentTask.targetPlatforms.map((platform) => <Tag key={platform}>{platform}</Tag>)}
            {agentTask.keywords.map((keyword) => <Tag color="orange" key={keyword}>{keyword}</Tag>)}
          </div>
          <Progress percent={agentTask.progress} color="#F97316" />
        </Card>
        <Card bordered>
          <div className="workspace-metrics compact">
            <Statistic title="候选达人" value={agentTask.candidateCount} />
            <Statistic title="推荐询价" value={agentTask.recommendedCount} />
            <Statistic title="风险过滤" value={agentTask.riskCount} />
          </div>
        </Card>
      </div>
      <Card bordered>
        <div className="status-list">
          {agentTask.logs.map((log) => <div key={log}><span>{log}</span><Tag color="green">已完成</Tag></div>)}
        </div>
      </Card>
    </div>
  )
}

function CreatorsView({
  creators,
  keyword,
  onKeywordChange,
  onCreate,
  onNext,
  t,
}: {
  creators: CreatorProfile[]
  keyword: string
  onKeywordChange: (keyword: string) => void
  onCreate: () => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Creator Library</span>
          <h2>{t('workspace.creatorLibrary')}</h2>
        </div>
        <Space>
          <SearchInput value={keyword} onChange={onKeywordChange} placeholder={t('workspace.searchCreator')} style={{ width: 280 }} />
          <Button onClick={onCreate}><Plus size={15} />{t('workspace.addCreator')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextInquiry')}</Button>
        </Space>
      </div>
      <Table
        rowKey="id"
        pagination={{ pageSize: 5 }}
        data={creators}
        columns={[
          { title: '达人', dataIndex: 'name' },
          { title: '平台', dataIndex: 'platform', render: (value) => <Tag>{value}</Tag> },
          { title: '城市', dataIndex: 'city' },
          { title: '垂类', dataIndex: 'category' },
          { title: '粉丝量', dataIndex: 'followers', render: (value) => `${(value / 10000).toFixed(0)}万` },
          { title: '互动率', dataIndex: 'engagementRate', render: (value) => `${value}%` },
          { title: '报价区间', dataIndex: 'priceRange', render: (value) => `¥${value[0].toLocaleString()} - ¥${value[1].toLocaleString()}` },
          { title: '履约评分', dataIndex: 'fulfillmentScore' },
        ]}
      />
    </div>
  )
}

function InquiryView({
  inquiries,
  creators,
  onCreate,
  onNext,
  t,
}: {
  inquiries: CreatorInquiry[]
  creators: CreatorProfile[]
  onCreate: () => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Inquiry</span>
          <h2>{t('workspace.inquiryManagement')}</h2>
        </div>
        <Space>
          <Button onClick={onCreate}><Plus size={15} />{t('workspace.newInquiry')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextBudget')}</Button>
        </Space>
      </div>
      <Table
        rowKey="id"
        pagination={false}
        data={inquiries}
        columns={[
          {
            title: '达人',
            dataIndex: 'creatorId',
            render: (creatorId) => creators.find((creator) => creator.id === creatorId)?.name || creatorId,
          },
          { title: '方式', dataIndex: 'mode', render: (value) => (value === 'ai-email' ? 'AI 邮件' : '手动询价') },
          { title: '状态', dataIndex: 'status', render: (value) => <Tag color={value === 'quoted' ? 'green' : 'arcoblue'}>{value}</Tag> },
          { title: '报价', dataIndex: 'quotedPrice', render: (value) => (value ? `¥${value.toLocaleString()}` : '待回收') },
          { title: '档期', dataIndex: 'schedule' },
          { title: '备注', dataIndex: 'notes' },
        ]}
      />
    </div>
  )
}

function BudgetView({
  quoteItems,
  quoteTotal,
  onCreate,
  onNext,
  t,
}: {
  quoteItems: QuoteItem[]
  quoteTotal: number
  onCreate: () => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Budget</span>
          <h2>{t('workspace.budgetQuote')}</h2>
        </div>
        <Space>
          <Statistic title="总预算" value={quoteTotal} prefix="¥" />
          <Button onClick={onCreate}><Plus size={15} />{t('workspace.addQuoteItem')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextCompliance')}</Button>
        </Space>
      </div>
      <Table
        rowKey="quoteId"
        pagination={false}
        data={quoteItems}
        columns={[
          { title: '类别', dataIndex: 'itemCategory', render: (value) => <Tag>{value}</Tag> },
          { title: '项目', dataIndex: 'itemName' },
          { title: '平台', dataIndex: 'platform' },
          { title: '单价', dataIndex: 'unitPrice', render: (value) => `¥${value.toLocaleString()}` },
          { title: '数量', dataIndex: 'quantity' },
          { title: '合计', dataIndex: 'total', render: (value) => <strong>¥{value.toLocaleString()}</strong> },
        ]}
      />
    </div>
  )
}

function ComplianceView({
  checks,
  onCreate,
  onNext,
  t,
}: {
  checks: ComplianceCheck[]
  onCreate: () => void
  onNext: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Compliance</span>
          <h2>{t('workspace.complianceReview')}</h2>
        </div>
        <Space>
          <Alert type="info" content={t('workspace.finalReviewNotice')} />
          <Button onClick={onCreate}><Plus size={15} />{t('workspace.addComplianceCheck')}</Button>
          <Button type="primary" onClick={onNext}>{t('workspace.nextReview')}</Button>
        </Space>
      </div>
      <Table
        rowKey="id"
        pagination={false}
        data={checks}
        columns={[
          { title: '素材类型', dataIndex: 'assetType' },
          { title: '平台', dataIndex: 'platform' },
          { title: '结论', dataIndex: 'conclusion', render: (value, record) => <Tag color={record.severity === 'high' ? 'red' : record.severity === 'medium' ? 'gold' : 'green'}>{value}</Tag> },
          { title: '发现问题', dataIndex: 'issue' },
          { title: '修改建议', dataIndex: 'suggestion' },
        ]}
      />
    </div>
  )
}

function ReviewView({
  performance,
  totalExposure,
  totalConversions,
  onCreate,
  t,
}: {
  performance: PerformanceMetric[]
  totalExposure: number
  totalConversions: number
  onCreate: () => void
  t: Translate
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <span className="eyebrow">Performance</span>
          <h2>{t('workspace.performanceReview')}</h2>
        </div>
        <Button onClick={onCreate}><Plus size={15} />{t('workspace.addMetric')}</Button>
      </div>
      <div className="workspace-metrics">
        <Card><Statistic title="总曝光" value={totalExposure} /></Card>
        <Card><Statistic title="转化估算" value={totalConversions} /></Card>
        <Card><Statistic title="平台数量" value={performance.length} /></Card>
        <Card><Statistic title="最高 ROI" value={performance.length ? Math.max(...performance.map((item) => item.roi)) : 0} suffix="x" /></Card>
      </div>
      <Table
        rowKey="platform"
        pagination={false}
        data={performance}
        columns={[
          { title: '平台', dataIndex: 'platform', render: (value) => <Tag color="arcoblue">{value}</Tag> },
          { title: '曝光', dataIndex: 'exposure', render: (value) => value.toLocaleString() },
          { title: '互动', dataIndex: 'interactions', render: (value) => value.toLocaleString() },
          { title: '转化', dataIndex: 'conversions', render: (value) => value.toLocaleString() },
          { title: 'ROI', dataIndex: 'roi', render: (value) => <strong>{value}x</strong> },
          { title: '贡献', dataIndex: 'contribution', render: (value) => <Progress percent={value} color="#F97316" /> },
        ]}
      />
    </div>
  )
}

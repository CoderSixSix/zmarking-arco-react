import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Message,
  Progress,
  Select,
  Space,
  Statistic,
  Table,
  Tabs,
  Tag,
} from '@arco-design/web-react'
import { ArrowLeft, ArrowRight, Bot, MailCheck, RefreshCw, RotateCcw, Send, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { agentSearchTask } from '../data/agentSearchLogs'
import { campaignOverview } from '../data/campaignOverview'
import { complianceChecks } from '../data/complianceChecks'
import { creators } from '../data/creators'
import { performanceReview } from '../data/performanceReview'
import { platforms } from '../data/platforms'
import type { CreatorProfile } from '../types/creator'

const TabPane = Tabs.TabPane
const TextArea = Input.TextArea

const demoEmail =
  '你好，我们正在为国货美妆新品规划 618 前种草项目，希望邀请你参与小红书/抖音内容合作。请反馈报价、档期、样品需求以及素材授权方式。'

const demoTabs = ['brief', 'agent', 'creators', 'inquiry', 'compliance', 'review']

export function DemoWorkspace() {
  const [activeTab, setActiveTab] = useState('brief')
  const [agentProgress, setAgentProgress] = useState(0)
  const [agentPhase, setAgentPhase] = useState('未启动')
  const [isAgentRunning, setIsAgentRunning] = useState(false)
  const [agentLogs, setAgentLogs] = useState<string[]>(['等待用户点击“启动 Agent”。'])
  const [agentStats, setAgentStats] = useState({ candidateCount: 0, recommendedCount: 0, riskCount: 0 })
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null)
  const [targetPlatforms, setTargetPlatforms] = useState<string[]>(['小红书', '抖音'])
  const [emailBody, setEmailBody] = useState(demoEmail)
  const [inquiryStatus, setInquiryStatus] = useState('待生成')
  const [manualQuote, setManualQuote] = useState<number | undefined>(58000)
  const [quoteSaved, setQuoteSaved] = useState(false)
  const [complianceViewed, setComplianceViewed] = useState(false)
  const [reviewViewed, setReviewViewed] = useState(false)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer))
    }
  }, [])

  const startAgent = () => {
    if (targetPlatforms.length === 0) {
      Message.warning('请至少选择一个目标平台')
      setActiveTab('brief')
      return
    }

    const platformText = targetPlatforms.join(' / ')
    const agentDemoSteps = [
      {
        progress: 18,
        phase: '生成检索策略',
        log: `已读取 Brief：国货美妆新品、预算 80 万，目标平台为 ${platformText}。`,
        candidateCount: 0,
        recommendedCount: 0,
        riskCount: 0,
      },
      {
        progress: 36,
        phase: '打开平台入口',
        log: `正在打开 ${platformText} 的公开检索入口，组合关键词：油皮底妆、夏季持妆、成分党。`,
        candidateCount: 32,
        recommendedCount: 0,
        riskCount: 0,
      },
      {
        progress: 58,
        phase: '抽取公开资料',
        log: `已按 ${platformText} 的平台特征抽取粉丝量、均播/均阅、互动率、内容标签和报价线索。`,
        candidateCount: 84,
        recommendedCount: 9,
        riskCount: 3,
      },
      {
        progress: 76,
        phase: '风险初筛',
        log: '已过滤近期存在争议内容、功效承诺过强或履约评分偏低的账号。',
        candidateCount: 126,
        recommendedCount: 14,
        riskCount: 9,
      },
      {
        progress: 100,
        phase: '推荐完成',
        log: `已基于 ${platformText} 生成 18 个优先询价对象，并给出 AI 邮件询价与手动询价建议。`,
        candidateCount: 126,
        recommendedCount: 18,
        riskCount: 9,
      },
    ]

    timersRef.current.forEach((timer) => clearTimeout(timer))
    timersRef.current = []
    setActiveTab('agent')
    setIsAgentRunning(true)
    setAgentProgress(6)
    setAgentPhase('启动中')
    setAgentLogs(['Agent 已启动，正在根据当前任务配置检索候选达人。'])
    setAgentStats({ candidateCount: 0, recommendedCount: 0, riskCount: 0 })

    agentDemoSteps.forEach((step, index) => {
      const timer = setTimeout(() => {
        setAgentProgress(step.progress)
        setAgentPhase(step.phase)
        setAgentLogs((logs) => [...logs, step.log])
        setAgentStats({
          candidateCount: step.candidateCount,
          recommendedCount: step.recommendedCount,
          riskCount: step.riskCount,
        })
        if (index === agentDemoSteps.length - 1) {
          setIsAgentRunning(false)
          Message.success('Agent 运行完成：已生成候选达人和优先询价对象')
        }
      }, 650 * (index + 1))
      timersRef.current.push(timer)
    })
  }

  const selectCreator = (creator: CreatorProfile) => {
    setSelectedCreator(creator)
    setActiveTab('inquiry')
    setEmailBody(
      `你好 ${creator.name}，我们正在为国货美妆新品规划 618 前种草项目，希望邀请你参与${creator.platform}内容合作。请反馈报价、档期、样品需求以及素材授权方式。`,
    )
    setInquiryStatus('待生成')
    Message.success(`已选择 ${creator.name}，可以继续生成询价邮件`)
  }

  const generateEmail = () => {
    if (selectedCreator) {
      setEmailBody(
        `你好 ${selectedCreator.name}，我们正在为国货美妆新品规划 618 前种草项目，希望邀请你参与${selectedCreator.platform}内容合作。请反馈报价、档期、样品需求以及素材授权方式。`,
      )
    } else {
      setEmailBody(demoEmail)
    }
    setInquiryStatus('AI 邮件已生成')
    Message.success('已生成询价邮件')
  }

  const sendInquiry = () => {
    setInquiryStatus('已发送')
    Message.success('询价已发送，状态已更新')
  }

  const saveQuote = () => {
    setQuoteSaved(true)
    Message.success('已录入手动报价，报价状态已更新')
  }

  const resetDemo = () => {
    timersRef.current.forEach((timer) => clearTimeout(timer))
    timersRef.current = []
    setActiveTab('brief')
    setAgentProgress(0)
    setAgentPhase('未启动')
    setIsAgentRunning(false)
    setAgentLogs(['等待用户点击“启动 Agent”。'])
    setAgentStats({ candidateCount: 0, recommendedCount: 0, riskCount: 0 })
    setSelectedCreator(null)
    setTargetPlatforms(['小红书', '抖音'])
    setEmailBody(demoEmail)
    setInquiryStatus('待生成')
    setManualQuote(58000)
    setQuoteSaved(false)
    setComplianceViewed(false)
    setReviewViewed(false)
    Message.info('任务状态已重置，可以重新开始')
  }

  const handleTabChange = (key: string) => {
    setActiveTab(key)
    if (key === 'compliance') {
      setComplianceViewed(true)
    }
    if (key === 'review') {
      setReviewViewed(true)
    }
  }

  const currentStepIndex = demoTabs.indexOf(activeTab)
  const isFirstStep = currentStepIndex === 0
  const isLastStep = currentStepIndex === demoTabs.length - 1

  const goPrevious = () => {
    if (!isFirstStep) {
      setActiveTab(demoTabs[currentStepIndex - 1])
    }
  }

  const goNext = () => {
    if (activeTab === 'brief') {
      startAgent()
      return
    }

    if (activeTab === 'agent' && agentProgress < 100) {
      startAgent()
      return
    }

    if (!isLastStep) {
      setActiveTab(demoTabs[currentStepIndex + 1])
    }
  }

  const nextLabel = activeTab === 'brief'
    ? '下一步：启动 Agent'
    : activeTab === 'agent' && agentProgress < 100
      ? '运行 Agent'
      : activeTab === 'review'
        ? '流程已完成'
        : '下一步'

  const demoStatusItems = [
    { label: 'Brief', value: '已确认', done: true },
    { label: 'Agent', value: isAgentRunning ? '运行中' : agentProgress === 100 ? '已完成' : '未启动', done: agentProgress === 100 },
    { label: '达人', value: selectedCreator ? selectedCreator.name : '待选择', done: Boolean(selectedCreator) },
    { label: '询价', value: inquiryStatus, done: inquiryStatus === '已发送' },
    { label: '报价', value: quoteSaved ? `已录入 ¥${(manualQuote || 0).toLocaleString()}` : '待录入', done: quoteSaved },
    { label: '合规', value: complianceViewed ? '有风险待处理' : '待查看', done: complianceViewed },
    { label: '复盘', value: reviewViewed ? '已完成' : '待查看', done: reviewViewed },
  ]

  const demoProgress = Math.round((demoStatusItems.filter((item) => item.done).length / demoStatusItems.length) * 100)
  const selectedPlatformRows = platforms.filter((platform) => targetPlatforms.includes(platform.name))

  return (
    <section className="section demo-workspace" id="demo-workspace">
      <div className="section-heading">
        <span className="eyebrow">Campaign Workspace</span>
        <h2>达人营销工作台</h2>
        <p>从 Brief 配置开始，统一完成 Agent 检索、达人筛选、询价报价、合规审核和数据复盘。</p>
      </div>
      <Alert
        type="info"
        content="当前使用示例任务配置，可在正式接入后连接品牌自有数据源、达人库和消息系统。"
        style={{ marginBottom: 16 }}
      />
      <div className="demo-shell">
        <div className="demo-summary">
          <div>
            <span className="eyebrow">{campaignOverview.brand}</span>
            <h3>{campaignOverview.name}</h3>
          </div>
          <div className="demo-kpis">
            <Statistic title="预算" value={campaignOverview.budget} prefix="¥" />
            <Statistic title="预计曝光" value={campaignOverview.expectedExposure} />
            <Statistic title="预计 ROI" value={campaignOverview.expectedRoi} suffix="x" />
          </div>
        </div>
        <div className="demo-status-board">
          <div className="demo-status-head">
            <div>
              <strong>任务进度</strong>
              <span>{demoProgress}% 完成</span>
            </div>
            <Button onClick={resetDemo}>
              <RotateCcw size={15} />
              重置任务
            </Button>
          </div>
          <Progress percent={demoProgress} color="#16A34A" />
          <div className="demo-status-grid">
            {demoStatusItems.map((item) => (
              <div className={item.done ? 'done' : ''} key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <Tabs activeTab={activeTab} onChange={handleTabChange}>
          <TabPane key="brief" title="1. Brief">
            <div className="demo-panel">
              <Form layout="vertical">
                <Form.Item label="品牌">
                  <Input defaultValue="某国货美妆品牌" />
                </Form.Item>
                <Form.Item label="品类">
                  <Input defaultValue="夏季持妆底妆新品" />
                </Form.Item>
                <Form.Item label="总预算">
                  <InputNumber defaultValue={800000} prefix="¥" />
                </Form.Item>
                <Form.Item label="目标平台">
                  <Select
                    mode="multiple"
                    placeholder="选择目标平台"
                    value={targetPlatforms}
                    onChange={(value) => setTargetPlatforms(value)}
                  >
                    {platforms.map((platform) => (
                      <Select.Option key={platform.id} value={platform.name}>
                        {platform.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Form>
              <Card bordered={false} className="demo-side">
                <strong>AI Brief 解析</strong>
                <p>
                  已选择 {targetPlatforms.length || 0} 个目标平台。
                  {targetPlatforms.length > 0
                    ? ` 建议围绕 ${targetPlatforms.join('、')} 配置达人层级、内容形式和风险审核。确认后点击底部“下一步：启动 Agent”。`
                    : ' 请至少选择一个平台后，再点击底部“下一步：启动 Agent”。'}
                </p>
              </Card>
            </div>
            <div className="platform-preview">
              <Table
                rowKey="id"
                pagination={false}
                data={selectedPlatformRows}
                noDataElement="请选择至少一个目标平台"
                columns={[
                  { title: '平台', dataIndex: 'name', render: (value, record) => <Tag color={record.color}>{value}</Tag> },
                  { title: '内容形态', dataIndex: 'contentForms', render: (items) => items.join(' / ') },
                  { title: '推荐场景', dataIndex: 'bestFor', render: (items) => items.join(' / ') },
                  { title: '达人类型', dataIndex: 'creatorTypes', render: (items) => items.join(' / ') },
                  { title: '核心指标', dataIndex: 'keyMetrics', render: (items) => items.join(' / ') },
                  { title: '风险点', dataIndex: 'riskNotes', render: (items) => items.join(' / ') },
                ]}
              />
            </div>
          </TabPane>
          <TabPane key="agent" title="2. Agent">
            <div className="demo-panel">
              <div className="demo-main">
                <div className="card-title">
                  <Bot size={18} />
                  <strong>自动化浏览器 Agent 检索</strong>
                </div>
                <div className="agent-demo-status">
                  <Tag color={isAgentRunning ? 'orange' : agentProgress === 100 ? 'green' : 'gray'}>{agentPhase}</Tag>
                  <span>{isAgentRunning ? '正在运行自动化检索流程' : agentProgress === 100 ? '运行完成，可进入达人页查看结果' : '点击底部按钮启动 Agent'}</span>
                </div>
                <Progress percent={agentProgress} color="#F97316" />
                <div className="tag-row">
                  {agentSearchTask.keywords.map((keyword) => <Tag color="orange" key={keyword}>{keyword}</Tag>)}
                </div>
                <ul className="demo-log">
                  {agentLogs.map((log) => <li key={log}>{log}</li>)}
                </ul>
                {agentProgress === 100 ? (
                  <Button type="primary" onClick={() => setActiveTab('creators')}>
                    查看推荐达人
                  </Button>
                ) : null}
              </div>
              <Card bordered={false} className="demo-side">
                <Statistic title="候选达人" value={agentStats.candidateCount} />
                <Statistic title="推荐询价" value={agentStats.recommendedCount} />
                <Statistic title="风险过滤" value={agentStats.riskCount} />
                <Button onClick={startAgent} loading={isAgentRunning}>
                  <RefreshCw size={15} />
                  重新运行 Agent
                </Button>
              </Card>
            </div>
          </TabPane>
          <TabPane key="creators" title="3. 达人">
            <Table
              rowKey="id"
              pagination={false}
              data={creators.slice(0, 4)}
              columns={[
                { title: '达人', dataIndex: 'name' },
                { title: '平台', dataIndex: 'platform', render: (value) => <Tag>{value}</Tag> },
                { title: '垂类', dataIndex: 'category' },
                { title: '报价区间', dataIndex: 'priceRange', render: (value) => `¥${value[0].toLocaleString()} - ¥${value[1].toLocaleString()}` },
                { title: '来源', dataIndex: 'source' },
                {
                  title: '操作',
                  render: (_, record) => (
                    <Button size="small" type="primary" onClick={() => selectCreator(record)}>
                      选择并询价
                    </Button>
                  ),
                },
              ]}
            />
          </TabPane>
          <TabPane key="inquiry" title="4. 询价">
            <div className="demo-panel">
              <div className="demo-main">
                <div className="selected-creator-strip">
                  <span>已选达人</span>
                  <strong>{selectedCreator ? `${selectedCreator.name} · ${selectedCreator.platform}` : '尚未选择达人，可返回达人页选择'}</strong>
                </div>
                <Space wrap style={{ marginBottom: 12 }}>
                  <Button type="primary" onClick={generateEmail}>
                    <MailCheck size={15} />
                    生成询价邮件
                  </Button>
                  <Button onClick={sendInquiry}>
                    <Send size={15} />
                    发送询价
                  </Button>
                  <Tag color="arcoblue">{inquiryStatus}</Tag>
                </Space>
                <TextArea value={emailBody} onChange={setEmailBody} autoSize={{ minRows: 6, maxRows: 9 }} />
              </div>
              <Card bordered={false} className="demo-side">
                <strong>手动询价录入</strong>
                <InputNumber value={manualQuote} onChange={(value) => setManualQuote(Number(value || 0))} prefix="¥" />
                <Button onClick={saveQuote}>保存报价</Button>
                <p>{quoteSaved ? '报价已录入，可以继续进入合规审核。' : '录入报价后，状态条会同步更新。'}</p>
              </Card>
            </div>
          </TabPane>
          <TabPane key="compliance" title="5. 合规">
            <Table
              rowKey="id"
              pagination={false}
              data={complianceChecks}
              columns={[
                { title: '素材', dataIndex: 'assetType' },
                { title: '平台', dataIndex: 'platform' },
                { title: '结论', dataIndex: 'conclusion', render: (value) => <Tag color={value === '高风险' ? 'red' : value === '需修改' ? 'gold' : 'green'}>{value}</Tag> },
                { title: '问题', dataIndex: 'issue' },
                { title: '建议', dataIndex: 'suggestion' },
              ]}
            />
          </TabPane>
          <TabPane key="review" title="6. 复盘">
            <div className="demo-panel">
              <div className="demo-main">
                {performanceReview.map((item) => (
                  <div className="funnel-row" key={item.platform}>
                    <div className="funnel-label">
                      <strong>{item.platform}</strong>
                      <span>ROI {item.roi}x</span>
                    </div>
                    <Progress percent={item.contribution} color={item.roi >= 3 ? '#16A34A' : '#F97316'} />
                  </div>
                ))}
              </div>
              <Card bordered={false} className="demo-side">
                <div className="card-title">
                  <ShieldCheck size={18} />
                  <strong>复盘建议</strong>
                </div>
                <p>抖音转化贡献最高，小红书搜索种草稳定。下一轮建议保留 A 级美妆达人，加大 B 级矩阵铺量。</p>
              </Card>
            </div>
          </TabPane>
        </Tabs>
        <div className="demo-step-footer">
          <Button disabled={isFirstStep} onClick={goPrevious}>
            <ArrowLeft size={15} />
            上一步
          </Button>
          <div className="demo-step-hint">
            第 {currentStepIndex + 1} 步 / {demoTabs.length} 步
          </div>
          <Button type="primary" disabled={isLastStep || isAgentRunning} loading={isAgentRunning} onClick={goNext}>
            {nextLabel}
            {!isLastStep ? <ArrowRight size={15} /> : null}
          </Button>
        </div>
      </div>
    </section>
  )
}

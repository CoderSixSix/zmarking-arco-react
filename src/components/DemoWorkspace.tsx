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
import { Bot, MailCheck, Play, RefreshCw, Send, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { agentSearchTask } from '../data/agentSearchLogs'
import { campaignOverview } from '../data/campaignOverview'
import { complianceChecks } from '../data/complianceChecks'
import { creators } from '../data/creators'
import { performanceReview } from '../data/performanceReview'

const TabPane = Tabs.TabPane
const TextArea = Input.TextArea

const demoEmail =
  '你好，我们正在为国货美妆新品规划 618 前种草项目，希望邀请你参与小红书/抖音内容合作。请反馈报价、档期、样品需求以及素材授权方式。'

export function DemoWorkspace() {
  const [agentProgress, setAgentProgress] = useState(42)
  const [emailBody, setEmailBody] = useState(demoEmail)
  const [inquiryStatus, setInquiryStatus] = useState('待生成')
  const [manualQuote, setManualQuote] = useState<number | undefined>(58000)

  const startAgent = () => {
    setAgentProgress(88)
    Message.success('已启动 mock Agent 检索，候选达人和检索日志已刷新')
  }

  const generateEmail = () => {
    setEmailBody(demoEmail)
    setInquiryStatus('AI 邮件已生成')
    Message.success('已生成 mock 询价邮件')
  }

  const sendInquiry = () => {
    setInquiryStatus('已 mock 发送')
    Message.success('已模拟发送询价，不会触发真实邮件')
  }

  return (
    <section className="section demo-workspace" id="demo-workspace">
      <div className="section-heading">
        <span className="eyebrow">Live Demo Workspace</span>
        <h2>预约演示工作台</h2>
        <p>客户点击预约演示后直接进入此工作台，按一轮真实 campaign 的方式体验 Brief、Agent、达人、询价、合规和复盘。</p>
      </div>
      <Alert
        type="warning"
        content="当前为 demo mock 工作台：不抓取真实平台数据，不发送真实邮件，不写入外部系统。"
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
        <Tabs defaultActiveTab="brief">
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
                  <Select mode="multiple" defaultValue={['小红书', '抖音']} />
                </Form.Item>
              </Form>
              <Card bordered={false} className="demo-side">
                <strong>AI Brief 解析</strong>
                <p>建议小红书做搜索种草，抖音做短视频曝光，优先选择 A 级垂类达人 + B 级铺量达人。</p>
                <Button type="primary" onClick={startAgent}>
                  <Play size={15} />
                  启动 Agent
                </Button>
              </Card>
            </div>
          </TabPane>
          <TabPane key="agent" title="2. Agent">
            <div className="demo-panel">
              <div className="demo-main">
                <div className="card-title">
                  <Bot size={18} />
                  <strong>自动化浏览器 Agent 检索</strong>
                </div>
                <Progress percent={agentProgress} color="#F97316" />
                <div className="tag-row">
                  {agentSearchTask.keywords.map((keyword) => <Tag color="orange" key={keyword}>{keyword}</Tag>)}
                </div>
                <ul className="demo-log">
                  {agentSearchTask.logs.map((log) => <li key={log}>{log}</li>)}
                </ul>
              </div>
              <Card bordered={false} className="demo-side">
                <Statistic title="候选达人" value={agentSearchTask.candidateCount} />
                <Statistic title="推荐询价" value={agentSearchTask.recommendedCount} />
                <Button onClick={startAgent}>
                  <RefreshCw size={15} />
                  刷新 mock 检索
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
              ]}
            />
          </TabPane>
          <TabPane key="inquiry" title="4. 询价">
            <div className="demo-panel">
              <div className="demo-main">
                <Space wrap style={{ marginBottom: 12 }}>
                  <Button type="primary" onClick={generateEmail}>
                    <MailCheck size={15} />
                    生成询价邮件
                  </Button>
                  <Button onClick={sendInquiry}>
                    <Send size={15} />
                    mock 发送询价
                  </Button>
                  <Tag color="arcoblue">{inquiryStatus}</Tag>
                </Space>
                <TextArea value={emailBody} onChange={setEmailBody} autoSize={{ minRows: 6, maxRows: 9 }} />
              </div>
              <Card bordered={false} className="demo-side">
                <strong>手动询价录入</strong>
                <InputNumber value={manualQuote} onChange={(value) => setManualQuote(Number(value || 0))} prefix="¥" />
                <Button onClick={() => Message.success('已模拟录入手动报价')}>保存报价</Button>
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
      </div>
    </section>
  )
}

import { Card, List, Progress, Statistic, Steps, Tag, Timeline } from '@arco-design/web-react'
import { Bot, ListChecks, Search } from 'lucide-react'
import { agentSearchTask } from '../data/agentSearchLogs'

const Step = Steps.Step

const taskQueue = [
  { title: '关键词检索', status: '已完成', detail: '小红书、抖音、微博候选池已模拟生成。' },
  { title: '公开资料抽取', status: '已完成', detail: '粉丝量、均播、标签和风险线索已抽取。' },
  { title: '联系方式状态判断', status: '进行中', detail: '模拟判断邮箱、MCN、平台私信等可触达方式。' },
  { title: '报价线索清洗', status: '待执行', detail: '等待下一批候选达人进入询价池。' },
]

export function AgentSearchConsole() {
  return (
    <section className="section" id="agent">
      <div className="section-heading">
        <span className="eyebrow">Browser Agent</span>
        <h2>自动化浏览器 Agent 检索</h2>
        <p>第一版用 mock 数据模拟检索策略、公开资料抽取、去重、风险初筛和推荐理由生成。</p>
      </div>
      <div className="agent-grid">
        <Card className="agent-card" bordered>
          <div className="card-title">
            <Bot size={20} />
            <strong>检索任务</strong>
          </div>
          <p className="muted">{agentSearchTask.brief}</p>
          <div className="tag-row">
            {agentSearchTask.targetPlatforms.map((platform) => <Tag key={platform}>{platform}</Tag>)}
            {agentSearchTask.keywords.map((keyword) => <Tag color="orange" key={keyword}>{keyword}</Tag>)}
          </div>
          <Progress percent={agentSearchTask.progress} color="#F97316" />
          <Steps current={3} size="small">
            <Step title="策略" />
            <Step title="检索" />
            <Step title="抽取" />
            <Step title="过滤" />
            <Step title="完成" />
          </Steps>
        </Card>
        <Card bordered>
          <div className="agent-stats">
            <Statistic title="候选达人" value={agentSearchTask.candidateCount} />
            <Statistic title="推荐询价" value={agentSearchTask.recommendedCount} />
            <Statistic title="风险过滤" value={agentSearchTask.riskCount} />
          </div>
          <Timeline className="agent-timeline">
            {agentSearchTask.logs.map((log) => (
              <Timeline.Item key={log} label={<Search size={14} />}>{log}</Timeline.Item>
            ))}
          </Timeline>
        </Card>
      </div>
      <div className="agent-grid agent-second-row">
        <Card bordered>
          <div className="card-title">
            <ListChecks size={19} />
            <strong>Agent 任务队列</strong>
          </div>
          <List
            dataSource={taskQueue}
            render={(item) => (
              <List.Item>
                <div>
                  <strong>{item.title}</strong>
                  <p className="muted">{item.detail}</p>
                </div>
                <Tag color={item.status === '已完成' ? 'green' : item.status === '进行中' ? 'orange' : 'gray'}>
                  {item.status}
                </Tag>
              </List.Item>
            )}
          />
        </Card>
        <Card bordered>
          <div className="card-title">
            <Search size={19} />
            <strong>候选质量分布</strong>
          </div>
          <div className="quality-bars">
            <div>
              <span>S/A 级优先询价</span>
              <Progress percent={28} color="#F97316" />
            </div>
            <div>
              <span>B 级矩阵铺量</span>
              <Progress percent={44} color="#2563EB" />
            </div>
            <div>
              <span>KOC/本地补量</span>
              <Progress percent={18} color="#16A34A" />
            </div>
            <div>
              <span>风险过滤</span>
              <Progress percent={10} color="#DC2626" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

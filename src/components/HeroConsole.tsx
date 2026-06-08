import { Alert, Badge, Button, Card, Progress, Space, Tag } from '@arco-design/web-react'
import { ArrowRight, Bot, MailCheck, Radar, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { agentSearchTask } from '../data/agentSearchLogs'
import { creators } from '../data/creators'

export function HeroConsole() {
  const { t } = useTranslation()
  const previewCreators = creators.slice(0, 3)

  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <Tag color="orange">ZMarking for China Creator Marketing</Tag>
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.subtitle')}</p>
        <div className="hero-actions">
          <Button type="primary" size="large" onClick={() => { window.location.hash = 'demo-workspace' }}>
            {t('hero.primary')}
            <ArrowRight size={16} />
          </Button>
          <Button size="large" onClick={() => { window.location.hash = 'budget' }}>{t('hero.secondary')}</Button>
        </div>
        <div className="hero-metrics">
          <span><strong>126</strong> 候选达人</span>
          <span><strong>18</strong> 优先询价</span>
          <span><strong>88%</strong> Agent 进度</span>
        </div>
      </div>

      <Card className="hero-console" bordered>
        <div className="console-header">
          <div>
            <span className="eyebrow">Campaign Console</span>
            <h2>国货美妆新品种草</h2>
          </div>
          <Badge status="processing" text="Agent 运行中" />
        </div>
        <Alert
          type="info"
          content="自动化浏览器 Agent 以 mock 流程模拟检索，第一版不抓取真实平台数据。"
        />
        <div className="console-progress">
          <Space>
            <Bot size={18} />
            <strong>达人检索与风险初筛</strong>
          </Space>
          <Progress percent={agentSearchTask.progress} color="#F97316" />
        </div>
        <div className="console-grid">
          {previewCreators.map((creator) => (
            <div className="console-creator" key={creator.id}>
              <div>
                <strong>{creator.name}</strong>
                <span>{creator.platform} · {creator.category}</span>
              </div>
              <Tag color={creator.riskLevel === 'low' ? 'green' : 'gold'}>{creator.tier} 级</Tag>
            </div>
          ))}
        </div>
        <div className="console-status">
          <span><Radar size={15} /> 18 个推荐对象</span>
          <span><MailCheck size={15} /> 3 个询价任务</span>
          <span><ShieldCheck size={15} /> 9 个风险过滤</span>
        </div>
      </Card>
    </section>
  )
}

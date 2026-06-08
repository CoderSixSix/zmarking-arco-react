import { Alert, Button, Card, Progress, Statistic, Tag } from '@arco-design/web-react'
import { ArrowRight, CircleAlert, ClipboardCheck, Target } from 'lucide-react'
import { campaignOverview } from '../data/campaignOverview'

export function CampaignCommandCenter() {
  return (
    <section className="section" id="command">
      <div className="section-heading">
        <span className="eyebrow">Command Center</span>
        <h2>投放指挥中心</h2>
        <p>把 campaign brief、Agent 检索、达人询价、报价、合规和履约状态集中在一个作业台里。</p>
      </div>
      <Card bordered className="command-card">
        <div className="command-head">
          <div>
            <span className="eyebrow">{campaignOverview.brand} · {campaignOverview.category}</span>
            <h3>{campaignOverview.name}</h3>
          </div>
          <Tag color="orange">{campaignOverview.stage}</Tag>
        </div>
        <div className="tag-row">
          {campaignOverview.platforms.map((platform) => <Tag key={platform}>{platform}</Tag>)}
          <Tag color="arcoblue">{campaignOverview.objective}</Tag>
          <Tag color="green">预算 ¥{campaignOverview.budget.toLocaleString()}</Tag>
        </div>
        <div className="command-progress">
          <div>
            <strong>整体进度</strong>
            <span>{campaignOverview.progress}%</span>
          </div>
          <Progress percent={campaignOverview.progress} color="#F97316" />
        </div>
        <div className="command-metrics">
          <Statistic title="预计曝光" value={campaignOverview.expectedExposure} />
          <Statistic title="预计互动" value={campaignOverview.expectedInteractions} />
          <Statistic title="预计转化" value={campaignOverview.expectedConversions} />
          <Statistic title="预计 ROI" value={campaignOverview.expectedRoi} suffix="x" />
        </div>
        <div className="command-actions">
          <Alert type="warning" content={campaignOverview.risk} />
          <div className="next-action">
            <div className="card-title">
              <Target size={18} />
              <strong>下一步动作</strong>
            </div>
            <p>{campaignOverview.nextAction}</p>
            <div className="command-buttons">
              <Button type="primary">
                <ClipboardCheck size={15} />
                处理待办
              </Button>
              <Button>
                查看详情
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </div>
        <div className="mock-note">
          <CircleAlert size={15} />
          指挥中心数据均为 mock，用于展示第二版作业台体验。
        </div>
      </Card>
    </section>
  )
}

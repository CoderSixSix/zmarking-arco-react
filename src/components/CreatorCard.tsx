import { Badge, Button, Card, Tag } from '@arco-design/web-react'
import { MailPlus } from 'lucide-react'
import type { CreatorProfile } from '../types/creator'

const riskColor = {
  low: 'green',
  medium: 'gold',
  high: 'red',
}

type CreatorCardProps = {
  creator: CreatorProfile
  onView?: (creator: CreatorProfile) => void
}

export function CreatorCard({ creator, onView }: CreatorCardProps) {
  const sourceLabel = creator.source === 'agent' ? 'Agent 检索' : creator.source === 'manual' ? '用户录入' : '历史合作'

  return (
    <Card className="creator-card" bordered>
      <div className="creator-head">
        <div>
          <h3>{creator.name}</h3>
          <p>{creator.platform} · {creator.city} · {creator.category}</p>
        </div>
        <Tag color={creator.tier === 'S' ? 'red' : 'arcoblue'}>{creator.tier}</Tag>
      </div>
      <div className="creator-metrics">
        <span><strong>{(creator.followers / 10000).toFixed(0)}万</strong>粉丝</span>
        <span><strong>{(creator.avgViews / 10000).toFixed(1)}万</strong>均播/阅</span>
        <span><strong>{creator.engagementRate}%</strong>互动率</span>
      </div>
      <p className="recommendation">{creator.recommendation}</p>
      <div className="tag-row">
        {creator.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
      </div>
      <div className="creator-foot">
        <Badge status={creator.riskLevel === 'low' ? 'success' : 'warning'} text={`风险 ${creator.riskLevel}`} />
        <Tag color={riskColor[creator.riskLevel]}>{sourceLabel}</Tag>
      </div>
      <div className="creator-price">
        <span>报价区间</span>
        <strong>¥{creator.priceRange[0].toLocaleString()} - ¥{creator.priceRange[1].toLocaleString()}</strong>
      </div>
      <div className="creator-actions">
        <Button onClick={() => onView?.(creator)}>查看详情</Button>
        <Button type="primary">
          <MailPlus size={15} />
          加入询价
        </Button>
      </div>
    </Card>
  )
}

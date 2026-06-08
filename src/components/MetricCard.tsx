import { Card, Statistic } from '@arco-design/web-react'
import type { ReactNode } from 'react'

type MetricCardProps = {
  title: string
  value: string | number
  suffix?: string
  icon?: ReactNode
}

export function MetricCard({ title, value, suffix, icon }: MetricCardProps) {
  return (
    <Card className="metric-card" bordered>
      <div className="metric-icon">{icon}</div>
      <Statistic title={title} value={value} suffix={suffix} />
    </Card>
  )
}

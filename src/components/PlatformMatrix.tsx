import { Card, Table, Tag } from '@arco-design/web-react'
import { platforms } from '../data/platforms'

export function PlatformMatrix() {
  return (
    <section className="section" id="platforms">
      <div className="section-heading">
        <span className="eyebrow">Platform Matrix</span>
        <h2>国内平台能力矩阵</h2>
        <p>用 mock 数据表达各平台内容形态、适合场景、达人类型、核心指标和合规风险。</p>
      </div>
      <Card bordered>
        <Table
          rowKey="id"
          pagination={false}
          data={platforms}
          columns={[
            {
              title: '平台',
              dataIndex: 'name',
              render: (name, record) => <Tag color={record.color}>{name}</Tag>,
            },
            { title: '内容形态', dataIndex: 'contentForms', render: (items) => items.join(' / ') },
            { title: '推荐场景', dataIndex: 'bestFor', render: (items) => items.join(' / ') },
            { title: '达人类型', dataIndex: 'creatorTypes', render: (items) => items.join(' / ') },
            { title: '核心指标', dataIndex: 'keyMetrics', render: (items) => items.join(' / ') },
            { title: '风险点', dataIndex: 'riskNotes', render: (items) => items.join(' / ') },
          ]}
        />
      </Card>
    </section>
  )
}

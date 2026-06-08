import { Card, Table, Tag } from '@arco-design/web-react'
import { quoteItems } from '../data/quoteItems'

export function QuoteBreakdown() {
  const total = quoteItems.reduce((sum, item) => sum + item.total, 0)

  return (
    <section className="section">
      <div className="section-heading compact">
        <span className="eyebrow">Quote Breakdown</span>
        <h2>报价回收与成本拆解</h2>
      </div>
      <Card bordered>
        <div className="quote-total">
          <span>mock 总预算</span>
          <strong>¥{total.toLocaleString()}</strong>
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
            { title: '服务费', dataIndex: 'serviceFee', render: (value) => `¥${value.toLocaleString()}` },
            { title: '合计', dataIndex: 'total', render: (value) => <strong>¥{value.toLocaleString()}</strong> },
          ]}
        />
      </Card>
    </section>
  )
}

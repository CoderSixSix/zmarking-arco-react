import { Card, Progress, Statistic, Table, Tag } from '@arco-design/web-react'
import { performanceReview } from '../data/performanceReview'

export function PerformanceReview() {
  const totalExposure = performanceReview.reduce((sum, item) => sum + item.exposure, 0)
  const totalInteractions = performanceReview.reduce((sum, item) => sum + item.interactions, 0)
  const totalConversions = performanceReview.reduce((sum, item) => sum + item.conversions, 0)
  const avgRoi = performanceReview.reduce((sum, item) => sum + item.roi, 0) / performanceReview.length

  return (
    <section className="section" id="review">
      <div className="section-heading">
        <span className="eyebrow">Performance Review</span>
        <h2>数据复盘预览</h2>
        <p>第二版不引入图表库，使用 Arco 指标、表格和进度条表达平台贡献与 ROI mock。</p>
      </div>
      <div className="review-grid">
        <Card bordered>
          <div className="review-metrics">
            <Statistic title="总曝光" value={totalExposure} />
            <Statistic title="总互动" value={totalInteractions} />
            <Statistic title="转化估算" value={totalConversions} />
            <Statistic title="平均 ROI" value={avgRoi.toFixed(1)} suffix="x" />
          </div>
          <div className="platform-funnel">
            {performanceReview.map((item) => (
              <div key={item.platform}>
                <div className="funnel-label">
                  <strong>{item.platform}</strong>
                  <span>{item.contribution}% 贡献</span>
                </div>
                <Progress percent={item.contribution} color={item.roi >= 3 ? '#16A34A' : '#F97316'} />
              </div>
            ))}
          </div>
        </Card>
        <Card bordered>
          <Table
            rowKey="platform"
            pagination={false}
            data={performanceReview}
            columns={[
              { title: '平台', dataIndex: 'platform', render: (value) => <Tag color="arcoblue">{value}</Tag> },
              { title: '曝光', dataIndex: 'exposure', render: (value) => value.toLocaleString() },
              { title: '互动', dataIndex: 'interactions', render: (value) => value.toLocaleString() },
              { title: '转化', dataIndex: 'conversions', render: (value) => value.toLocaleString() },
              { title: 'ROI', dataIndex: 'roi', render: (value) => <strong>{value}x</strong> },
            ]}
          />
        </Card>
      </div>
    </section>
  )
}

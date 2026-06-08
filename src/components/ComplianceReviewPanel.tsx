import { Alert, Card, Table, Tag } from '@arco-design/web-react'
import { ShieldAlert } from 'lucide-react'
import { complianceChecks } from '../data/complianceChecks'
import type { ComplianceCheck } from '../types/compliance'

const severityColor: Record<ComplianceCheck['severity'], string> = {
  low: 'green',
  medium: 'gold',
  high: 'red',
}

export function ComplianceReviewPanel() {
  return (
    <section className="section" id="compliance">
      <div className="section-heading">
        <span className="eyebrow">Compliance Review</span>
        <h2>内容合规审核面板</h2>
        <p>用 mock 数据模拟标题、脚本、口播、图文笔记和直播话术的广告合规与平台规则审核。</p>
      </div>
      <Card bordered>
        <Alert
          type="info"
          content="第二版只做前端模拟，不替代真实法务审核，也不接入真实平台规则库。"
          style={{ marginBottom: 16 }}
        />
        <Table
          rowKey="id"
          pagination={false}
          data={complianceChecks}
          columns={[
            { title: '素材类型', dataIndex: 'assetType', render: (value) => <Tag>{value}</Tag> },
            { title: '平台', dataIndex: 'platform' },
            {
              title: '结论',
              dataIndex: 'conclusion',
              render: (value, record) => <Tag color={severityColor[record.severity]}>{value}</Tag>,
            },
            { title: '发现问题', dataIndex: 'issue' },
            { title: '修改建议', dataIndex: 'suggestion' },
          ]}
        />
        <div className="compliance-summary">
          <ShieldAlert size={18} />
          <span>当前 mock 审核：1 项高风险、2 项需修改、1 项通过。</span>
        </div>
      </Card>
    </section>
  )
}

import { Alert, Card, Timeline } from '@arco-design/web-react'

export function CreatorPortalPreview() {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Creator Portal</span>
        <h2>Creator 端专区</h2>
        <p>第一版展示达人接单履约链路，暂不接真实达人登录或结算能力。</p>
      </div>
      <Card bordered className="creator-portal">
        <Alert type="warning" content="所有接单、报价、档期、收款节点均为 mock 数据。" />
        <Timeline>
          <Timeline.Item label="邀约">接收品牌合作邀约，查看 brief、预算范围和内容形式。</Timeline.Item>
          <Timeline.Item label="报价">提交报价、档期、样品需求和素材授权规则。</Timeline.Item>
          <Timeline.Item label="内容">提交脚本、初稿和发布链接，查看平台规则提示。</Timeline.Item>
          <Timeline.Item label="结算">按交付节点模拟展示收款进度。</Timeline.Item>
        </Timeline>
      </Card>
    </section>
  )
}

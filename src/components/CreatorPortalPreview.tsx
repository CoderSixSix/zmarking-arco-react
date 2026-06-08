import { Alert, Card, Timeline } from '@arco-design/web-react'

export function CreatorPortalPreview() {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Creator Portal</span>
        <h2>Creator 端专区</h2>
        <p>为达人侧提供接单、报价、内容提交、规则确认和结算节点管理。</p>
      </div>
      <Card bordered className="creator-portal">
        <Alert type="info" content="达人侧可与品牌侧工作台联动，统一管理邀约、报价和交付节点。" />
        <Timeline>
          <Timeline.Item label="邀约">接收品牌合作邀约，查看 brief、预算范围和内容形式。</Timeline.Item>
          <Timeline.Item label="报价">提交报价、档期、样品需求和素材授权规则。</Timeline.Item>
          <Timeline.Item label="内容">提交脚本、初稿和发布链接，查看平台规则提示。</Timeline.Item>
          <Timeline.Item label="结算">按交付节点展示收款进度。</Timeline.Item>
        </Timeline>
      </Card>
    </section>
  )
}

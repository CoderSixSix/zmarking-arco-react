import type { CreatorInquiry } from '../types/inquiry'

export const inquiries: CreatorInquiry[] = [
  {
    id: 'inq-001',
    creatorId: 'c-001',
    campaignId: 'camp-beauty-618',
    mode: 'ai-email',
    status: 'email-draft',
    subject: 'ZMarking 合作询价｜国货美妆新品小红书种草',
    emailBody:
      '你好，我们正在为某国货美妆品牌规划新品种草项目，预计在小红书发布 1 篇图文笔记或 1 条短视频。希望了解你的合作报价、可排期时间、样品需求以及素材授权方式。如方便，请在本周五前回复报价与档期，谢谢。',
    manualScript:
      '您好，我们这边有一个国货美妆新品种草合作，想咨询小红书图文/视频报价、排期和样品要求。方便的话我发 brief 给您看一下。',
    quotedPrice: 58000,
    schedule: '2026-06-20 至 2026-06-30',
    notes: '建议优先沟通短视频版本。',
  },
  {
    id: 'inq-002',
    creatorId: 'c-002',
    campaignId: 'camp-beauty-618',
    mode: 'manual',
    status: 'quoted',
    subject: '3C 新品测评合作询价',
    emailBody:
      '你好，我们希望邀请你参与一款 3C 新品的深度测评内容，形式为 B站中长视频。请反馈报价、排期、脚本审核节点和素材授权规则。',
    manualScript:
      '老师您好，我们有一个 3C 新品 B站测评合作，想先问一下中长视频报价和 6 月底档期。',
    quotedPrice: 150000,
    schedule: '2026-06-26 至 2026-07-08',
    notes: '已由用户手动录入报价，等待品牌确认预算。',
  },
  {
    id: 'inq-003',
    creatorId: 'c-004',
    campaignId: 'camp-local-food',
    mode: 'ai-email',
    status: 'sent',
    subject: '成都门店探店合作询价',
    emailBody:
      '你好，我们正在为成都餐饮连锁规划视频号探店内容，希望了解单店探店、团购挂载、素材二次授权的报价。',
    manualScript:
      '您好，想咨询成都餐饮门店视频号探店合作，包含团购挂载和素材授权，方便报价吗？',
    schedule: '2026-06-18 至 2026-06-25',
    notes: '已发送，等待达人回复。',
  },
]

import type { ComplianceCheck } from '../types/compliance'

export const complianceChecks: ComplianceCheck[] = [
  {
    id: 'risk-001',
    campaignId: 'camp-beauty-618',
    assetType: '标题',
    platform: '小红书',
    conclusion: '需修改',
    severity: 'medium',
    issue: '标题包含“持妆一整天不脱妆”，可能形成绝对化承诺。',
    suggestion: '改为“通勤场景下持妆表现更稳定”，并补充个体差异说明。',
  },
  {
    id: 'risk-002',
    campaignId: 'camp-beauty-618',
    assetType: '脚本',
    platform: '抖音',
    conclusion: '高风险',
    severity: 'high',
    issue: '口播中出现“敏感肌必买”，涉及泛化推荐和功效暗示。',
    suggestion: '改为“敏感肌用户建议先做局部测试”，并弱化必买表达。',
  },
  {
    id: 'risk-003',
    campaignId: 'camp-beauty-618',
    assetType: '图文笔记',
    platform: '小红书',
    conclusion: '通过',
    severity: 'low',
    issue: '已标注品牌合作，内容与 brief 对齐。',
    suggestion: '发布前保留广告合作标识，并确认评论区引导话术。',
  },
  {
    id: 'risk-004',
    campaignId: 'camp-local-food',
    assetType: '直播话术',
    platform: '抖音',
    conclusion: '需修改',
    severity: 'medium',
    issue: '优惠机制说明不够完整，可能引发售后争议。',
    suggestion: '补充活动时间、适用 SKU、退换货和库存说明。',
  },
]

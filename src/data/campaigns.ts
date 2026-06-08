import type { CampaignWorkflowStep } from '../types/campaign'

export const workflowSteps: CampaignWorkflowStep[] = [
  { title: 'Brief 已生成', owner: 'AI 策略', status: 'finish', description: '已拆解目标、平台、预算与风险。' },
  { title: '达人已推荐', owner: 'Agent 检索', status: 'finish', description: '已生成 18 个优先询价对象。' },
  { title: '询价中', owner: '品牌运营', status: 'process', description: '3 位达人进入询价工作台。' },
  { title: '报价确认', owner: '品牌方', status: 'wait', description: '等待预算和档期最终确认。' },
  { title: '内容审核', owner: '合规审核', status: 'wait', description: '脚本和广告标识待校验。' },
  { title: '数据复盘', owner: '投放分析', status: 'wait', description: '发布后回收平台指标。' },
]

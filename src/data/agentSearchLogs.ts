import type { AgentSearchTask } from '../types/agent'

export const agentSearchTask: AgentSearchTask = {
  id: 'agent-20260608-01',
  brief: '国货美妆新品，预算 80 万，小红书 + 抖音组合种草，目标 18-30 岁女性用户。',
  targetPlatforms: ['小红书', '抖音'],
  keywords: ['国货美妆', '油皮底妆', '新品试色', '夏季持妆', '成分党'],
  status: 'completed',
  progress: 88,
  candidateCount: 126,
  recommendedCount: 18,
  riskCount: 9,
  logs: [
    '生成小红书与抖音检索关键词组合。',
    '模拟打开公开平台搜索页并检索候选达人。',
    '抽取粉丝量、互动率、近期内容标签和报价线索。',
    '过滤近 90 天存在争议内容的高风险账号。',
    '生成 18 个优先询价对象和分层投放建议。',
  ],
}

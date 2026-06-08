import { Card, Form, InputNumber, Progress, Radio, Slider, Statistic, Tag } from '@arco-design/web-react'
import { useMemo, useState } from 'react'
import { budgetPreset } from '../data/calculatorPresets'

export function BudgetCalculator() {
  const [budget, setBudget] = useState(budgetPreset.totalBudget)
  const [serviceRate, setServiceRate] = useState(budgetPreset.serviceRate)
  const [objective, setObjective] = useState('种草')

  const result = useMemo(() => {
    const serviceFee = Math.round((budget * serviceRate) / 100)
    const creatorBudget = budget - serviceFee
    const topRatio = objective === '带货' ? 36 : 28
    return {
      serviceFee,
      creatorBudget,
      topBudget: Math.round((creatorBudget * topRatio) / 100),
      midBudget: Math.round((creatorBudget * 42) / 100),
      kocBudget: Math.round((creatorBudget * (100 - topRatio - 42)) / 100),
      exposure: Math.round((budget / budgetPreset.totalBudget) * budgetPreset.exposure),
      interactions: Math.round((budget / budgetPreset.totalBudget) * budgetPreset.interactions),
    }
  }, [budget, objective, serviceRate])

  return (
    <section className="section" id="budget">
      <div className="section-heading">
        <span className="eyebrow">Budget & Quote</span>
        <h2>预算计算器与报价拆解</h2>
        <p>报价模型来自本地 CSV 结构抽象，第一版用 mock 数据展示预算拆分和投放预估。</p>
      </div>
      <div className="budget-grid">
        <Card bordered>
          <Form layout="vertical">
            <Form.Item label="投放目标">
              <Radio.Group type="button" value={objective} onChange={setObjective}>
                {['曝光', '种草', '带货', '本地到店'].map((item) => <Radio value={item} key={item}>{item}</Radio>)}
              </Radio.Group>
            </Form.Item>
            <Form.Item label="总预算">
              <InputNumber value={budget} onChange={(value) => setBudget(Number(value || 0))} min={100000} step={50000} />
            </Form.Item>
            <Form.Item label={`服务费比例 ${serviceRate}%`}>
              <Slider value={serviceRate} onChange={(value) => setServiceRate(Number(value))} min={5} max={20} />
            </Form.Item>
          </Form>
        </Card>
        <Card bordered>
          <div className="budget-results">
            <Statistic title="达人预算" value={result.creatorBudget} prefix="¥" />
            <Statistic title="服务费" value={result.serviceFee} prefix="¥" />
            <Statistic title="预计曝光" value={result.exposure} />
            <Statistic title="预计互动" value={result.interactions} />
          </div>
          <div className="budget-split">
            <div>
              <span>S/A 头部</span>
              <Progress percent={Math.round((result.topBudget / result.creatorBudget) * 100)} color="#F97316" />
            </div>
            <div>
              <span>B 级腰部</span>
              <Progress percent={Math.round((result.midBudget / result.creatorBudget) * 100)} color="#2563EB" />
            </div>
            <div>
              <span>KOC/本地</span>
              <Progress percent={Math.round((result.kocBudget / result.creatorBudget) * 100)} color="#16A34A" />
            </div>
          </div>
          <div className="tag-row">
            <Tag color="orange">预计 {budgetPreset.creatorCount} 位达人</Tag>
            <Tag color="arcoblue">周期 {budgetPreset.durationDays} 天</Tag>
            <Tag color="green">mock 转化 {budgetPreset.conversions.toLocaleString()}</Tag>
          </div>
        </Card>
      </div>
    </section>
  )
}

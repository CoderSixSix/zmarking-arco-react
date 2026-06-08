import { Card, Steps, Timeline } from '@arco-design/web-react'
import { workflowSteps } from '../data/campaigns'

const Step = Steps.Step

export function WorkflowTimeline() {
  return (
    <section className="section" id="workflow">
      <div className="section-heading">
        <span className="eyebrow">Workflow</span>
        <h2>从检索到结算的履约流程</h2>
        <p>把 AI Brief、Agent 检索、询价报价、内容审核、发布监控和复盘归档放在同一个作业台里。</p>
      </div>
      <Card bordered>
        <Steps current={2}>
          {workflowSteps.map((step) => <Step key={step.title} title={step.title} description={step.owner} />)}
        </Steps>
        <Timeline className="workflow-list">
          {workflowSteps.map((step) => (
            <Timeline.Item key={step.title} label={step.owner}>
              <strong>{step.title}</strong>
              <p>{step.description}</p>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </section>
  )
}

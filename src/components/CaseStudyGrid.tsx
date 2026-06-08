import { Card, Tag } from '@arco-design/web-react'
import { caseStudies } from '../data/caseStudies'

export function CaseStudyGrid() {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Case Review</span>
        <h2>案例复盘</h2>
        <p>沉淀不同平台组合下的投放目标、内容策略和复盘指标。</p>
      </div>
      <div className="case-grid">
        {caseStudies.map((item) => (
          <Card bordered className="case-card" key={item.title}>
            <Tag color="arcoblue">{item.platform}</Tag>
            <h3>{item.title}</h3>
            <p>{item.objective}</p>
            <strong>{item.result}</strong>
            <div className="tag-row">
              {item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

import { Button, Card, Input, InputNumber, List, Message, Modal, Radio, Space, Tag } from '@arco-design/web-react'
import { Copy, MailCheck, PenLine, Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { creators } from '../data/creators'
import { inquiries as initialInquiries } from '../data/inquiries'
import type { CreatorInquiry } from '../types/inquiry'

const TextArea = Input.TextArea

const statusMap: Record<CreatorInquiry['status'], string> = {
  pending: '待询价',
  'email-draft': '邮件待确认',
  sent: '已发送',
  read: '已读',
  replied: '已回复',
  'follow-up': '需跟进',
  quoted: '已报价',
  rejected: '已拒绝',
  converted: '已转履约',
}

export function InquiryWorkspace() {
  const [inquiries, setInquiries] = useState(initialInquiries)
  const [activeId, setActiveId] = useState(initialInquiries[0].id)
  const [mode, setMode] = useState<'ai-email' | 'manual'>('ai-email')
  const activeInquiry = inquiries.find((item) => item.id === activeId) || inquiries[0]
  const activeCreator = creators.find((creator) => creator.id === activeInquiry.creatorId)

  const quoteTotal = useMemo(() => {
    return inquiries.reduce((sum, item) => sum + (item.quotedPrice || 0), 0)
  }, [inquiries])

  const quotedCount = inquiries.filter((item) => item.status === 'quoted').length
  const sentCount = inquiries.filter((item) => ['sent', 'read', 'replied', 'follow-up'].includes(item.status)).length
  const recoveryRate = Math.round((quotedCount / inquiries.length) * 100)

  const updateActiveInquiry = (patch: Partial<CreatorInquiry>) => {
    setInquiries((items) => items.map((item) => (item.id === activeInquiry.id ? { ...item, ...patch } : item)))
  }

  const mockSend = () => {
    updateActiveInquiry({ status: 'sent', mode })
    Message.success('已模拟发送询价，状态已更新为“已发送”')
  }

  const inputQuote = () => {
    Modal.confirm({
      title: '手动录入报价',
      content: '将当前达人报价模拟录入为 42,000 元，并标记为已报价。',
      onOk: () => {
        updateActiveInquiry({ quotedPrice: 42000, status: 'quoted', mode: 'manual' })
        Message.success('已录入 mock 报价')
      },
    })
  }

  return (
    <section className="section" id="inquiry">
      <div className="section-heading">
        <span className="eyebrow">Inquiry Desk</span>
        <h2>AI 邮件询价与手动询价工作台</h2>
        <p>支持 AI 生成询价邮件、用户编辑确认、mock 发送，也支持复制话术后手动沟通并录入报价。</p>
      </div>
      <div className="inquiry-grid">
        <Card bordered className="inquiry-list">
          <div className="card-title">
            <MailCheck size={19} />
            <strong>询价对象</strong>
          </div>
          <List
            dataSource={inquiries}
            render={(item) => {
              const creator = creators.find((candidate) => candidate.id === item.creatorId)
              return (
                <List.Item
                  className={item.id === activeId ? 'active-inquiry' : ''}
                  onClick={() => setActiveId(item.id)}
                >
                  <div>
                    <strong>{creator?.name}</strong>
                    <p>{creator?.platform} · {creator?.category}</p>
                  </div>
                  <Tag color={item.status === 'quoted' ? 'green' : item.status === 'sent' ? 'arcoblue' : 'orange'}>
                    {statusMap[item.status]}
                  </Tag>
                </List.Item>
              )
            }}
          />
        </Card>
        <Card bordered className="email-composer">
          <div className="composer-head">
            <div>
              <span className="eyebrow">Selected Creator</span>
              <h3>{activeCreator?.name}</h3>
            </div>
            <Radio.Group value={mode} onChange={setMode} type="button">
              <Radio value="ai-email">AI 邮件</Radio>
              <Radio value="manual">手动询价</Radio>
            </Radio.Group>
          </div>
          <Input
            value={activeInquiry.subject}
            onChange={(subject) => updateActiveInquiry({ subject })}
            prefix={<PenLine size={15} />}
          />
          <TextArea
            autoSize={{ minRows: 7, maxRows: 10 }}
            value={mode === 'ai-email' ? activeInquiry.emailBody : activeInquiry.manualScript}
            onChange={(value) =>
              updateActiveInquiry(mode === 'ai-email' ? { emailBody: value } : { manualScript: value })
            }
          />
          <Space wrap>
            <Button type="primary" onClick={mockSend}>
              <Send size={15} />
              mock 发送
            </Button>
            <Button onClick={() => Message.info('已模拟复制询价话术')}>
              <Copy size={15} />
              复制话术
            </Button>
            <Button onClick={inputQuote}>手动录入报价</Button>
          </Space>
        </Card>
        <Card bordered>
          <div className="quote-summary">
            <span>已回收报价</span>
            <strong>¥{quoteTotal.toLocaleString()}</strong>
          </div>
          <div className="sla-grid">
            <div>
              <span>报价回收率</span>
              <strong>{recoveryRate}%</strong>
            </div>
            <div>
              <span>已发送</span>
              <strong>{sentCount}</strong>
            </div>
            <div>
              <span>已报价</span>
              <strong>{quotedCount}</strong>
            </div>
          </div>
          <div className="quote-row">
            <span>当前报价</span>
            <InputNumber
              value={activeInquiry.quotedPrice}
              onChange={(value) => updateActiveInquiry({ quotedPrice: Number(value || 0), status: 'quoted' })}
              prefix="¥"
            />
          </div>
          <div className="follow-notes">
            <strong>跟进记录</strong>
            <p>{activeInquiry.notes}</p>
            <p>{activeInquiry.schedule || '暂无档期，等待达人回复。'}</p>
          </div>
          <div className="follow-notes">
            <strong>下一步建议</strong>
            <p>
              {activeInquiry.status === 'email-draft'
                ? '先审核 AI 邮件内容，确认品牌、预算、档期和素材授权表达准确。'
                : activeInquiry.status === 'sent'
                  ? 'mock 已发送超过 24 小时后，可复制手动询价话术做二次跟进。'
                  : activeInquiry.status === 'quoted'
                    ? '进入报价对比，确认是否转入履约流程。'
                    : '根据当前状态选择 AI 邮件或手动询价。'}
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}

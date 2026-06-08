import { Descriptions, Drawer, Input, Select, Tag } from '@arco-design/web-react'
import { useMemo, useState } from 'react'
import { creators } from '../data/creators'
import type { CreatorProfile } from '../types/creator'
import { CreatorCard } from './CreatorCard'

const Search = Input.Search

export function CreatorLibrary() {
  const [platform, setPlatform] = useState('全部')
  const [keyword, setKeyword] = useState('')
  const [selectedCreator, setSelectedCreator] = useState<CreatorProfile | null>(null)

  const filteredCreators = useMemo(() => {
    return creators.filter((creator) => {
      const platformMatched = platform === '全部' || creator.platform === platform
      const keywordMatched =
        creator.name.includes(keyword) || creator.category.includes(keyword) || creator.tags.some((tag) => tag.includes(keyword))
      return platformMatched && keywordMatched
    })
  }, [keyword, platform])

  return (
    <section className="section" id="creators">
      <div className="section-heading with-controls">
        <div>
          <span className="eyebrow">Creator Library</span>
          <h2>达人推荐库</h2>
          <p>达人均为 mock 数据，来源包括 Agent 检索、用户录入和历史合作。</p>
        </div>
        <div className="library-controls">
          <Select value={platform} onChange={setPlatform} style={{ width: 140 }}>
            {['全部', '抖音', '小红书', 'B站', '视频号', '微博'].map((item) => (
              <Select.Option key={item} value={item}>{item}</Select.Option>
            ))}
          </Select>
          <Search placeholder="搜索达人/垂类/标签" value={keyword} onChange={setKeyword} />
        </div>
      </div>
      <div className="creator-grid">
        {filteredCreators.map((creator) => <CreatorCard creator={creator} key={creator.id} onView={setSelectedCreator} />)}
      </div>
      <Drawer
        title={selectedCreator?.name || '达人详情'}
        visible={Boolean(selectedCreator)}
        onCancel={() => setSelectedCreator(null)}
        footer={null}
        width={520}
      >
        {selectedCreator ? (
          <div className="creator-detail">
            <Descriptions
              column={1}
              data={[
                { label: '平台/城市', value: `${selectedCreator.platform} · ${selectedCreator.city}` },
                { label: '垂类', value: selectedCreator.category },
                { label: '达人层级', value: selectedCreator.tier },
                { label: '粉丝量', value: `${(selectedCreator.followers / 10000).toFixed(0)} 万` },
                { label: '均播/均阅', value: `${(selectedCreator.avgViews / 10000).toFixed(1)} 万` },
                { label: '互动率', value: `${selectedCreator.engagementRate}%` },
                { label: '履约评分', value: selectedCreator.fulfillmentScore },
                {
                  label: '报价区间',
                  value: `¥${selectedCreator.priceRange[0].toLocaleString()} - ¥${selectedCreator.priceRange[1].toLocaleString()}`,
                },
                { label: '联系方式状态', value: selectedCreator.contactStatus },
                { label: '数据来源', value: selectedCreator.source },
              ]}
            />
            <div className="tag-row">
              {selectedCreator.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
            </div>
            <div className="detail-block">
              <strong>推荐理由</strong>
              <p>{selectedCreator.recommendation}</p>
            </div>
            <div className="detail-block">
              <strong>建议询价方式</strong>
              <p>{selectedCreator.contactStatus === 'available' ? '优先 AI 邮件询价，可由用户确认后 mock 发送。' : '建议用户手动通过 MCN 或平台私信发起询价。'}</p>
            </div>
          </div>
        ) : null}
      </Drawer>
    </section>
  )
}

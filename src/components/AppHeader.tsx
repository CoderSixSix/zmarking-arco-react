import { Button, Dropdown, Menu } from '@arco-design/web-react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { setAppLanguage } from '../i18n'

const navItems: Array<[string, string]> = [
  ['#demo-workspace', '工作台'],
  ['#command', '指挥中心'],
  ['#platforms', 'nav.platform'],
  ['#agent', 'nav.agent'],
  ['#creators', 'nav.creators'],
  ['#inquiry', 'nav.inquiry'],
  ['#budget', 'nav.budget'],
  ['#compliance', '合规审核'],
  ['#review', '数据复盘'],
  ['#workflow', 'nav.workflow'],
]

export function AppHeader() {
  const { t, i18n } = useTranslation()
  const currentLanguage = i18n.language === 'en-US' ? 'EN' : '中文'
  const [activeHash, setActiveHash] = useState(window.location.hash || '#top')

  useEffect(() => {
    const sectionIds = ['#top', ...navItems.map(([href]) => href)]

    const updateActiveHash = () => {
      const current = sectionIds
        .map((hash) => {
          const element = document.querySelector(hash)
          return element ? { hash, top: element.getBoundingClientRect().top } : null
        })
        .filter((item): item is { hash: string; top: number } => Boolean(item))
        .filter((item) => item.top <= 120)
        .sort((a, b) => b.top - a.top)[0]

      if (current) {
        setActiveHash(current.hash)
      }
    }

    const onHashChange = () => setActiveHash(window.location.hash || '#top')

    updateActiveHash()
    window.addEventListener('scroll', updateActiveHash, { passive: true })
    window.addEventListener('hashchange', onHashChange)

    return () => {
      window.removeEventListener('scroll', updateActiveHash)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  return (
    <header className="app-header">
      <a className="brand" href="#top" aria-label="ZMarking">
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>ZMarking</span>
      </a>
      <nav className="nav-links">
        {navItems.map(([href, key]) => (
          <a className={activeHash === href ? 'active' : ''} key={href} href={href}>
            {key.startsWith('nav.') ? t(key) : key}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <Dropdown
          droplist={
            <Menu>
              <Menu.Item key="zh" onClick={() => setAppLanguage('zh-CN')}>中文</Menu.Item>
              <Menu.Item key="en" onClick={() => setAppLanguage('en-US')}>English</Menu.Item>
            </Menu>
          }
        >
          <Button size="small">
            {currentLanguage}
            <ChevronDown size={14} />
          </Button>
        </Dropdown>
        <Button size="small" type="primary" onClick={() => { window.location.hash = 'demo-workspace' }}>
          进入工作台
        </Button>
      </div>
    </header>
  )
}

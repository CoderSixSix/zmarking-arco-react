import { Button, Dropdown, Menu } from '@arco-design/web-react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { setAppLanguage } from '../i18n'

const navItems = [
  ['#demo-workspace', 'Demo 工作台'],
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

  return (
    <header className="app-header">
      <a className="brand" href="#top" aria-label="ZMarking">
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>ZMarking</span>
      </a>
      <nav className="nav-links">
        {navItems.map(([href, key]) => (
          <a key={href} href={href}>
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
          预约演示
        </Button>
      </div>
    </header>
  )
}

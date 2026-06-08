import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { enUS } from './locales/en-US'
import { zhCN } from './locales/zh-CN'

const savedLanguage = localStorage.getItem('zmarking-language') || 'zh-CN'

void i18n.use(initReactI18next).init({
  resources: {
    'zh-CN': { translation: zhCN },
    'en-US': { translation: enUS },
  },
  lng: savedLanguage,
  fallbackLng: 'zh-CN',
  interpolation: {
    escapeValue: false,
  },
})

export const setAppLanguage = (language: 'zh-CN' | 'en-US') => {
  localStorage.setItem('zmarking-language', language)
  void i18n.changeLanguage(language)
}

export default i18n

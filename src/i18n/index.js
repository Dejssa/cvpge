import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import byBY from './byBY'
import byLT from './byLT'
import enUS from './enUS'
import plPL from './plPL'

i18n
  .use(initReactI18next)
  .init({
    languages: ['en-US', 'by-BY', 'by-LT', 'pl-PL'],
    lng: 'by-BY',
    // fallbackLng: 'en',
    debug: true,
    resources: {
      'en-US': enUS,
      'by-BY': byBY,
      'by-LT': byLT,
      'pl-PL': plPL,
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n

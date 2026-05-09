import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import i18n from './i18n'
import { ThemeProvider } from '@mui/material/styles'
import { I18nextProvider } from 'react-i18next'
import Application from './Application'
import applicationTheme from './theme'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={applicationTheme}>
      <I18nextProvider i18n={i18n}>
        <Application />
      </I18nextProvider>
    </ThemeProvider>
  </StrictMode>,
)

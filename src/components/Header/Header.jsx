import React, { useMemo } from 'react'

import { Book, Person } from '@mui/icons-material'
import {
  AppBar,
  Box,
  Container,
  Divider,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import LanguageSelect from './LanguageSelect'
import sx from './sx'


function Pages({ downMD }) {
  if (downMD) {
    return null
  }

  return (
    <Tabs>
      <Tab label={<Person />} sx={{ color: 'white' }} />
      <Tab label={<Book />} sx={{ color: 'white' }} />
    </Tabs>
  )
}

function Header() {
  const { t } = useTranslation('header')

  const isMobile = useMediaQuery(theme => theme.breakpoints.down('md'))

  const name = useMemo(() => {
    if (isMobile) {
      return (
        <Stack sx={sx.person(true)}>
          <Typography variant="h6">
            {t('name')}
          </Typography>
          <Typography variant="caption">
            {t('position')}
          </Typography>
        </Stack>
      )
    }

    return (
      <Stack direction="row" sx={sx.person(false)}>
        <Typography variant="subtitle1">
          {t('name')}
        </Typography>
        <Divider orientation="vertical" sx={sx.divider} />
        <Typography variant="subtitle1">
          {t('position')}
        </Typography>
      </Stack>
    )
  }, [isMobile, t])

  return (
    <AppBar sx={sx.bar(isMobile)}>
      <Toolbar disableGutters>
        <Container maxWidth="lg">
          <Stack
            direction="row"
              sx={sx.barContent}
          >
            {name}
            <LanguageSelect />
          </Stack>
        </Container>
      </Toolbar>
    </AppBar>
  )
}

export default Header

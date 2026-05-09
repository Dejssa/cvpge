import React, { useEffect, useMemo } from 'react'

import {
  Box,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import Translation from '../Translation'
import { yearDiff } from '../../utils/date'

import sx from './sx'
import CompaniesBlock from './Companies/Companies'


function AboutMe() {
  const { t } = useTranslation('body')

  useEffect(() => {
    document.title = 'About me'
  }, [])

  const myYearExperience = useMemo(() => {
    const firstWorkDay = new Date(2018, 3, 9)
    const currentDay = new Date()

    return yearDiff(currentDay, firstWorkDay)
  }, [])

  return (
    <Box sx={sx.container}>
      <Box sx={sx.section()}>
        <Container maxWidth="lg" >
          <Stack sx={sx.sectionExperience}>
            <Typography variant="h3">
              {t('responsibilities')}
            </Typography>
            <Translation
              t={t}
              variant="h5"
              text="main"
              values={{ years: myYearExperience }}
            />
          </Stack>
        </Container>
      </Box>
      <Box sx={sx.section(false)}>
        <Container maxWidth="lg">
          <Translation t={t} text="skills" />
        </Container>
      </Box>
      <Box sx={sx.section(true)}>
        <CompaniesBlock />
      </Box>
    </Box>
  )
}

export default AboutMe

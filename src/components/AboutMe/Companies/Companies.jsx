import { Box, Container, Stack, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import CompanyLink from './CompanyLink'
import sx from './sx'

const companies = [
  {
    title: 'EpolSoft',
    link: 'https://www.epolsoft.com/en/home/',
  },
  {
    title: 'NGrem',
    link: 'http://ngrem.net/',
  },
  {
    title: 'Masteria',
    link: 'https://masteria.by/',
  },
  {
    title: 'QuantaTech',
  },
  {
    title: 'Devstander',
    link: 'https://https://devstander.com/',
    current: true,
  },
]

const CompaniesBlock = () => {
  const { t } = useTranslation('body')

  return (
    <Container maxWidth="lg">
      <Box>
        <Typography variant="subtitle1">
          {t('companies.title')}
        </Typography>
        <Stack direction="row" sx={sx.container}>
          {companies.map(item => <CompanyLink key={item.title} item={item} />)}
        </Stack>
      </Box>
    </Container>
  )
}

export default CompaniesBlock
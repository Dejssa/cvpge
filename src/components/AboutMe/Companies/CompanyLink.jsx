import { Tooltip, Typography } from '@mui/material'
import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import sx from './sx'

function CompanyLink({ item }) {
  const { t } = useTranslation('body')

  const title = useMemo(() => {
    if (!item.link) {
      return (
      <Typography
        sx={sx.link(item.link, item.current)}
        variant="subtitle2"
      >
        {item.title}
      </Typography>
      )
    }

    return (
        <Typography
          sx={sx.link(item.link, item.current)}
          variant="subtitle2"
          component='a'
          href={item.link}
          target='_blank'
        >
          {item.title}
        </Typography>
    )
  }, [item])

  if (item.current) {
    return (
      <Tooltip title={t('companies.current')}>
        {title}
      </Tooltip>
    )
  }

  return title
}

export default CompanyLink
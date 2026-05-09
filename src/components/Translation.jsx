import React from 'react'

import { Typography } from '@mui/material'
import { Trans } from 'react-i18next'

const components = {
  b: <b />,
}

function Translation({ t, text, values, ...props }) {
  return (
    <Typography {...props}>
      <Trans
        t={t}
        i18nKey={text}
        values={values}
        components={components}
      />
    </Typography>
  )
}

export default Translation

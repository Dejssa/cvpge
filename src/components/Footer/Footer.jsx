import { useCallback } from 'react'

import {
  Box,
  Container,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'

import socials from './socials'
import sx from './sx'

function Footer() {
  const socialIcon = useCallback(item => (
    <Tooltip title={item.text}>
      <Typography
        sx={sx.social}
        target="_blank"
        href={item.link}
        component="a"
      >
        {item.icon}
      </Typography>
    </Tooltip>
  ), [])

  return (
    <Box sx={sx.section}>
      <Container maxWidth="xs">
        <Stack direction="row" sx={sx.content}>
          {socials.map(socialIcon)}
        </Stack>
        <Stack
          sx={sx.content}
          alignItems="center"
        >
          {/* <Typography variant="caption" sx={sx.poweredText}>
            {t('title')}
          </Typography> */}
        </Stack>
      </Container>
    </Box>
  )
}

export default Footer

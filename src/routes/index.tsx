import { createFileRoute } from '@tanstack/react-router'
import { Container, Typography } from '@mui/material'
import { useContext } from 'react'

import { AppLanguageContext } from '#/contexts/AppLanguageContext'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'

  return (
    <Container
      component="main"
      maxWidth="lg"
      sx={{
        pt: { xs: 12, md: 13 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Typography component="h1" variant="h3">
        {isPL ? 'Panel zarządzania' : 'Management panel'}
      </Typography>
    </Container>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { Avatar, Box, Card, Container, Typography } from '@mui/material'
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
      <Typography
        color="text.secondary"
        sx={{ mt: 1.5, maxWidth: '65ch' }}
        variant="body1"
      >
        {isPL
          ? 'Wszystkie obszary strony w jednym miejscu.'
          : 'An overview of the areas managed by this panel.'}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.45fr 1fr' },
          gap: 3,
          mt: { xs: 4, md: 5 },
        }}
      >
        <Card
          component="section"
          aria-labelledby="panel-welcome-heading"
          sx={{
            p: { xs: 2.5, sm: 3 },
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            alignSelf: 'start',
          }}
        >
          <Box>
            <Typography component="h2" id="panel-welcome-heading" variant="h5">
              {isPL ? 'Witamy w panelu' : 'Welcome to your panel'}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 2 }} variant="body2">
              {isPL
                ? 'Tutaj zarządzasz treściami witryny i sprawdzasz kontakt od odwiedzających.'
                : 'Manage website content and review messages from visitors here.'}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
            <Avatar
              aria-hidden="true"
              variant="rounded"
              sx={{
                width: 42,
                height: 42,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: '0.95rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              DP
            </Avatar>
            <Box>
              <Typography variant="body2">Dawid Piegza</Typography>
              <Typography color="text.secondary" variant="caption">
                {isPL ? 'Administrator sieci' : 'Network administrator'}
              </Typography>
            </Box>
          </Box>
        </Card>
      </Box>
    </Container>
  )
}

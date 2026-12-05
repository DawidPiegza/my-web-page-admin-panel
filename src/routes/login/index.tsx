import { createFileRoute } from '@tanstack/react-router'
import { createUserSchema } from '#/db/schema/user'
import { loginUser } from '#/utils/functions/loginUser.function'
import {
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'

import { useContext } from 'react'

import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useMutation } from '@tanstack/react-query'
import { enqueueSnackbar } from 'notistack'
import type { ZodObject, ZodEmail, ZodString } from 'zod'
import type { $strip } from 'zod/v4/core'

export const Route = createFileRoute('/login/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const userSchema = createUserSchema(language.appLanguage)

  const loginUserMutation = useMutation({
    mutationFn: async (data: {
      lang: 'PL' | 'ENG'
      email: string
      password: string
    }) => {
      return loginUser({ data })
    },
    onError: (error) => {
      enqueueSnackbar(error.message, { variant: 'error' })
    },
    onSuccess: () => {
      enqueueSnackbar(
        isPL ? 'Wiadomość wysłana pomyślnie' : 'Message sent successfully',
        { variant: 'success' },
      )
    },
  })

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onBlur: userSchema,
      onSubmit: userSchema,
    },
    onSubmit: async ({ value }) => {
      await loginUserMutation.mutateAsync({
        lang: language.appLanguage,
        email: value.email,
        password: value.password,
      })
    },
  })

  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{
        pt: { xs: 12, md: 13 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography component="h1" variant="h5">
          {isPL ? 'Zaloguj się' : 'Sign in'}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }} variant="body2">
          {isPL
            ? 'Zaloguj się, aby zarządzać treścią strony.'
            : 'Sign in to manage the website content.'}
        </Typography>

        <Box
          component="form"
          noValidate
          sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}
        >
          <TextField
            id="login-email"
            name="email"
            type="email"
            label={isPL ? 'Adres e-mail' : 'Email address'}
            autoComplete="username"
            autoFocus
            fullWidth
          />
          <TextField
            id="login-password"
            name="password"
            label={isPL ? 'Hasło' : 'Password'}
            autoComplete="current-password"
            fullWidth

            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton edge="end"></IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button type="submit" variant="contained" fullWidth>
            {isPL ? 'Zaloguj się' : 'Sign in'}
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}
function useForm(arg0: {
  defaultValues: { email: string; password: string }
  validators: {
    onBlur: ZodObject<{ email: ZodEmail; password: ZodString }, $strip>
    onSubmit: ZodObject<{ email: ZodEmail; password: ZodString }, $strip>
  }
  onSubmit: ({ value }: { value: any }) => Promise<void>
}) {
  throw new Error('Function not implemented.')
}

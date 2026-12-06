import { createFileRoute } from '@tanstack/react-router'
import { createUserSchema } from '#/db/schema/user'
import { loginUser } from '#/utils/functions/loginUser.function'
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from '@mui/material'

import { useContext } from 'react'

import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useMutation } from '@tanstack/react-query'
import { enqueueSnackbar } from 'notistack'
import { useForm } from '@tanstack/react-form'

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
      enqueueSnackbar(isPL ? 'Logowanie się powiodło' : 'Login successful', {
        variant: 'success',
      })
    },
  })

  const loginForm = useForm({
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
          onSubmit={(e) => {
            e.preventDefault()
            loginForm.handleSubmit(e)
          }}
          sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}
        >
          <loginForm.Field
            name="email"
            children={(field) => (
              <TextField
                id="login-email"
                name={field.name}
                type="email"
                label={isPL ? 'Adres e-mail' : 'Email address'}
                autoComplete="username"
                autoFocus
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                error={field.state.meta.errors.length > 0}
                helperText={field.state.meta.errors
                  .map((err) => String(err?.message))
                  .join(', ')}
                fullWidth
              />
            )}
          />
          <loginForm.Field name="password">
            {(field) => (
              <TextField
                id="login-password"
                name={field.name}
                type="password"
                label={isPL ? 'Hasło' : 'Password'}
                autoComplete="current-password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                error={field.state.meta.errors.length > 0}
                helperText={field.state.meta.errors
                  .map((err) => String(err?.message))
                  .join(', ')}
              />
            )}
          </loginForm.Field>

          <Button type="submit" variant="contained" fullWidth>
            {isPL ? 'Zaloguj się' : 'Sign in'}
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}

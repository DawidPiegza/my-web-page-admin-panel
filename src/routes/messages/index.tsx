import { createFileRoute } from '@tanstack/react-router'
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  Button,
  Box,
  TextField,
  Alert,
  Chip,
  CircularProgress,
} from '@mui/material'
import type { Theme } from '@mui/material'
import dayjs from 'dayjs'
import { getMessages } from '#/utils/functions/getMessages.fuctions'
import { useContext, useMemo } from 'react'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'

const stackedRowSx = (theme: Theme) => ({
  [theme.breakpoints.down('md')]: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 0.5,
    py: 1.5,
    px: 2,
    borderBottom: 1,
    borderColor: 'divider',
    '&:last-child td, &:last-child th': { border: 0 },
  },
})

const stackedCellSx = (theme: Theme) => ({
  [theme.breakpoints.down('md')]: {
    display: 'block',
    p: 0,
    borderBottom: 0,
  },
})

const messagesSearchSchema = z.object({
  email: z.string().catch(''),
  sort: z.enum(['asc', 'desc']).catch('desc'),
})

export const Route = createFileRoute('/messages/')({
  validateSearch: messagesSearchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const { email, sort } = Route.useSearch()
  const hasEmailFilter = email.trim() !== ''
  const navigate = Route.useNavigate()

  const messagesQuery = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(),
  })

  const visibleMessages = useMemo(() => {
    const query = email.trim().toLowerCase()
    return (messagesQuery.data ?? [])
      .filter((row) => row.email.toLowerCase().includes(query))
      .sort((a, b) => {
        const diff = dayjs(a.createdAt).valueOf() - dayjs(b.createdAt).valueOf()
        return sort === 'asc' ? diff : -diff
      })
  }, [messagesQuery.data, email, sort])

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
        {isPL ? 'Wiadomości' : 'Messages'}
      </Typography>
      <Box component={Paper} sx={{ p: 2, mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          label={isPL ? 'Filtruj po adresie e-mail' : 'Filter by email'}
          value={email}
          onChange={(event) =>
            navigate({
              search: (prev) => ({ ...prev, email: event.target.value }),
              replace: true,
            })
          }
        />
      </Box>
      {messagesQuery.isPending && (
        <Paper
          role="status"
          sx={{ display: 'grid', placeItems: 'center', gap: 1.5, py: 6 }}
        >
          <CircularProgress size={28} aria-hidden="true" />
          <Typography variant="body2" color="text.secondary">
            {isPL ? 'Ładowanie wiadomości' : 'Loading messages'}
          </Typography>
        </Paper>
      )}

      {messagesQuery.isError && (
        <Paper sx={{ p: 2.5 }}>
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => messagesQuery.refetch()}
              >
                {isPL ? 'Spróbuj ponownie' : 'Try again'}
              </Button>
            }
          >
            {isPL
              ? 'Nie udało się wczytać wiadomości.'
              : 'Messages could not be loaded.'}
          </Alert>
        </Paper>
      )}

      {messagesQuery.data && visibleMessages.length === 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            {hasEmailFilter
              ? isPL
                ? 'Brak wyników'
                : 'No matches'
              : isPL
                ? 'Brak wiadomości'
                : 'No messages yet'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {hasEmailFilter
              ? isPL
                ? `Żadna wiadomość nie pasuje do „${email}”.`
                : `No messages match “${email}”.`
              : isPL
                ? 'Wiadomości z formularza kontaktowego pojawią się tutaj.'
                : 'Messages from the contact form will appear here.'}
          </Typography>
          {hasEmailFilter && (
            <Button
              size="small"
              sx={{ mt: 1.5, ml: -1 }}
              onClick={() =>
                navigate({
                  search: (prev) => ({ ...prev, email: '' }),
                  replace: true,
                })
              }
            >
              {isPL ? 'Wyczyść filtr' : 'Clear filter'}
            </Button>
          )}
        </Paper>
      )}

      {visibleMessages.length > 0 && (
        <TableContainer component={Paper}>
          <Table
            sx={{ minWidth: { xs: 0, md: 650 } }}
            aria-label={isPL ? 'Lista wiadomości' : 'Messages list'}
          >
            <TableHead>
              <TableRow>
                <TableCell align="left" sortDirection={sort}>
                  <TableSortLabel
                    active
                    direction={sort}
                    onClick={() =>
                      navigate({
                        search: (prev) => ({
                          ...prev,
                          sort: sort === 'asc' ? 'desc' : 'asc',
                        }),
                      })
                    }
                  >
                    {isPL
                      ? sort === 'desc'
                        ? 'Odebrano (najnowsze)'
                        : 'Odebrano (najstarsze)'
                      : sort === 'desc'
                        ? 'Received (newest first)'
                        : 'Received (oldest first)'}
                  </TableSortLabel>
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ display: { xs: 'none', md: 'table-cell' } }}
                >
                  Email
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ display: { xs: 'none', md: 'table-cell' } }}
                >
                  {isPL ? 'Stan' : 'Status'}
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ display: { xs: 'none', md: 'table-cell' } }}
                ></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visibleMessages.map((row) => {
                const isUnread = row.readAt === null
                return (
                  <TableRow key={row.id} sx={stackedRowSx}>
                    <TableCell
                      align="left"
                      sx={[stackedCellSx, { fontWeight: isUnread ? 700 : 400 }]}
                    >
                      {dayjs(row.createdAt).format('DD.MM.YYYY HH:mm')}
                    </TableCell>
                    <TableCell
                      align="left"
                      sx={[
                        stackedCellSx,
                        {
                          fontWeight: isUnread ? 700 : 400,
                          overflowWrap: 'anywhere',
                        },
                      ]}
                    >
                      {row.email}
                    </TableCell>
                    <TableCell align="left" sx={stackedCellSx}>
                      <Chip
                        size="small"
                        label={
                          isUnread
                            ? isPL
                              ? 'Nieodczytana'
                              : 'Unread'
                            : isPL
                              ? 'Odczytana'
                              : 'Read'
                        }
                        color={isUnread ? 'primary' : 'default'}
                        variant={isUnread ? 'filled' : 'outlined'}
                      />
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={[
                        stackedCellSx,
                        (theme) => ({
                          [theme.breakpoints.down('md')]: {
                            alignSelf: 'stretch',
                          },
                        }),
                      ]}
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        aria-label={
                          isPL
                            ? `Pokaż wiadomość od ${row.email}`
                            : `View message from ${row.email}`
                        }
                      >
                        {isPL ? 'Pokaż' : 'View'}
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  )
}

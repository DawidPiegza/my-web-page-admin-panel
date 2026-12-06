import db from '#/db'
import { user } from '#/db/schema/user'
import { errorsHandlerMiddleware } from '#/utils/middlewares/errorsHandlerMiddleware'
import { createServerFn } from '@tanstack/react-start'
import { and, eq } from 'drizzle-orm'

export const loginUser = createServerFn({ method: 'GET' })
  .validator(
    (data: { lang: 'PL' | 'ENG'; email: string; password: string }) => data,
  )
  .middleware([errorsHandlerMiddleware])
  .handler(async ({ data }) => {
    const currentUser = await db
      .select({
        id: user.id,
        email: user.email,
      })
      .from(user)
      .where(and(eq(user.email, data.email), eq(user.password, data.password)))
      .limit(1)
    if (currentUser.length === 0)
      throw new Error(
        data.lang === 'PL' ? 'Logowanie się nie powiodło' : 'Login failed',
      )

    return currentUser
  })

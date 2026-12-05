import db from '#/db'
import { contactMessages } from '#/db/schema/message'
import { databaseErrorsHandlerMiddleware } from '#/utils/middlewares/databaseErrorsHandlerMiddleware'
import { createServerFn } from '@tanstack/react-start'

export const loginUser = createServerFn({ method: 'GET' })
  .validator(
    (data: { lang: 'PL' | 'ENG'; email: string; password: string }) => data,
  )
  .middleware([databaseErrorsHandlerMiddleware])
  .handler(async ({ data }) => {
    await db.(contactMessages).values({
      email: data.email,
      message: data.password,
    })
  })

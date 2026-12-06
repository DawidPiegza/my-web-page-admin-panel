import db from '#/db'
import { contactMessages } from '#/db/schema/message'
import { errorsHandlerMiddleware } from '#/utils/middlewares/errorsHandlerMiddleware'
import { createServerFn } from '@tanstack/react-start'

export const getMessages = createServerFn({ method: 'GET' })
  .middleware([errorsHandlerMiddleware])
  .handler(async () => {
    return await db.select().from(contactMessages)
  })

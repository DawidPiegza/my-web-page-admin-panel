import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core'
import { z } from 'zod'

export const user = pgTable('user', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 254 }).notNull().unique(),
  password: varchar('password', { length: 128 }).notNull(),
})

const userErrors = {
  PL: {
    invalidEmail: 'Nieprawidłowy adres e-mail',
    invalidPassword: 'Nieprawidłowe hasło',
  },
  ENG: {
    invalidEmail: 'Invalid email address',
    invalidPassword: 'Invalid password',
  },
}

export const createUserSchema = (appLanguage: 'PL' | 'ENG') => {
  const errors = userErrors[appLanguage]

  return z.object({
    email: z.email(errors.invalidEmail),
    password: z.string().min(8, errors.invalidPassword),
  })
}

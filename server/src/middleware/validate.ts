import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

// Validates req.body against a Zod schema and replaces it with the parsed value
export const validate =
  (schema: ZodType): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      res.status(400).json({ message: 'Invalid request', issues: result.error.issues })
      return
    }
    req.body = result.data
    next()
  }

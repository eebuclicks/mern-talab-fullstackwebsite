import type { ErrorRequestHandler, RequestHandler } from 'express'
import { env } from '../config/env.js'

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({ message: `Not found: ${req.originalUrl}` })
}

// Express 5 forwards rejected promises from async handlers here automatically
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err)
  const status = err.status ?? (err.name === 'CastError' ? 400 : 500)
  res.status(status).json({
    message: err.message ?? 'Something went wrong',
    ...(env.NODE_ENV !== 'production' && { stack: err.stack }),
  })
}

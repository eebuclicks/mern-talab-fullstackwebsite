import 'dotenv/config'
import { z } from 'zod'

// Fail fast on boot if config is missing or malformed
const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(5001),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
})

export const env = schema.parse(process.env)

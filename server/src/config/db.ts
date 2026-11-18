import dns from 'node:dns'
import mongoose from 'mongoose'
import { env } from './env.js'

// On some macOS networks Node's resolver falls back to 127.0.0.1, which breaks
// the SRV lookup that mongodb+srv:// URIs need. Use public resolvers instead.
if (dns.getServers().every((s) => s === '127.0.0.1' || s === '::1')) {
  dns.setServers(['1.1.1.1', '8.8.8.8'])
}

export async function connectDB() {
  await mongoose.connect(env.MONGODB_URI)
  console.log(`MongoDB connected: ${mongoose.connection.host}`)
}

import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import { MenuItemModel } from './models/MenuItem.js'

const items = [
  { name: 'Cutting Chai', description: 'Half glass, full josh', price: 15, category: 'chai' },
  { name: 'Masala Chai', description: 'Adrak, elaichi, love', price: 25, category: 'chai' },
  { name: 'Kulhad Chai', description: 'Served in clay, tastes like home', price: 30, category: 'chai' },
  { name: 'Bun Maska', description: 'Soft bun, generous butter', price: 40, category: 'snacks' },
  { name: 'Samosa', description: 'Crispy, spicy, two pieces', price: 30, category: 'snacks' },
  { name: 'Maggi', description: 'Tapri-style, extra masala', price: 50, category: 'snacks' },
]

await connectDB()
await MenuItemModel.deleteMany({})
await MenuItemModel.insertMany(items)
console.log(`Seeded ${items.length} menu items`)
await mongoose.disconnect()

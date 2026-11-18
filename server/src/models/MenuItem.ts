import { Schema, model, type InferSchemaType } from 'mongoose'

const menuItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: ['chai', 'snacks', 'sutta', 'other'],
      default: 'chai',
    },
    available: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export type MenuItem = InferSchemaType<typeof menuItemSchema>
export const MenuItemModel = model('MenuItem', menuItemSchema)

import { Router } from 'express'
import { z } from 'zod'
import { MenuItemModel } from '../models/MenuItem.js'
import { validate } from '../middleware/validate.js'

const router = Router()

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().nonnegative(),
  category: z.enum(['chai', 'snacks', 'sutta', 'other']).default('chai'),
  available: z.boolean().default(true),
})

router.get('/', async (_req, res) => {
  const items = await MenuItemModel.find().sort({ category: 1, name: 1 }).lean()
  res.json(items)
})

router.get('/:id', async (req, res) => {
  const item = await MenuItemModel.findById(req.params.id).lean()
  if (!item) {
    res.status(404).json({ message: 'Menu item not found' })
    return
  }
  res.json(item)
})

router.post('/', validate(createSchema), async (req, res) => {
  const item = await MenuItemModel.create(req.body)
  res.status(201).json(item)
})

router.patch('/:id', validate(createSchema.partial()), async (req, res) => {
  const item = await MenuItemModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).lean()
  if (!item) {
    res.status(404).json({ message: 'Menu item not found' })
    return
  }
  res.json(item)
})

router.delete('/:id', async (req, res) => {
  const item = await MenuItemModel.findByIdAndDelete(req.params.id)
  if (!item) {
    res.status(404).json({ message: 'Menu item not found' })
    return
  }
  res.status(204).end()
})

export default router

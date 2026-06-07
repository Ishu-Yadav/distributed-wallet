import { Router, Request, Response } from 'express'
import Wallet from '../models/Wallet'

const router = Router()

// Create wallet for new user
router.post('/create', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body
    const existing = await Wallet.findOne({ userId })
    if (existing) return res.status(400).json({ error: 'Wallet already exists' })

    const wallet = await Wallet.create({ userId, balance: 0, version: 0 })
    res.status(201).json({ message: 'Wallet created', wallet })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Get balance
router.get('/balance/:userId', async (req: Request, res: Response) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.params.userId })
    if (!wallet) return res.status(404).json({ error: 'Wallet not found' })
    res.json({ userId: wallet.userId, balance: wallet.balance })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Credit
router.post('/credit', async (req: Request, res: Response) => {
  try {
    const { userId, amount } = req.body
    const wallet = await Wallet.findOne({ userId })
    if (!wallet) return res.status(404).json({ error: 'Wallet not found' })

    const updated = await Wallet.findOneAndUpdate(
      { userId, version: wallet.version },
      { $inc: { balance: amount, version: 1 } },
      { new: true }
    )

    if (!updated) return res.status(409).json({ error: 'Conflict — please retry' })
    res.json({ message: 'Credited', balance: updated.balance })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Debit
router.post('/debit', async (req: Request, res: Response) => {
  try {
    const { userId, amount } = req.body
    const wallet = await Wallet.findOne({ userId })
    if (!wallet) return res.status(404).json({ error: 'Wallet not found' })

    if (wallet.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' })
    }

    const updated = await Wallet.findOneAndUpdate(
      { userId, version: wallet.version },
      { $inc: { balance: -amount, version: 1 } },
      { new: true }
    )

    if (!updated) return res.status(409).json({ error: 'Conflict — please retry' })
    res.json({ message: 'Debited', balance: updated.balance })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
import { Router, Request, Response } from 'express'
import LedgerEntry from '../models/Ledger'

const router = Router()

router.post('/entry', async (req: Request, res: Response) => {
  try {
    const { userId, type, amount, description } = req.body
    const entry = await LedgerEntry.create({ userId, type, amount, description })
    res.status(201).json({ message: 'Entry recorded', entry })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/entries/:userId', async (req: Request, res: Response) => {
  try {
    const entries = await LedgerEntry.find({ userId: req.params.userId })
      .sort({ timestamp: -1 })
    res.json({ entries })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/balance/:userId', async (req: Request, res: Response) => {
  try {
    const entries = await LedgerEntry.find({ userId: req.params.userId })
    
    const balance = entries.reduce((acc, entry) => {
      return entry.type === 'credit' 
        ? acc + entry.amount 
        : acc - entry.amount
    }, 0)

    res.json({ userId: req.params.userId, balance })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
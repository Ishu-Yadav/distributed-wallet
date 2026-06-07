import { Router, Request, Response } from 'express'
import axios from 'axios'

const router = Router()

router.get('/check/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params

    // Wallet se balance lo
    const walletRes = await axios.get(`${process.env.WALLET_SERVICE}/wallet/balance/${userId}`)
    const walletBalance = walletRes.data.balance
    const ledgerRes = await axios.get(`${process.env.LEDGER_SERVICE}/ledger/balance/${userId}`)
    const ledgerBalance = ledgerRes.data.balance

    const match = walletBalance === ledgerBalance

    res.json({
      userId,
      walletBalance,
      ledgerBalance,
      match,
      status: match ? '✅ Balanced' : '❌ MISMATCH — investigate!'
    })
  } catch (err) {
    console.error('Reconciliation error:', err)
    res.status(500).json({ error: 'Reconciliation failed' })
  }
})

export default router
import express from 'express'
import dotenv from 'dotenv'
import walletRoutes from './routes/wallet'

dotenv.config()

import connect from './db'

const app = express()
app.use(express.json())

connect()


app.use('/wallet', walletRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'wallet-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Wallet service on port ${process.env.PORT}`)
})
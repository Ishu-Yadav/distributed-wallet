import express from 'express'
import dotenv from 'dotenv'
import ledgerRoutes from './routes/ledger'

dotenv.config()

import connect from './db'

const app = express()
app.use(express.json())

connect()


app.use('/ledger', ledgerRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ledger-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Ledger service on port ${process.env.PORT}`)
})
import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

import connect from './db'
import reconciliationRoutes from './routes/reconciliation'

const app = express()
app.use(express.json())
app.use('/reconciliation', reconciliationRoutes)
app.use(express.json())

connect()

app.get('/health', (req, res) => {
  res.json({ status: 'reconciliation-service up' })
})

app.listen(process.env.PORT, () => {
  console.log(`Reconciliation service on port ${process.env.PORT}`)
})
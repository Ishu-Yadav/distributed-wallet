import mongoose, { Document } from 'mongoose'

export interface ILedgerEntry extends Document {
  userId: string
  type: 'credit' | 'debit'
  amount: number
  description: string
  timestamp: Date
}

const ledgerSchema = new mongoose.Schema<ILedgerEntry>({
  userId: { type: String, required: true },
  type: { type: String, enum: ['credit', 'debit'], required: true },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
})

export default mongoose.model<ILedgerEntry>('LedgerEntry', ledgerSchema)
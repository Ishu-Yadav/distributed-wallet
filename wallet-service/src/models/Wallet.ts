import mongoose, { Document } from 'mongoose'

export interface IWallet extends Document {
  userId: string
  balance: number
  version: number
}

const walletSchema = new mongoose.Schema<IWallet>({
  userId: { type: String, required: true, unique: true },
  balance: { type: Number, required: true, default: 0 },
  version: { type: Number, default: 0 }
}, { timestamps: true })

export default mongoose.model<IWallet>('Wallet', walletSchema)
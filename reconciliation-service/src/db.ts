import mongoose from 'mongoose'

const connect = async (): Promise<void> => {
  await mongoose.connect(process.env.MONGO_URI as string)
  console.log('MongoDB connected')
}

export default connect
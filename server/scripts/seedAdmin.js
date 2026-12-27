import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import Admin from '../models/Admin.js'

dotenv.config()

const EMAIL = 'afreen@example.com'
const PASSWORD = process.env.ADMIN_PASSWORD

await mongoose.connect(process.env.MONGO_URI)
const hash = await bcrypt.hash(PASSWORD, 10)
await Admin.findOneAndUpdate({ email: EMAIL }, { password: hash }, { upsert: true })
console.log('Admin ready:', EMAIL)
await mongoose.disconnect()

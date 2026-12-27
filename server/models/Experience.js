import mongoose from 'mongoose'

const experienceSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['experience', 'education'] },
  title: { type: String, required: true, trim: true },
  organization: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: Date,
  description: String,
}, { timestamps: true })

export default mongoose.model('Experience', experienceSchema)
import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: [String],
    category: String,
    image: String, challenges: String, screenshots: [String],
    liveUrl: String,
    githubUrl: String,
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Project', projectSchema)
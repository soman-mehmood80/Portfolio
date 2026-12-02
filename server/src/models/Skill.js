import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'mobile', 'ai', 'tools'],
      default: 'frontend',
    },
    level: { type: Number, min: 1, max: 100, default: 80 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Skill', skillSchema);

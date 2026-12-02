import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    details: { type: String, default: '' },
    category: {
      type: String,
      enum: ['web', 'mobile', 'ai', 'other'],
      default: 'web',
    },
    image: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    gallery: [{ type: String }],
    tech: [{ type: String }],
    features: [{ type: String }],
    liveUrl: { type: String, default: '' },
    repoUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Project', projectSchema);

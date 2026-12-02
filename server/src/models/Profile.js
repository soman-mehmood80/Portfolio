import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    name: { type: String, default: 'Muhammad Soman' },
    headline: { type: String, default: 'Website & Mobile App Developer' },
    subtitle: { type: String, default: 'MERN Stack · Flutter · Dart · Generative AI' },
    bio: { type: String, default: '' },
    email: { type: String, default: 'muhammadsoman757@gmail.com' },
    phone: { type: String, default: '' },
    location: { type: String, default: 'Available for remote work' },
    availability: { type: String, default: 'Open to new projects' },
    avatar: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    stats: {
      projects: { type: Number, default: 0 },
      technologies: { type: Number, default: 0 },
      platforms: { type: Number, default: 2 },
    },
  },
  { timestamps: true },
);

export default mongoose.model('Profile', profileSchema);

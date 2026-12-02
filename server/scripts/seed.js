import '../src/config/env.js';
import mongoose from 'mongoose';
import Project from '../src/models/Project.js';
import Skill from '../src/models/Skill.js';
import Profile from '../src/models/Profile.js';
import { projects, skills, profile } from '../src/data/seed.js';

if (!process.env.MONGO_URI) {
  console.error('Set MONGO_URI in .env before seeding. (Without it the app runs in demo mode automatically.)');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
  ]);
  await Project.insertMany(projects);
  await Skill.insertMany(skills);
  await Profile.findOneAndUpdate({ key: 'main' }, profile, { upsert: true, new: true });

  console.log(`✅ Seeded ${projects.length} projects, ${skills.length} skills and the profile.`);
} catch (error) {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

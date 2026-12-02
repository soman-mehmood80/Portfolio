import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Profile from '../models/Profile.js';
import Message from '../models/Message.js';
import { projects as seedProjects, skills as seedSkills, profile as seedProfile } from '../data/seed.js';

// When MONGO_URI is missing/unreachable the API still works with this in-memory store.
let memoryMode = true;
const clone = (value) => JSON.parse(JSON.stringify(value));
const newId = () => new mongoose.Types.ObjectId().toString();

const memory = {
  projects: clone(seedProjects).map((project) => ({ ...project, id: newId() })),
  skills: clone(seedSkills).map((skill) => ({ ...skill, id: newId() })),
  profile: clone(seedProfile),
  messages: [],
};

export function setMemoryMode(value) {
  memoryMode = Boolean(value);
}

export function isMemoryMode() {
  return memoryMode;
}

const plain = (doc) => {
  if (!doc) return null;
  const raw = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return { ...raw, id: String(raw._id ?? doc._id ?? '') };
};

// ── Projects ────────────────────────────────────────────────────────────
export async function listProjects() {
  if (memoryMode) return clone(memory.projects).sort((a, b) => a.order - b.order);
  const docs = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
  return docs.map(plain);
}

export async function getProject(id) {
  if (memoryMode) return clone(memory.projects.find((p) => p.id === id)) ?? null;
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Project.findById(id).lean());
}

export async function createProject(data) {
  if (memoryMode) {
    const item = { ...clone(data), id: newId(), createdAt: new Date().toISOString() };
    memory.projects.push(item);
    return clone(item);
  }
  return plain(await Project.create(data));
}

export async function updateProject(id, data) {
  if (memoryMode) {
    const index = memory.projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    memory.projects[index] = { ...memory.projects[index], ...clone(data) };
    return clone(memory.projects[index]);
  }
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Project.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean());
}

export async function deleteProject(id) {
  if (memoryMode) {
    const index = memory.projects.findIndex((p) => p.id === id);
    if (index === -1) return null;
    return clone(memory.projects.splice(index, 1)[0]);
  }
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Project.findByIdAndDelete(id).lean());
}

// ── Skills ──────────────────────────────────────────────────────────────
export async function listSkills() {
  if (memoryMode) return clone(memory.skills).sort((a, b) => a.order - b.order);
  const docs = await Skill.find().sort({ order: 1, createdAt: 1 }).lean();
  return docs.map(plain);
}

export async function createSkill(data) {
  if (memoryMode) {
    const item = { ...clone(data), id: newId() };
    memory.skills.push(item);
    return clone(item);
  }
  return plain(await Skill.create(data));
}

export async function updateSkill(id, data) {
  if (memoryMode) {
    const index = memory.skills.findIndex((s) => s.id === id);
    if (index === -1) return null;
    memory.skills[index] = { ...memory.skills[index], ...clone(data) };
    return clone(memory.skills[index]);
  }
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Skill.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean());
}

export async function deleteSkill(id) {
  if (memoryMode) {
    const index = memory.skills.findIndex((s) => s.id === id);
    if (index === -1) return null;
    return clone(memory.skills.splice(index, 1)[0]);
  }
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Skill.findByIdAndDelete(id).lean());
}

// ── Profile ─────────────────────────────────────────────────────────────
export async function getProfile() {
  if (memoryMode) return clone(memory.profile);
  let doc = await Profile.findOne({ key: 'main' }).lean();
  if (!doc) doc = await Profile.create(seedProfile);
  return plain(doc);
}

export async function updateProfile(data) {
  if (memoryMode) {
    memory.profile = { ...memory.profile, ...clone(data), key: 'main' };
    return clone(memory.profile);
  }
  return plain(
    await Profile.findOneAndUpdate({ key: 'main' }, { ...data, key: 'main' }, {
      new: true,
      upsert: true,
      runValidators: true,
    }).lean(),
  );
}

// ── Contact messages ────────────────────────────────────────────────────
export async function createMessage(data) {
  if (memoryMode) {
    const item = { ...clone(data), id: newId(), read: false, createdAt: new Date().toISOString() };
    memory.messages.unshift(item);
    return clone(item);
  }
  return plain(await Message.create(data));
}

export async function listMessages() {
  if (memoryMode) return clone(memory.messages);
  const docs = await Message.find().sort({ createdAt: -1 }).lean();
  return docs.map(plain);
}

export async function deleteMessage(id) {
  if (memoryMode) {
    const index = memory.messages.findIndex((m) => m.id === id);
    if (index === -1) return null;
    return clone(memory.messages.splice(index, 1)[0]);
  }
  if (!mongoose.isValidObjectId(id)) return null;
  return plain(await Message.findByIdAndDelete(id).lean());
}

import { Router } from 'express';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import cloudinary, { cloudinaryReady } from '../config/cloudinary.js';
import { generateToken, requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/http.js';
import { isMemoryMode } from '../utils/store.js';
import * as store from '../utils/store.js';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed.'));
  },
});

const adminCredentials = () => ({
  email: (process.env.ADMIN_EMAIL || 'admin@soman.dev').toLowerCase(),
  password: process.env.ADMIN_PASSWORD || 'change-this-password',
});

const cleanProject = (body) => ({
  title: String(body.title || '').trim(),
  description: String(body.description || '').trim(),
  details: String(body.details || ''),
  category: ['web', 'mobile', 'ai', 'other'].includes(body.category) ? body.category : 'web',
  image: String(body.image || ''),
  imagePublicId: String(body.imagePublicId || ''),
  gallery: Array.isArray(body.gallery) ? body.gallery : [],
  tech: Array.isArray(body.tech) ? body.tech : [],
  features: Array.isArray(body.features) ? body.features : [],
  liveUrl: String(body.liveUrl || ''),
  repoUrl: String(body.repoUrl || ''),
  featured: Boolean(body.featured),
  order: Number(body.order) || 0,
});

const cleanSkill = (body) => ({
  name: String(body.name || '').trim(),
  category: ['frontend', 'backend', 'mobile', 'ai', 'tools'].includes(body.category) ? body.category : 'frontend',
  level: Math.min(100, Math.max(1, Number(body.level) || 50)),
  order: Number(body.order) || 0,
});

// ── Health ──────────────────────────────────────────────────────────────
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    mode: isMemoryMode() ? 'demo (in-memory)' : 'mongodb',
    cloudinary: cloudinaryReady ? 'configured' : 'not configured',
    time: new Date().toISOString(),
  });
});

// ── Auth ────────────────────────────────────────────────────────────────
router.post('/auth/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  const creds = adminCredentials();

  const emailOk = String(email || '').toLowerCase() === creds.email;
  const passwordOk =
    String(password || '') === creds.password ||
    (creds.password.startsWith('$2') && bcrypt.compareSync(String(password || ''), creds.password));

  if (!emailOk || !passwordOk) {
    return res.status(401).json({ message: 'Incorrect email or password.' });
  }
  res.json({ token: generateToken(), admin: { email: creds.email, name: 'Muhammad Soman' } });
}));

router.get('/auth/me', requireAuth, (_req, res) => {
  res.json({ admin: { email: adminCredentials().email, name: 'Muhammad Soman' } });
});

// ── Profile ─────────────────────────────────────────────────────────────
router.get('/profile', asyncHandler(async (_req, res) => {
  res.json(await store.getProfile());
}));

router.put('/profile', requireAuth, asyncHandler(async (req, res) => {
  const allowed = [
    'name', 'headline', 'subtitle', 'bio', 'email', 'phone', 'location', 'availability',
    'avatar', 'resumeUrl', 'github', 'linkedin', 'twitter', 'stats',
  ];
  const data = Object.fromEntries(allowed.filter((key) => key in req.body).map((key) => [key, req.body[key]]));
  res.json(await store.updateProfile(data));
}));

// ── Projects ────────────────────────────────────────────────────────────
router.get('/projects', asyncHandler(async (_req, res) => {
  res.json(await store.listProjects());
}));

router.get('/projects/:id', asyncHandler(async (req, res) => {
  const project = await store.getProject(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json(project);
}));

router.post('/projects', requireAuth, asyncHandler(async (req, res) => {
  const data = cleanProject(req.body || {});
  if (!data.title || !data.description) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }
  res.status(201).json(await store.createProject(data));
}));

router.put('/projects/:id', requireAuth, asyncHandler(async (req, res) => {
  const project = await store.updateProject(req.params.id, cleanProject(req.body || {}));
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json(project);
}));

router.delete('/projects/:id', requireAuth, asyncHandler(async (req, res) => {
  const project = await store.deleteProject(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json({ message: 'Project deleted.', project });
}));

// ── Skills ──────────────────────────────────────────────────────────────
router.get('/skills', asyncHandler(async (_req, res) => {
  res.json(await store.listSkills());
}));

router.post('/skills', requireAuth, asyncHandler(async (req, res) => {
  const data = cleanSkill(req.body || {});
  if (!data.name) return res.status(400).json({ message: 'Skill name is required.' });
  res.status(201).json(await store.createSkill(data));
}));

router.put('/skills/:id', requireAuth, asyncHandler(async (req, res) => {
  const skill = await store.updateSkill(req.params.id, cleanSkill(req.body || {}));
  if (!skill) return res.status(404).json({ message: 'Skill not found.' });
  res.json(skill);
}));

router.delete('/skills/:id', requireAuth, asyncHandler(async (req, res) => {
  const skill = await store.deleteSkill(req.params.id);
  if (!skill) return res.status(404).json({ message: 'Skill not found.' });
  res.json({ message: 'Skill deleted.', skill });
}));

// ── Contact messages ────────────────────────────────────────────────────
router.post('/messages', asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email and message are required.' });
  }
  if (!/^\S+@\S+\.\S+$/.test(String(email))) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  const saved = await store.createMessage({
    name: String(name).trim(),
    email: String(email).trim(),
    subject: String(subject || 'Portfolio enquiry').trim(),
    message: String(message).trim(),
  });
  res.status(201).json({ message: 'Thanks! Your message has been sent.', id: saved.id });
}));

router.get('/messages', requireAuth, asyncHandler(async (_req, res) => {
  res.json(await store.listMessages());
}));

router.delete('/messages/:id', requireAuth, asyncHandler(async (req, res) => {
  const removed = await store.deleteMessage(req.params.id);
  if (!removed) return res.status(404).json({ message: 'Message not found.' });
  res.json({ message: 'Message deleted.' });
}));

// ── Cloudinary upload ───────────────────────────────────────────────────
router.post('/upload', requireAuth, upload.single('image'), asyncHandler(async (req, res) => {
  if (!cloudinaryReady) {
    return res.status(503).json({
      message: 'Cloudinary is not configured. Add your Cloudinary keys to .env, or paste an image URL instead.',
    });
  }
  if (!req.file) return res.status(400).json({ message: 'No image file was provided.' });

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'soman-portfolio', resource_type: 'image' },
      (error, uploadResult) => (error ? reject(error) : resolve(uploadResult)),
    );
    stream.end(req.file.buffer);
  });

  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
}));

export default router;

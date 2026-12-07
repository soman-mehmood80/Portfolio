import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CloudUpload,
  Database,
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Plus,
  Save,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api, { messageOf } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const emptyProject = {
  title: '', description: '', details: '', category: 'web', image: '', imagePublicId: '',
  tech: '', features: '', liveUrl: '', repoUrl: '', featured: false, order: 0,
};
const emptySkill = { name: '', category: 'frontend', level: 70, order: 0 };

const navItems = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', Icon: BriefcaseBusiness },
  { id: 'skills', label: 'Skills', Icon: Sparkles },
  { id: 'profile', label: 'Profile', Icon: UserRound },
  { id: 'messages', label: 'Messages', Icon: Mail },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState({ projects: [], skills: [], profile: null, messages: [] });
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [profileForm, setProfileForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const load = useCallback(async () => {
    const [projects, skills, profile, messages] = await Promise.all([
      api.get('/projects'), api.get('/skills'), api.get('/profile'), api.get('/messages'),
    ]);
    setData({ projects: projects.data, skills: skills.data, profile: profile.data, messages: messages.data });
    setProfileForm(profile.data);
  }, []);

  useEffect(() => {
    load()
      .catch((err) => setError(messageOf(err)))
      .finally(() => setLoading(false));
    api.get('/health').then((res) => setHealth(res.data)).catch(() => {});
  }, [load]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3500);
  };

  const openForm = (type, item) => {
    setError('');
    setEditing({ type, item });
    if (type === 'project') {
      setForm(item
        ? { ...item, tech: (item.tech || []).join(', '), features: (item.features || []).join(', ') }
        : { ...emptyProject });
    } else {
      setForm(item ? { ...item } : { ...emptySkill });
    }
  };

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const isProject = editing.type === 'project';
      const payload = isProject
        ? {
            ...form,
            tech: String(form.tech || '').split(',').map((v) => v.trim()).filter(Boolean),
            features: String(form.features || '').split(',').map((v) => v.trim()).filter(Boolean),
            order: Number(form.order) || 0,
          }
        : { ...form, level: Number(form.level) || 50, order: Number(form.order) || 0 };

      const url = isProject ? '/projects' : '/skills';
      if (editing.item) await api.put(`${url}/${editing.item.id}`, payload);
      else await api.post(url, payload);

      notify(`${isProject ? 'Project' : 'Skill'} ${editing.item ? 'updated' : 'created'} successfully.`);
      setEditing(null);
      await load();
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (type, id) => {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    try {
      const url = type === 'project' ? '/projects' : type === 'skill' ? '/skills' : '/messages';
      await api.delete(`${url}/${id}`);
      notify('Deleted successfully.');
      await load();
    } catch (err) {
      setError(messageOf(err));
    }
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const body = new FormData();
      body.append('image', file);
      const { data } = await api.post('/upload', body);
      setForm((current) => ({ ...current, image: data.url, imagePublicId: data.publicId }));
      notify('Image uploaded to Cloudinary.');
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setUploading(false);
    }
  };

  const uploadAvatar = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const body = new FormData();
      body.append('image', file);
      const { data } = await api.post('/upload', body);
      setProfileForm((current) => ({ ...current, avatar: data.url }));
      notify('Avatar uploaded to Cloudinary. Save changes to apply.');
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setUploading(false);
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.put('/profile', profileForm);
      notify('Profile updated.');
      await load();
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  };

  const signOut = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="admin-page">
      <button className="admin-mobile-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>

      <AnimatePresence>
        {sidebarOpen && <motion.div className="admin-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} />}
      </AnimatePresence>

      <motion.aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <div className="admin-brand"><span className="brand-mark">{data.profile?.avatar ? <img src={data.profile.avatar} alt="Profile" /> : 'MS'}</span><div><b>Soman</b><small>Portfolio CMS</small></div><button className="sidebar-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button></div>
        <p className="admin-nav-label">Manage</p>
        <nav>
          {navItems.map(({ id, label, Icon }) => (
            <button key={id} className={tab === id ? 'active' : ''} onClick={() => { setTab(id); setSidebarOpen(false); }}>
              <Icon size={18} /> {label}
              {id === 'messages' && data.messages.length > 0 && <span className="nav-count">{data.messages.length}</span>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <Link to="/" target="_blank"><ExternalLink size={16} /> View portfolio</Link>
          <button onClick={signOut}><LogOut size={16} /> Sign out</button>
        </div>
      </motion.aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div><small>Admin dashboard</small><h1>{navItems.find((item) => item.id === tab)?.label}</h1></div>
          <div className="admin-topbar-right">
            <span className={`mode-pill ${health?.mode?.startsWith('mongodb') ? 'live' : ''}`}><Database size={14} /> {health?.mode || 'checking…'}</span>
            <span className="admin-avatar">{data.profile?.avatar ? <img src={data.profile.avatar} alt="Profile" /> : 'MS'}</span>
          </div>
        </header>

        {error && <div className="form-error admin-error">{error}</div>}

        {loading ? (
          <div className="admin-loading"><div className="loader-ring" /> Loading content…</div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="admin-content">
              {tab === 'overview' && (
                <>
                  <div className="stat-grid">
                    {[
                      { label: 'Projects', value: data.projects.length, Icon: BriefcaseBusiness },
                      { label: 'Skills', value: data.skills.length, Icon: Sparkles },
                      { label: 'Messages', value: data.messages.length, Icon: Mail },
                      { label: 'Storage', value: health?.mode?.startsWith('mongodb') ? 'MongoDB' : 'Demo mode', Icon: Database },
                    ].map(({ label, value, Icon }) => (
                      <StatCard key={label} label={label} value={value} Icon={Icon} />
                    ))}
                  </div>
                  <div className="admin-panel welcome-panel">
                    <span className="eyebrow"><span className="eyebrow-line" /> Quick start</span>
                    <h2>Everything in one place.</h2>
                    <p>Add projects with Cloudinary images, update your skills and bio, and read messages from the contact form — all saved through the MERN API.</p>
                    <div className="quick-actions">
                      <button className="btn primary" onClick={() => openForm('project')}><Plus size={16} /> New project</button>
                      <button className="btn ghost" onClick={() => setTab('messages')}>Read messages <ArrowUpRight size={16} /></button>
                    </div>
                  </div>
                </>
              )}

              {tab === 'projects' && (
                <div className="admin-panel">
                  <div className="panel-head"><div><h2>Projects</h2><p>{data.projects.length} projects in your portfolio</p></div><button className="btn primary" onClick={() => openForm('project')}><Plus size={16} /> Add project</button></div>
                  <div className="admin-list">
                    {data.projects.map((project) => (
                      <div className="admin-list-row" key={project.id}>
                        <div className="row-thumb">{project.image ? <img src={project.image} alt="" /> : <ImageIcon size={20} />}</div>
                        <div className="row-main"><b>{project.title}</b><span>{project.category} · {(project.tech || []).slice(0, 3).join(', ')}</span></div>
                        <div className="row-actions">
                          <button onClick={() => openForm('project', project)}><Save size={16} /> Edit</button>
                          <button className="danger" onClick={() => remove('project', project.id)}><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                    {data.projects.length === 0 && <p className="empty-state">No projects yet. Add your first one.</p>}
                  </div>
                </div>
              )}

              {tab === 'skills' && (
                <div className="admin-panel">
                  <div className="panel-head"><div><h2>Skills</h2><p>{data.skills.length} skills across your stack</p></div><button className="btn primary" onClick={() => openForm('skill')}><Plus size={16} /> Add skill</button></div>
                  <div className="admin-list">
                    {data.skills.map((skill) => (
                      <div className="admin-list-row" key={skill.id}>
                        <div className="row-icon"><Sparkles size={18} /></div>
                        <div className="row-main"><b>{skill.name}</b><span>{skill.category} · {skill.level}%</span></div>
                        <div className="row-actions">
                          <button onClick={() => openForm('skill', skill)}><Save size={16} /> Edit</button>
                          <button className="danger" onClick={() => remove('skill', skill.id)}><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                    {data.skills.length === 0 && <p className="empty-state">No skills yet.</p>}
                  </div>
                </div>
              )}

              {tab === 'profile' && profileForm && (
                <form className="admin-panel profile-form" onSubmit={saveProfile}>
                  <div className="panel-head"><div><h2>Profile &amp; contact</h2><p>This content appears across the public portfolio.</p></div><button className="btn primary" type="submit" disabled={busy}><Check size={16} /> Save changes</button></div>
                  <div className="admin-form-grid">
                    {[
                      ['name', 'Full name'], ['headline', 'Headline'], ['subtitle', 'Subtitle'], ['email', 'Email'],
                      ['phone', 'Phone'], ['location', 'Location'], ['availability', 'Availability'], ['avatar', 'Avatar URL'],
                      ['resumeUrl', 'Resume URL'], ['github', 'GitHub URL'], ['linkedin', 'LinkedIn URL'], ['twitter', 'Twitter URL'],
                    ].map(([key, label]) => (
                      <label key={key}>{label}<input value={profileForm[key] || ''} onChange={(e) => setProfileForm({ ...profileForm, [key]: e.target.value })} /></label>
                    ))}
                    <label className="full">Bio<textarea rows="4" value={profileForm.bio || ''} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} /></label>
                    <label>Projects stat<input type="number" value={profileForm.stats?.projects || 0} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, projects: Number(e.target.value) } })} /></label>
                    <label>Technologies stat<input type="number" value={profileForm.stats?.technologies || 0} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, technologies: Number(e.target.value) } })} /></label>
                  </div>

                  <div className="upload-zone">
                    <CloudUpload size={22} />
                    <div><b>{uploading ? 'Uploading…' : 'Add profile avatar'}</b><span>Upload a photo to Cloudinary, then save your changes. Max 8MB.</span></div>
                    <input type="file" accept="image/*" onChange={uploadAvatar} />
                  </div>
                  {profileForm.avatar && <div className="image-preview"><img src={profileForm.avatar} alt="Avatar preview" /><span>{profileForm.avatar}</span></div>}
                </form>
              )}

              {tab === 'messages' && (
                <div className="admin-panel">
                  <div className="panel-head"><div><h2>Messages</h2><p>Messages sent from your contact form</p></div></div>
                  <div className="message-list">
                    {data.messages.map((message) => (
                      <div className="message-card" key={message.id}>
                        <div className="message-head"><div><b>{message.name}</b><a href={`mailto:${message.email}`}>{message.email}</a></div><div><span>{new Date(message.createdAt).toLocaleString()}</span><button className="danger" onClick={() => remove('message', message.id)}><Trash2 size={16} /></button></div></div>
                        <h4>{message.subject}</h4>
                        <p>{message.message}</p>
                      </div>
                    ))}
                    {data.messages.length === 0 && <p className="empty-state">No messages yet.</p>}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <AnimatePresence>
        {editing && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditing(null)}>
            <motion.form className="admin-modal" onSubmit={save} initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 25, scale: 0.96 }} onClick={(e) => e.stopPropagation()}>
              <div className="modal-head"><h2>{editing.item ? 'Edit' : 'Add'} {editing.type}</h2><button type="button" className="modal-close" onClick={() => setEditing(null)}><X size={19} /></button></div>

              {editing.type === 'project' ? (
                <>
                  <div className="admin-form-grid">
                    <label>Title<input required value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
                    <label>Category<select value={form.category || 'web'} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="web">Web</option><option value="mobile">Mobile</option><option value="ai">Generative AI</option><option value="other">Other</option></select></label>
                    <label className="full">Short description<textarea rows="2" required value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
                    <label className="full">Details<textarea rows="3" value={form.details || ''} onChange={(e) => setForm({ ...form, details: e.target.value })} /></label>
                    <label>Tech (comma separated)<input value={form.tech || ''} onChange={(e) => setForm({ ...form, tech: e.target.value })} placeholder="React, Node.js, MongoDB" /></label>
                    <label>Features (comma separated)<input value={form.features || ''} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="JWT auth, Dark mode" /></label>
                    <label>Live URL<input value={form.liveUrl || ''} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} /></label>
                    <label>Repository URL<input value={form.repoUrl || ''} onChange={(e) => setForm({ ...form, repoUrl: e.target.value })} /></label>
                    <label className="full">Image URL<input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Paste any image URL or upload below" /></label>
                    <label>Order<input type="number" value={form.order || 0} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} /></label>
                    <label className="checkbox"><input type="checkbox" checked={Boolean(form.featured)} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured project</label>
                  </div>

                  <div className="upload-zone">
                    <CloudUpload size={22} />
                    <div><b>{uploading ? 'Uploading…' : 'Upload to Cloudinary'}</b><span>Or paste an image URL above. Max 8MB.</span></div>
                    <input type="file" accept="image/*" onChange={uploadImage} />
                  </div>
                  {form.image && <div className="image-preview"><img src={form.image} alt="Preview" /><span>{form.imagePublicId || 'External image'}</span></div>}
                </>
              ) : (
                <div className="admin-form-grid">
                  <label>Skill name<input required value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                  <label>Category<select value={form.category || 'frontend'} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="mobile">Mobile</option><option value="ai">AI &amp; Generative</option><option value="tools">Tools</option></select></label>
                  <label>Proficiency ({form.level || 0}%)<input type="range" min="1" max="100" value={form.level || 50} onChange={(e) => setForm({ ...form, level: Number(e.target.value) })} /></label>
                  <label>Order<input type="number" value={form.order || 0} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} /></label>
                </div>
              )}

              <div className="modal-actions">
                <button type="button" className="btn ghost" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="btn primary" disabled={busy}><Save size={16} /> {busy ? 'Saving…' : 'Save'}</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && <motion.div className="toast" initial={{ opacity: 0, y: 25, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }}><Check size={16} /> {toast}</motion.div>}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ label, value, Icon }) {
  return (
    <motion.div className="stat-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <span className="stat-icon"><Icon size={20} /></span>
      <b>{value}</b>
      <span>{label}</span>
    </motion.div>
  );
}

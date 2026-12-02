import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api, { messageOf } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/profile').then((res) => setAvatar(res.data.avatar || '')).catch(() => {});
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="back-to-site"><ArrowLeft size={16} /> Back to site</Link>

      <div className="auth-layout">
        <motion.div className="auth-brand" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="brand-mark large">{avatar ? <img src={avatar} alt="Profile" /> : 'MS'}</span>
          <h1>Welcome <span className="gradient-text">back.</span></h1>
          <p>Sign in to manage projects, skills, messages and your profile.</p>
          <div className="auth-feature"><ShieldCheck size={18} /> JWT protected session</div>
          <div className="auth-feature"><LockKeyhole size={18} /> Content stored in MongoDB</div>
          <div className="auth-feature"><ArrowRight size={18} /> Cloudinary image uploads</div>
        </motion.div>

        <motion.form className="auth-card" onSubmit={submit} initial={{ opacity: 0, y: 35, rotateX: 10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <span className="eyebrow"><span className="eyebrow-line" /> Admin access</span>
          <h2>Log in to dashboard</h2>
          <p className="muted">Use the credentials from your <code>.env</code> file.</p>

          <label>Email address<div className="input-icon"><Mail size={17} /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@muhammadsoman.dev" /></div></label>
          <label>Password<div className="input-icon"><LockKeyhole size={17} /><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></div></label>

          {error && <div className="form-error">{error}</div>}

          <button className="btn primary full" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'} <ArrowRight size={17} />
          </button>
          <p className="auth-hint">Credentials are stored in <code>.env</code> — keep that file private.</p>
        </motion.form>
      </div>
    </div>
  );
}

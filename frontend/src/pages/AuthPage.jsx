import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, UsersRound } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';
export default function AuthPage({ register = false }) {
  const { user, authenticate } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace/>;
  const change = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError('');
    try { const { data } = await api.post(`/auth/${register?'register':'login'}`, form); authenticate(data); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Unable to connect. Please try again.'); }
    finally { setBusy(false); }
  };
  return <main className="auth"><section className="story"><div className="brand brand-light"><span className="brand-icon"><UsersRound/></span> hiretrack</div><div className="story-main"><span className="eyebrow">RECRUITMENT, IN FOCUS</span><h1>Find the right people. <em>Build what’s next.</em></h1><p>A clear, simple workspace to keep every candidate and every hiring conversation moving.</p><div className="points"><span><CheckCircle2/> One view of your pipeline</span><span><CheckCircle2/> Clear next steps for every candidate</span><span><CheckCircle2/> Better organized hiring work</span></div></div><small>Good teams start with thoughtful hiring.</small></section>
  <section className="auth-side"><div className="auth-box"><span className="eyebrow">{register?'GET STARTED':'WELCOME BACK'}</span><h2>{register?'Create your account':'Sign in to HireTrack'}</h2><p className="muted">{register?'Set up your recruitment workspace.':'Your candidate pipeline is waiting.'}</p><form className="form" onSubmit={submit}>{register&&<label>Full name<input name="name" value={form.name} onChange={change} minLength="2" required placeholder="Your name"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} minLength="8" required placeholder="At least 8 characters"/></label>{error&&<p className="form-error">{error}</p>}<button className="btn primary wide" disabled={busy}>{busy?'Please wait…':register?'Create account':'Sign in'} <ArrowRight size={17}/></button></form><p className="switch">{register?'Already have an account?':'New to HireTrack?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create an account'}</Link></p></div><small className="legal">Your recruitment workspace, organized.</small></section></main>;
}

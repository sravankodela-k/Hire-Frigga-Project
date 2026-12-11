import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const blank = { name: '', email: '', phone: '', role: '', experience: 0, source: 'LinkedIn', stage: 'Applied', notes: '' };

export default function CandidateModal({ candidate, onClose, onSave, saving }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  useEffect(() => { setForm(candidate ? { ...blank, ...candidate } : blank); }, [candidate]);
  const change = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault(); setError('');
    try { await onSave({ ...form, experience: Number(form.experience) }); }
    catch (err) { setError(err.response?.data?.message || 'Could not save candidate.'); }
  };
  return <div className="backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true">
    <div className="modal-head"><div><span className="eyebrow">CANDIDATE PROFILE</span><h2>{candidate?._id ? 'Edit candidate' : 'Add candidate'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18}/></button></div>
    <form onSubmit={submit} className="form">
      <div className="two">
        <label>Full name<input name="name" value={form.name} onChange={change} minLength="2" maxLength="100" required placeholder="Candidate name"/></label><label>Email<input type="email" name="email" value={form.email} onChange={change} required placeholder="name@email.com"/></label></div>
      <div className="two">
        <label>Phone<input name="phone" value={form.phone} onChange={change} placeholder="+91…"/></label><label>Applied role<input name="role" value={form.role} onChange={change} required placeholder="e.g. Frontend Developer"/></label></div>
      <div className="three">
        <label>Experience (years)<input type="number" name="experience" min="0" max="60" step=".5" value={form.experience} onChange={change}/></label><label>Source<select name="source" value={form.source} onChange={change}>{['LinkedIn','Naukri','Referral','Company Website','Other'].map(x=><option key={x}>{x}</option>)}</select></label><label>Stage<select name="stage" value={form.stage} onChange={change}>{['Applied','Screening','Interview','Offered','Hired','Rejected'].map(x=><option key={x}>{x}</option>)}</select></label></div>
      <label>Recruiter notes<textarea name="notes" rows="3" maxLength="1200" value={form.notes} onChange={change} placeholder="Interview feedback, availability, next steps…"/></label>
      {error && <p className="form-error">{error}</p>}
      <div className="actions"><button type="button" className="btn light" onClick={onClose}>Cancel</button><button className="btn primary" disabled={saving}>{saving?'Saving…':candidate?._id?'Save changes':'Add candidate'}</button></div>
    </form>
  </section></div>;
}

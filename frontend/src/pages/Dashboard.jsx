import { useCallback, useEffect, useState } from 'react';
import { Plus, Search, UsersRound, UserCheck, CalendarDays, BriefcaseBusiness, Layers3, LogOut, Trash2, Pencil, Filter, Mail, Phone } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';
import CandidateModal from '../components/CandidateModal.jsx';
const stages = ['Applied','Screening','Interview','Offered','Hired','Rejected'];
export default function Dashboard() {
  const { user, logout } = useAuth();
  const [candidates,setCandidates] = useState([]);
  const [stats,setStats] = useState({total:0,stages:{}});
  const [search,setSearch] = useState('');
  const [stage,setStage] = useState('All stages');
  const [modal,setModal] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [refresh,setRefresh] = useState(0);
  const load = useCallback(async()=>{
    setError('');
    try {
      const params = {};
      if(search.trim()) params.search = search.trim();
      if(stage!=='All stages') params.stage = stage;
      const [a,b] = await Promise.all([api.get('/candidates',{params}),api.get('/candidates/stats/summary')]);
      setCandidates(a.data.candidates); setStats(b.data.stats);
    } catch(err) { setError(err.response?.data?.message || 'Could not load candidate records.'); }
  },[search,stage,refresh]);
  useEffect(()=>{load();},[load]);
  const save = async payload => {
    setBusy(true);
    try { if(modal?._id) await api.patch(`/candidates/${modal._id}`,payload); else await api.post('/candidates',payload); setModal(null); setRefresh(v=>v+1); }
    finally { setBusy(false); }
  };
  const remove = async c => {
    if(!window.confirm(`Delete ${c.name} from the pipeline?`)) return;
    try { await api.delete(`/candidates/${c._id}`); setRefresh(v=>v+1); }
    catch(err) { setError(err.response?.data?.message || 'Could not delete candidate.'); }
  };
  const today = new Intl.DateTimeFormat(undefined,{weekday:'long',month:'long',day:'numeric'}).format(new Date());
  return <div className="shell"><aside className="sidebar"><div className="brand"><span className="brand-icon"><UsersRound/></span> hiretrack</div><div className="side-label">WORKSPACE</div><div className="side-link active"><Layers3 size={17}/> Candidate pipeline</div><div className="side-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div className="profile"><b>{user?.name}</b><span>{user?.role === 'superadmin' ? 'Super Admin' : 'Recruiter'} · {user?.email}</span></div><button className="icon-btn" onClick={logout} aria-label="Sign out"><LogOut size={17}/></button></div></aside>
  <main className="main"><header className="topbar"><div><span className="eyebrow">YOUR WORKSPACE</span><p>{today}</p></div><span className="workspace-pill"><i/> Recruitment workspace</span></header>
    <section className="welcome"><div><span className="eyebrow">OVERVIEW</span><h1>Good day, {user?.name?.split(' ')[0]} <em>✦</em></h1><p className="muted">A thoughtful view of your candidate pipeline.</p></div><button className="btn primary" onClick={()=>setModal({})}><Plus size={18}/> Add candidate</button></section>
    <section className="stats"><Stat icon={<UsersRound/>} label="Total candidates" value={stats.total} tone="blue"/><Stat icon={<CalendarDays/>} label="In screening" value={stats.stages?.Screening||0} tone="violet"/><Stat icon={<BriefcaseBusiness/>} label="In interview" value={stats.stages?.Interview||0} tone="amber"/><Stat icon={<UserCheck/>} label="Hired" value={stats.stages?.Hired||0} tone="green"/></section>
    <section className="pipeline"><div className="section-head"><div><h2>Candidate pipeline</h2><p className="muted">Manage candidates and keep hiring on track.</p></div><span className="count">{candidates.length} shown</span></div>
      <div className="toolbar"><div className="search"><Search size={17}/><input aria-label="Search candidates" placeholder="Search name, email or role…" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="filter"><Filter size={16}/><select aria-label="Filter by stage" value={stage} onChange={e=>setStage(e.target.value)}><option>All stages</option>{stages.map(s=><option key={s}>{s}</option>)}</select></div></div>
      {error&&<div className="error">{error}<button onClick={()=>setRefresh(v=>v+1)}>Retry</button></div>}
      {candidates.length?<div className="candidate-list">{candidates.map(c=><article className="candidate" key={c._id}><div className="candidate-avatar">{c.name?.[0]?.toUpperCase()}</div><div className="candidate-info"><h3>{c.name}</h3><p className="role">{c.role} <span>·</span> {c.experience} yrs experience</p><div className="contact"><span><Mail size={13}/>{c.email}</span>{c.phone&&<span><Phone size={13}/>{c.phone}</span>}</div></div><div className="candidate-source"><span className="eyebrow">SOURCE</span><b>{c.source}</b></div><div className="candidate-stage"><span className="eyebrow">STAGE</span><select className={`stage stage-${c.stage.toLowerCase()}`} value={c.stage} onChange={async e=>{try{await api.patch(`/candidates/${c._id}`,{stage:e.target.value});setRefresh(v=>v+1)}catch(err){setError(err.response?.data?.message||'Could not update stage')}}}>{stages.map(s=><option key={s}>{s}</option>)}</select></div><div className="row-actions"><button className="icon-btn" onClick={()=>setModal(c)} aria-label="Edit candidate"><Pencil size={16}/></button><button className="icon-btn delete" onClick={()=>remove(c)} aria-label="Delete candidate"><Trash2 size={16}/></button></div></article>)}</div>:<div className="empty"><div className="empty-icon"><UsersRound/></div><h3>{search||stage!=='All stages'?'No matching candidates':'Your pipeline starts here'}</h3><p>{search||stage!=='All stages'?'Try another search or stage filter.':'Add a candidate to start organizing your recruitment process.'}</p>{!search&&stage==='All stages'&&<button className="btn primary" onClick={()=>setModal({})}><Plus size={17}/> Add first candidate</button>}</div>}
    </section><footer className="footer">HireTrack <span>·</span> Thoughtful hiring, organized.</footer>
  </main>{modal&&<CandidateModal candidate={modal._id?modal:null} onClose={()=>setModal(null)} onSave={save} saving={busy}/>}</div>;
}
function Stat({icon,label,value,tone}){return <article className="stat"><div className={`stat-icon ${tone}`}>{icon}</div><div><span>{label}</span><b>{value}</b></div></article>}

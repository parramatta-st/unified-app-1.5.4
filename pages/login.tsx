
import { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';

type Campus = { id:string; name:string; tutors?:string[] };

function getCampuses(): Campus[] {
  try { return JSON.parse(process.env.NEXT_PUBLIC_CAMPUSES_JSON || '[]'); }
  catch { return []; }
}

export default function LoginPage() {
  const router = useRouter();
  const campuses = useMemo(() => getCampuses(), []);
  const [campusId, setCampusId] = useState(campuses[0]?.id || 'parramatta');
  const [tutor, setTutor] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string|undefined>();

  const nextPath = (router.query.next as string) || '/feedback';
  const currentTutors = (campuses.find(c => c.id === campusId)?.tutors) || [];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(undefined);
    try {
      const res = await fetch('/api/login', {
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ campus: campusId, tutor, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Login failed');
      try {
        localStorage.setItem('st_tutor', tutor);
        localStorage.setItem('st_campus', campuses.find(c => c.id === campusId)?.name || campusId);
      } catch {}
      router.replace(nextPath);
    } catch (e:any) {
      setError(e?.message || 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Header />
      <main className="container" style={{maxWidth:'860px'}}>
        <div className="card" style={{marginTop:'1.2rem'}}>
          <h1 className="section-title">Success Tutoring</h1>
          <p className="text-muted mb-4">Sign in</p>

          <form onSubmit={submit} className="grid grid-col">
            <div>
              <label className="label">Campus</label>
              <select className="input" value={campusId} onChange={e=>setCampusId(e.target.value)}>
                {campuses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                {!campuses.length && <option value="parramatta">Parramatta</option>}
              </select>
            </div>

            <div>
              <label className="label">Tutor</label>
              <input list="tutors" className="input" value={tutor} onChange={e=>setTutor(e.target.value)} placeholder="Type or pick your name" />
              <datalist id="tutors">
                {currentTutors.map(t => <option key={t} value={t} />)}
              </datalist>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="flex gap-2">
                <input type={showPwd?'text':'password'} className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter site password" />
                <button type="button" className="btn" onClick={()=>setShowPwd(v=>!v)}>{showPwd?'Hide':'Show'}</button>
              </div>
            </div>

            {error && <div className="mt-2" style={{color:'#fca5a5'}}>{error}</div>}

            <div className="mt-3">
              <button type="submit" className="btn-primary" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>
            </div>

            <p className="text-sm text-muted mt-2">You’ll be redirected to <b>{nextPath}</b> after login.</p>
          </form>
        </div>
      </main>
    </div>
  );
}

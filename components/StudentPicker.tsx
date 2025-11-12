
import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchCSV } from '../lib/csv';
import type { PronounSet } from '../lib/tokens';

type Student = { Name?:string; Email?:string; Year?:string; Gender?:string; Pronouns?:string };

function inferPronouns(s?: Student): PronounSet {
  const raw = (s?.Pronouns || s?.Gender || '').toLowerCase().trim();
  if (raw.includes('she')) return 'she/her';
  if (raw.includes('he')) return 'he/him';
  if (raw.includes('they')) return 'they/them';
  return '';
}

export default function StudentPicker({
  value, onChange, onPronouns, required
}: { value:string; onChange:(v:string)=>void; onPronouns?:(p:PronounSet)=>void; required?:boolean }) {
  const [list, setList] = useState<Student[]>([]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const url = process.env.NEXT_PUBLIC_CONTACTS_CSV_URL as string | undefined;
      const rows = await fetchCSV<Student>(url);
      setList(rows);
    })();
  }, []);

  // click outside to close
  useEffect(() => {
    const h = (e:MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as any)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const filtered = useMemo(() => {
    const qq = (q || value || '').toLowerCase();
    const L = list.map(s => ({
      name: s.Name || '',
      email: s.Email || '',
      meta: s
    }));
    if (!qq) return L.slice(0, 20);
    return L.filter(s =>
      s.name.toLowerCase().includes(qq) || s.email.toLowerCase().includes(qq)
    ).slice(0, 20);
  }, [list, q, value]);

  const pick = (s: {name:string; email:string; meta:Student}) => {
    const v = s.name;
    onChange(v);
    onPronouns && onPronouns(inferPronouns(s.meta));
    setQ('');
    setOpen(false);
  };

  return (
    <div className="relative" ref={rootRef} style={{position:'relative'}}>
      <input
        className="input"
        placeholder="Search name or email..."
        value={q || value}
        onChange={e => setQ(e.target.value)}
        onFocus={() => setOpen(true)}
        required={required}
      />
      {open && (
        <div className="suggest-panel">
          {filtered.map(item => (
            <div key={item.email + '|' + item.name} className="suggest-item" onClick={() => pick(item)}>
              <div>{item.name}</div>
              <div className="suggest-hint">{item.email}</div>
            </div>
          ))}
          {!filtered.length && <div className="suggest-item suggest-hint">No matches</div>}
        </div>
      )}
    </div>
  );
}

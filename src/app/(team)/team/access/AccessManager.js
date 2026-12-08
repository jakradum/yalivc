'use client';

import { useMemo, useState } from 'react';
import s from '../travel/travel.module.css';

const FILTERS = [['all', 'Everyone'], ['lp', 'LP report access'], ['dr', 'Data room access'], ['none', 'Neither']];

export function AccessManager({ initial }) {
  const [people, setPeople] = useState(initial);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [add, setAdd] = useState({ email: '', name: '', lp: false, dr: false });

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return people.filter((p) => {
      if (t && !`${p.name} ${p.email}`.toLowerCase().includes(t)) return false;
      if (filter === 'lp') return p.lp;
      if (filter === 'dr') return p.dr;
      if (filter === 'none') return !p.lp && !p.dr;
      return true;
    });
  }, [people, q, filter]);

  async function save(email, name, lp, dr, key) {
    setBusy(key);
    setError('');
    try {
      const res = await fetch('/api/team-access/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, name, lp, dr }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setPeople((list) => {
        const rest = list.filter((p) => p.email !== data.person.email);
        return [...rest, data.person].sort((a, b) => (a.name || a.email).toLowerCase().localeCompare((b.name || b.email).toLowerCase()));
      });
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy('');
    }
  }

  async function submitAdd(e) {
    e.preventDefault();
    if (!add.lp && !add.dr) { setError('Tick LP report access, data room access or both'); return; }
    if (await save(add.email, add.name, add.lp, add.dr, 'add')) setAdd({ email: '', name: '', lp: false, dr: false });
  }

  const th = { textAlign: 'left', fontWeight: 500, color: '#6b6b6b', fontSize: 12, padding: '8px 10px', borderBottom: '1px solid #363636', whiteSpace: 'nowrap' };
  const td = { padding: '8px 10px', borderBottom: '1px solid #e4e0da', verticalAlign: 'middle', fontSize: 13 };

  return (
    <>
      <form className={s.card} onSubmit={submitAdd}>
        <h2 className={s.cardTitle}>Add a member</h2>
        <div className={s.row}>
          <div><label className={s.label}>Email</label><input className={s.input} type="email" required value={add.email} onChange={(e) => setAdd({ ...add, email: e.target.value })} placeholder="name@company.com" /></div>
          <div><label className={s.label}>Name (optional)</label><input className={s.input} value={add.name} onChange={(e) => setAdd({ ...add, name: e.target.value })} /></div>
        </div>
        <label className={s.label}>Access</label>
        <div className={s.toggles}>
          <button type="button" className={`${s.toggle} ${add.lp ? s.toggleOn : ''}`} onClick={() => setAdd({ ...add, lp: !add.lp })}>LP report access</button>
          <button type="button" className={`${s.toggle} ${add.dr ? s.toggleOn : ''}`} onClick={() => setAdd({ ...add, dr: !add.dr })}>Data room access</button>
        </div>
        <p className={s.hint}>If the email is already listed, this updates that person.</p>
        <div className={s.actions}><button className={s.btn} disabled={busy === 'add'}>{busy === 'add' ? 'Saving' : 'Add member'}</button></div>
        {error && <p className={s.error}>{error}</p>}
      </form>

      <section className={s.card}>
        <h2 className={s.cardTitle}>Members ({shown.length}{shown.length !== people.length ? ` of ${people.length}` : ''})</h2>
        <input className={s.input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email" aria-label="Search members" />
        <div className={s.toggles} style={{ margin: '12px 0' }}>
          {FILTERS.map(([k, label]) => <button key={k} type="button" className={`${s.toggle} ${filter === k ? s.toggleOn : ''}`} onClick={() => setFilter(k)}>{label}</button>)}
        </div>
        {shown.length === 0 ? <p className={s.empty}>No one matches.</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead><tr><th style={th}>Name</th><th style={th}>Email</th><th style={th}>LP report</th><th style={th}>Data room</th></tr></thead>
              <tbody>
                {shown.map((p) => (
                  <tr key={p.email}>
                    <td style={{ ...td, fontWeight: 600 }}>{p.name || '-'}{p.blocked ? ' (blocked)' : ''}</td>
                    <td style={td}>{p.email}</td>
                    <td style={td}><button type="button" className={`${s.toggle} ${p.lp ? s.toggleOn : ''}`} disabled={busy === p.email + 'lp'} onClick={() => save(p.email, p.name, !p.lp, p.dr, p.email + 'lp')}>{p.lp ? 'On' : 'Off'}</button></td>
                    <td style={td}><button type="button" className={`${s.toggle} ${p.dr ? s.toggleOn : ''}`} disabled={busy === p.email + 'dr'} onClick={() => save(p.email, p.name, p.lp, !p.dr, p.email + 'dr')}>{p.dr ? 'On' : 'Off'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

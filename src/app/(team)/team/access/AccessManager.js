'use client';

import { useMemo, useState } from 'react';
import s from '../travel/travel.module.css';
import m from './access.module.css';

const FILTERS = [['all', 'Everyone'], ['lp', 'LP report access'], ['dr', 'Data room access'], ['none', 'Neither']];

// "Added by Ajay, 9 Dec 2026, 11:41 am" (India time). The name comes from the email's first part.
const addedLine = (a) => {
  if (!a) return null;
  const who = String(a.by).split('@')[0];
  const when = new Date(a.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).replace(' at ', ', ');
  return `Added by ${who.charAt(0).toUpperCase()}${who.slice(1)}, ${when}`;
};

export function AccessManager({ initial }) {
  const [people, setPeople] = useState(initial);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [add, setAdd] = useState({ email: '', name: '', lp: false, dr: false });
  const [pending, setPending] = useState({}); // email -> { lp, dr }: staged, not saved yet
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);

  const byEmail = useMemo(() => new Map(people.map((p) => [p.email, p])), [people]);
  const changes = useMemo(() => Object.entries(pending).map(([email, v]) => ({ email, name: byEmail.get(email)?.name || '', before: byEmail.get(email), ...v })), [pending, byEmail]);

  function stage(p, field) {
    const cur = pending[p.email] || { lp: p.lp, dr: p.dr };
    const next = { ...cur, [field]: !cur[field] };
    setConfirming(false);
    setPending((m) => {
      const { [p.email]: _drop, ...rest } = m;
      return next.lp === p.lp && next.dr === p.dr ? rest : { ...rest, [p.email]: next };
    });
  }

  async function saveAll() {
    setSaving(true);
    setError('');
    const failed = [];
    for (const c of changes) {
      const ok = await save(c.email, c.name, c.lp, c.dr, 'bulk');
      if (!ok) failed.push(c.email);
    }
    setPending((m) => Object.fromEntries(Object.entries(m).filter(([e]) => failed.includes(e))));
    if (failed.length) setError(`Could not save: ${failed.join(', ')}`);
    setConfirming(false);
    setSaving(false);
  }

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
        <div className={m.formRow}>
          <div><label className={s.label}>Email</label><input className={s.input} type="email" required value={add.email} onChange={(e) => setAdd({ ...add, email: e.target.value })} placeholder="name@company.com" /></div>
          <div><label className={s.label}>Name (optional)</label><input className={s.input} value={add.name} onChange={(e) => setAdd({ ...add, name: e.target.value })} /></div>
        </div>
        <label className={s.label}>Access</label>
        <div className={`${s.toggles} ${m.btnRow}`}>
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
        <div className={`${s.toggles} ${m.btnRow}`} style={{ margin: '12px 0' }}>
          {FILTERS.map(([k, label]) => <button key={k} type="button" className={`${s.toggle} ${filter === k ? s.toggleOn : ''}`} onClick={() => setFilter(k)}>{label}</button>)}
        </div>
        {shown.length === 0 ? <p className={s.empty}>No one matches.</p> : (
          <div className={m.tableWrap}>
            <table className={m.table}>
              <thead><tr><th style={th}>Name</th><th style={th}>Email</th><th style={th}>LP report</th><th style={th}>Data room</th></tr></thead>
              <tbody>
                {shown.map((p) => (
                  <tr key={p.email} style={pending[p.email] ? { background: '#fffdee' } : undefined}>
                    <td className={m.person} style={{ ...td, fontWeight: 600 }}>{p.name || '-'}{p.blocked ? ' (blocked)' : ''}</td>
                    <td className={m.mail} style={td}>{p.email}</td>
                    {(() => {
                      const v = pending[p.email] || { lp: p.lp, dr: p.dr };
                      const dirty = !!pending[p.email];
                      return (
                        <>
                          <td className={m.lpCell} style={td}><button type="button" className={`${s.toggle} ${v.lp ? s.toggleOn : ''}`} onClick={() => stage(p, 'lp')}>{v.lp ? 'On' : 'Off'}{dirty && v.lp !== p.lp ? ' *' : ''}</button>{p.lpAdded && <span className={m.added}>{addedLine(p.lpAdded)}</span>}</td>
                          <td className={m.drCell} style={td}><button type="button" className={`${s.toggle} ${v.dr ? s.toggleOn : ''}`} onClick={() => stage(p, 'dr')}>{v.dr ? 'On' : 'Off'}{dirty && v.dr !== p.dr ? ' *' : ''}</button>{p.drAdded && <span className={m.added}>{addedLine(p.drAdded)}</span>}</td>
                        </>
                      );
                    })()}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      {changes.length > 0 && (
        <div className={m.saveBar} role="region" aria-label="Unsaved changes">
          {!confirming ? (
            <>
              <span>{changes.length} unsaved change{changes.length === 1 ? '' : 's'}. Nothing is saved until you press Save.</span>
              <span className={m.saveBtns}>
                <button type="button" className={s.btnGhost} onClick={() => setPending({})}>Discard</button>
                <button type="button" className={s.btn} onClick={() => setConfirming(true)}>Save changes</button>
              </span>
            </>
          ) : (
            <div style={{ width: '100%' }}>
              <b>Confirm these changes</b>
              <ul className={m.summary}>
                {changes.map((c) => (
                  <li key={c.email}>
                    <b>{c.name || c.email}</b>{c.name ? ` (${c.email})` : ''}:
                    {c.lp !== c.before?.lp ? ` LP report ${c.before?.lp ? 'On' : 'Off'} to ${c.lp ? 'On' : 'Off'}.` : ''}
                    {c.dr !== c.before?.dr ? ` Data room ${c.before?.dr ? 'On' : 'Off'} to ${c.dr ? 'On' : 'Off'}.` : ''}
                  </li>
                ))}
              </ul>
              <span className={m.saveBtns}>
                <button type="button" className={s.btnGhost} onClick={() => setConfirming(false)} disabled={saving}>Back</button>
                <button type="button" className={s.btn} onClick={saveAll} disabled={saving}>{saving ? 'Saving' : 'Confirm and save'}</button>
              </span>
            </div>
          )}
        </div>
      )}
    </>
  );
}

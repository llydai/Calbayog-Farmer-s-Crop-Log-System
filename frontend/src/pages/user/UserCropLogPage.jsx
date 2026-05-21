import { useState, useMemo } from 'react';
import { TableShell, PBar, Badge, Btn, ConfirmDialog, useToast } from '../../components/UIComponents';
import { classify, emojiFor, growPct, fmtShort } from '../../utils/helpers';

export default function UserCropLogPage({ user, crops, onDelete, onToggle }) {
  const myCrops = useMemo(() => crops.filter(c => c.barangay === user.barangay), [crops, user]);
  const [search,  setSearch]  = useState('');
  const [statusF, setStatusF] = useState('All');
  const [del,     setDel]     = useState(null);
  const toast = useToast();

  const filtered = useMemo(() => myCrops.filter(c => {
    if (search && !c.crop.toLowerCase().includes(search.toLowerCase()) && !c.farmer.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusF !== 'All' && classify(c) !== statusF) return false;
    return true;
  }), [myCrops, search, statusF]);

  const confirmDel = () => { onDelete(del.id); toast({ title:'Entry deleted', type:'success' }); setDel(null); };

  const thStyle = {
    padding: '10px 16px',
    textAlign: 'left',
    fontSize: 10,
    fontFamily: 'var(--font-m)',
    textTransform: 'uppercase',
    letterSpacing: '.12em',
    color: 'var(--sand-400)',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    borderBottom: '2px solid var(--border)',
  };

  const statusOptions = [
    { value: 'All',       label: 'All Status',  dot: null },
    { value: 'growing',   label: 'Growing',     dot: 'var(--teal-400)'  },
    { value: 'harvested', label: 'Harvested',   dot: 'var(--amber-400)' },
    { value: 'overdue',   label: 'Overdue',     dot: 'var(--terra-400)' },
  ];

  return (
    <div style={{ animation: 'slideUp .35s both' }}>

      {/* ── Page heading ── */}
      <div style={{ marginBottom: 20 }}>
        <div style={{
          fontSize: 20,
          fontFamily: 'var(--font-d)',
          fontWeight: 800,
          letterSpacing: '-.02em',
          color: 'var(--sand-900)',
          marginBottom: 2,
        }}>
          🌾 My Crop Log
        </div>
        <div style={{ fontSize: 12, fontFamily: 'var(--font-m)', color: 'var(--sand-400)', letterSpacing: '.02em' }}>
          Brgy. {user.barangay} · all your recorded entries
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '14px 18px',
        marginBottom: 16,
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        alignItems: 'center',
        boxShadow: '0 1px 6px rgba(0,0,0,.04)',
      }}>
        {/* Search input */}
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <span style={{
            position: 'absolute', left: 11, top: '50%',
            transform: 'translateY(-50%)',
            fontSize: 13, pointerEvents: 'none', opacity: .5,
          }}>🔍</span>
          <input
            placeholder="Search crop or farmer…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%',
              paddingLeft: 32, paddingRight: 14,
              paddingTop: 8, paddingBottom: 8,
              border: '1px solid var(--border)',
              background: 'var(--sand-50)',
              fontSize: 13,
              fontFamily: 'var(--font-b)',
              borderRadius: 8,
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color .15s, box-shadow .15s',
            }}
            onFocus={e => {
              e.target.style.borderColor = 'var(--teal-400)';
              e.target.style.boxShadow = '0 0 0 3px rgba(45,155,144,.12)';
            }}
            onBlur={e => {
              e.target.style.borderColor = 'var(--border)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Status filter pills */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {statusOptions.map(opt => {
            const active = statusF === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setStatusF(opt.value)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 13px',
                  borderRadius: 20,
                  border: active ? `1.5px solid ${opt.dot || 'var(--sand-600)'}` : '1.5px solid var(--border)',
                  background: active
                    ? (opt.dot ? `${opt.dot}18` : 'var(--sand-900)')
                    : 'var(--sand-50)',
                  color: active
                    ? (opt.dot || 'var(--sand-100)')
                    : 'var(--sand-500)',
                  fontSize: 11,
                  fontFamily: 'var(--font-m)',
                  fontWeight: active ? 700 : 500,
                  letterSpacing: '.04em',
                  cursor: 'pointer',
                  transition: 'all .15s',
                  outline: 'none',
                }}>
                {opt.dot && (
                  <span style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: opt.dot, flexShrink: 0,
                    boxShadow: active ? `0 0 0 2px ${opt.dot}33` : 'none',
                  }}/>
                )}
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Record count */}
        <div style={{
          marginLeft: 'auto',
          fontSize: 11,
          fontFamily: 'var(--font-m)',
          color: 'var(--sand-400)',
          whiteSpace: 'nowrap',
          background: 'var(--sand-50)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: '4px 12px',
        }}>
          {filtered.length} record{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* ── Table shell ── */}
      <TableShell title={`My Crop Log — Brgy. ${user.barangay}`} subtitle="Your personal entries" accentColor="var(--teal-400)">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
            <thead>
              <tr style={{ background: 'var(--sand-900)' }}>
                {['ID', 'Crop', 'Farmer', 'Planted', 'Est. Harvest', 'Progress', 'Status', 'Actions'].map(h => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0
                ? <tr>
                    <td colSpan={8} style={{ padding: '56px 40px', textAlign: 'center' }}>
                      <div style={{ fontSize: 32, marginBottom: 10 }}>🌱</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--sand-500)', marginBottom: 4 }}>
                        No entries found
                      </div>
                      <div style={{ fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-300)' }}>
                        Try adjusting your search or filter
                      </div>
                    </td>
                  </tr>
                : filtered.map((c, i) => {
                    const st   = classify(c);
                    const pct  = c.status === 'harvested' ? 100 : growPct(c.planted, c.expectedHarvest);
                    const barC = st === 'overdue' ? 'var(--terra-400)' : st === 'harvested' ? 'var(--amber-400)' : 'var(--teal-400)';

                    return (
                      <tr key={c.id}
                        style={{
                          animation: `slideUp .25s ${i * .03}s both`,
                          borderBottom: '1px solid var(--border)',
                          transition: 'background .12s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--sand-50)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>

                        {/* ID */}
                        <td style={{ padding: '11px 16px', fontSize: 10, fontFamily: 'var(--font-m)', color: 'var(--sand-300)', letterSpacing: '.04em' }}>
                          {c.id}
                        </td>

                        {/* Crop */}
                        <td style={{ padding: '11px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <span style={{ fontSize: 18, lineHeight: 1 }}>{emojiFor(c.crop)}</span>
                            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '-.01em' }}>{c.crop}</span>
                          </div>
                        </td>

                        {/* Farmer */}
                        <td style={{ padding: '11px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                              background: 'linear-gradient(135deg, var(--teal-500), var(--teal-700))',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: '#fff', fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 11,
                            }}>
                              {(c.farmer || '?')[0].toUpperCase()}
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 500 }}>{c.farmer}</span>
                          </div>
                        </td>

                        {/* Planted */}
                        <td style={{ padding: '11px 16px', fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)' }}>
                          {fmtShort(c.planted)}
                        </td>

                        {/* Est. Harvest */}
                        <td style={{ padding: '11px 16px', fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)' }}>
                          {fmtShort(c.expectedHarvest)}
                        </td>

                        {/* Progress */}
                        <td style={{ padding: '11px 16px', minWidth: 110 }}>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                              <PBar pct={pct} color={barC} h={5}/>
                            </div>
                            <span style={{
                              fontSize: 10,
                              fontFamily: 'var(--font-m)',
                              fontWeight: 700,
                              color: barC,
                              minWidth: 28,
                              textAlign: 'right',
                            }}>
                              {pct}%
                            </span>
                          </div>
                        </td>

                        {/* Status */}
                        <td style={{ padding: '11px 16px' }}>
                          <Badge status={st}/>
                        </td>

                        {/* Actions */}
                        <td style={{ padding: '11px 16px' }}>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <Btn small variant="ghost" icon={c.status === 'harvested' ? '🌱' : '🌾'}
                              onClick={() => { onToggle(c.id); toast({ title: 'Status updated', type: 'info' }); }}/>
                            <Btn small variant="danger" icon="🗑️" onClick={() => setDel(c)}/>
                          </div>
                        </td>
                      </tr>
                    );
                  })
              }
            </tbody>
          </table>
        </div>
      </TableShell>

      {del && (
        <ConfirmDialog
          title="Delete Entry"
          desc={`Delete "${del.crop}" (${del.id})? This cannot be undone.`}
          onConfirm={confirmDel}
          onCancel={() => setDel(null)}
        />
      )}
    </div>
  );
}
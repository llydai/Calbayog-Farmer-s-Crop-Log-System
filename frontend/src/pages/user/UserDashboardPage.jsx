import { useMemo, useState } from 'react';
import { StatCard, PBar, Btn, Badge } from '../../components/UIComponents';
import { classify, emojiFor, growPct, fmtShort } from '../../utils/helpers';
import { ROLE_LABELS } from '../../data/constants';

export default function UserDashboardPage({ user, crops, onNav }) {
  const [farmerSearch, setFarmerSearch] = useState('');

  // All crops in this barangay
  const myCrops = useMemo(
    () => crops.filter(c => c.barangay === user.barangay),
    [crops, user]
  );

  const stats = {
    total:     myCrops.length,
    growing:   myCrops.filter(c => classify(c) === 'growing').length,
    harvested: myCrops.filter(c => c.status === 'harvested').length,
    overdue:   myCrops.filter(c => classify(c) === 'overdue').length,
  };

  const recent = myCrops.slice(0, 6);

  const farmerList = useMemo(() => {
    const map = {};
    myCrops.forEach(c => {
      const name = (c.farmer || '').trim();
      if (!name || name === '—') return;
      if (!map[name]) map[name] = { name, crops: [], cropTypes: new Set() };
      map[name].crops.push(c);
      if (c.crop) map[name].cropTypes.add(c.crop);
    });
    return Object.values(map)
      .sort((a, b) => b.crops.length - a.crops.length)
      .map(f => ({
        name:      f.name,
        total:     f.crops.length,
        active:    f.crops.filter(c => classify(c) === 'growing').length,
        harvested: f.crops.filter(c => c.status === 'harvested').length,
        overdue:   f.crops.filter(c => classify(c) === 'overdue').length,
        cropTypes: [...f.cropTypes],
        lastEntry: f.crops.sort((a, b) => new Date(b.planted) - new Date(a.planted))[0]?.planted || null,
      }));
  }, [myCrops]);

  const filteredFarmers = farmerList.filter(f =>
    f.name.toLowerCase().includes(farmerSearch.toLowerCase())
  );

  const thStyle = {
    padding: '10px 14px',
    textAlign: 'left',
    fontSize: 10,
    fontFamily: 'var(--font-m)',
    textTransform: 'uppercase',
    letterSpacing: '.12em',
    color: 'var(--sand-400)',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    borderBottom: '1px solid var(--border)',
  };

  const statCardStyle = (color, delay) => ({
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: '20px 22px',
    position: 'relative',
    overflow: 'hidden',
    animation: `slideUp .4s ${delay}s both`,
    transition: 'box-shadow .2s, transform .2s',
  });

  const statAccentDot = (color) => ({
    position: 'absolute',
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: color,
    boxShadow: `0 0 0 4px ${color}22`,
  });

  const navCardStyle = (accentColor) => ({
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: '16px 18px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    transition: 'all .18s ease',
    position: 'relative',
    overflow: 'hidden',
  });

  return (
    <div style={{ animation: 'slideUp .35s both' }}>

      {/* ── Hero ── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--sand-900) 0%, #1a2e1a 100%)',
        padding: '32px 32px 28px',
        margin: '-24px -32px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative background blobs */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 260, height: 260, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(45,155,144,.18) 0%, transparent 70%)',
          }}/>
          <div style={{
            position: 'absolute', bottom: -60, left: 100,
            width: 200, height: 200, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(180,130,60,.1) 0%, transparent 70%)',
          }}/>
          {/* Subtle field-row lines */}
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{
              position: 'absolute',
              left: 0, right: 0,
              top: `${20 + i * 18}%`,
              height: 1,
              background: 'rgba(255,255,255,.03)',
            }}/>
          ))}
        </div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            {/* Breadcrumb pill */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(45,155,144,.15)',
              border: '1px solid rgba(45,155,144,.25)',
              borderRadius: 20,
              padding: '4px 12px 4px 8px',
              marginBottom: 14,
            }}>
              <span style={{ fontSize: 13 }}>📍</span>
              <span style={{
                fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--teal-300)',
                textTransform: 'uppercase', letterSpacing: '.1em',
              }}>
                Barangay {user.barangay} · {ROLE_LABELS[user.role]}
              </span>
            </div>

            <div style={{
              fontFamily: 'var(--font-d)',
              fontSize: 28,
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-.03em',
              lineHeight: 1.1,
              marginBottom: 8,
            }}>
              Welcome back,{' '}
              <span style={{
                color: 'var(--teal-300)',
                position: 'relative',
              }}>
                {user.name.split(' ')[0]}
              </span>{' '}
              <span style={{ fontSize: 26 }}>👋</span>
            </div>

            <div style={{
              fontSize: 13,
              color: 'var(--sand-400)',
              fontFamily: 'var(--font-m)',
              letterSpacing: '.01em',
            }}>
              Here's your farm activity overview for today
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Btn variant="teal" icon="➕" onClick={() => onNav('user-addentry')}>Add Entry</Btn>
          </div>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>

        {/* Total */}
        <div
          style={statCardStyle('var(--terra-400)', 0)}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
          <div style={statAccentDot('var(--terra-400)')}/>
          <div style={{ fontSize: 22, marginBottom: 6 }}>🌱</div>
          <div style={{ fontFamily: 'var(--font-d)', fontSize: 34, fontWeight: 800, color: 'var(--terra-500)', letterSpacing: '-.03em', lineHeight: 1 }}>
            {stats.total}
          </div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>
            Total Entries
          </div>
          <StatCard icon="🌱" num={stats.total} label="Total Entries" color="var(--terra-400)" i={0} style={{ display: 'none' }}/>
        </div>

        {/* Growing */}
        <div
          style={statCardStyle('var(--teal-400)', 0.06)}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
          <div style={statAccentDot('var(--teal-400)')}/>
          <div style={{ fontSize: 22, marginBottom: 6 }}>📈</div>
          <div style={{ fontFamily: 'var(--font-d)', fontSize: 34, fontWeight: 800, color: 'var(--teal-500)', letterSpacing: '-.03em', lineHeight: 1 }}>
            {stats.growing}
          </div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>
            Growing
          </div>
          <StatCard icon="📈" num={stats.growing} label="Growing" color="var(--teal-400)" i={1} style={{ display: 'none' }}/>
        </div>

        {/* Harvested */}
        <div
          style={statCardStyle('var(--amber-400)', 0.12)}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
          <div style={statAccentDot('var(--amber-400)')}/>
          <div style={{ fontSize: 22, marginBottom: 6 }}>✅</div>
          <div style={{ fontFamily: 'var(--font-d)', fontSize: 34, fontWeight: 800, color: 'var(--amber-500)', letterSpacing: '-.03em', lineHeight: 1 }}>
            {stats.harvested}
          </div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>
            Harvested
          </div>
          <StatCard icon="✅" num={stats.harvested} label="Harvested" color="var(--amber-400)" i={2} style={{ display: 'none' }}/>
        </div>

        {/* Overdue */}
        <div
          style={{
            ...statCardStyle('var(--terra-500)', 0.18),
            ...(stats.overdue > 0 ? {
              background: 'linear-gradient(135deg, var(--surface) 60%, rgba(180,60,40,.06))',
              border: '1px solid rgba(180,60,40,.2)',
            } : {}),
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
          <div style={statAccentDot('var(--terra-500)')}/>
          <div style={{ fontSize: 22, marginBottom: 6 }}>⚠️</div>
          <div style={{ fontFamily: 'var(--font-d)', fontSize: 34, fontWeight: 800, color: 'var(--terra-500)', letterSpacing: '-.03em', lineHeight: 1 }}>
            {stats.overdue}
          </div>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.08em' }}>
            Overdue
          </div>
          {stats.overdue > 0 && (
            <div style={{
              marginTop: 8,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 10,
              fontFamily: 'var(--font-m)',
              fontWeight: 700,
              color: 'var(--terra-500)',
              background: 'rgba(180,60,40,.1)',
              border: '1px solid rgba(180,60,40,.2)',
              borderRadius: 20,
              padding: '2px 8px',
              textTransform: 'uppercase',
              letterSpacing: '.08em',
            }}>
              <span style={{ fontSize: 8, lineHeight: 1 }}>●</span> Action needed
            </div>
          )}
          <StatCard icon="⚠️" num={stats.overdue} label="Overdue" color="var(--terra-500)" badge={stats.overdue > 0 ? 'Action needed' : null} i={3} style={{ display: 'none' }}/>
        </div>

      </div>

      {/* ── 2-col: Crop Table + Quick Nav ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: 20, marginBottom: 28 }}>

        {/* Crop log table */}
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(0,0,0,.04)',
        }}>
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--surface)',
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '-.01em' }}>
                🌾 Crops in Brgy. {user.barangay}
              </div>
              <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2, letterSpacing: '.03em' }}>
                {myCrops.length} {myCrops.length === 1 ? 'entry' : 'entries'} · showing latest 6
              </div>
            </div>
            <Btn small onClick={() => onNav('user-croplog')}>View All →</Btn>
          </div>

          {recent.length === 0
            ? <div style={{
                padding: '52px 40px',
                textAlign: 'center',
                color: 'var(--sand-400)',
                fontSize: 13,
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>🌱</div>
                <div style={{ fontWeight: 600, color: 'var(--sand-600)', marginBottom: 6 }}>No entries yet</div>
                <span
                  style={{ color: 'var(--teal-500)', cursor: 'pointer', fontFamily: 'var(--font-m)', fontSize: 12 }}
                  onClick={() => onNav('user-addentry')}>
                  Add your first crop →
                </span>
              </div>
            : <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: 'var(--sand-900)' }}>
                      {['Farmer', 'Crop', 'Planted', 'Harvest', 'Progress', 'Status'].map(h => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((c, i) => {
                      const st  = classify(c);
                      const pct = c.status === 'harvested' ? 100 : growPct(c.planted, c.expectedHarvest);
                      return (
                        <tr key={c.id}
                          style={{
                            borderBottom: '1px solid var(--border)',
                            animation: `slideUp .25s ${i * .04}s both`,
                            transition: 'background .12s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--sand-50)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <td style={{ padding: '10px 14px', fontSize: 12, color: 'var(--sand-600)', fontWeight: 600 }}>
                            {c.farmer || '—'}
                          </td>
                          <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: 600 }}>
                            <span style={{ marginRight: 4 }}>{emojiFor(c.crop)}</span>{c.crop}
                          </td>
                          <td style={{ padding: '10px 14px', fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)' }}>
                            {fmtShort(c.planted)}
                          </td>
                          <td style={{ padding: '10px 14px', fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)' }}>
                            {fmtShort(c.expectedHarvest)}
                          </td>
                          <td style={{ padding: '10px 14px', minWidth: 90 }}>
                            <PBar pct={pct}
                              color={st === 'overdue' ? 'var(--terra-400)' : st === 'harvested' ? 'var(--amber-400)' : 'var(--teal-400)'}
                              h={5}/>
                          </td>
                          <td style={{ padding: '10px 14px' }}><Badge status={st}/></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
          }
        </div>

        {/* Quick nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { icon: '➕', label: 'Add New Crop',    sub: 'Log a new entry',        key: 'user-addentry', c: 'var(--terra-400)', bg: 'rgba(180,80,40,.07)' },
            { icon: '🌾', label: 'Harvest Tracker', sub: 'Track your progress',    key: 'user-harvest',  c: 'var(--teal-400)',  bg: 'rgba(45,155,144,.07)' },
            { icon: '📍', label: 'My Barangay',     sub: `Brgy. ${user.barangay}`, key: 'user-barangay', c: 'var(--amber-400)', bg: 'rgba(180,130,60,.07)' },
            { icon: '📁', label: 'Field Guide',     sub: 'Planting tips & more',   key: 'user-guide',    c: 'var(--sand-400)',  bg: 'rgba(120,110,100,.05)' },
          ].map((a, idx) => (
            <div key={a.key} onClick={() => onNav(a.key)}
              style={{
                ...navCardStyle(a.c),
                animation: `slideUp .3s ${0.05 + idx * 0.06}s both`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateX(4px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,.08)';
                e.currentTarget.style.borderColor = a.c;
                e.currentTarget.style.background = a.bg;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--surface)';
              }}>
              {/* Left accent bar */}
              <div style={{
                position: 'absolute', left: 0, top: 8, bottom: 8,
                width: 3, borderRadius: '0 3px 3px 0',
                background: a.c,
              }}/>
              <span style={{ fontSize: 24, flexShrink: 0, marginLeft: 4 }}>{a.icon}</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: '-.01em' }}>{a.label}</div>
                <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2 }}>{a.sub}</div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: 14, color: 'var(--sand-300)', flexShrink: 0 }}>›</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Farmers in Barangay ── */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(0,0,0,.04)',
      }}>
        {/* Section header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '-.01em' }}>
              👨‍🌾 Farmers in Brgy. {user.barangay}
            </div>
            <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2, letterSpacing: '.02em' }}>
              {farmerList.length} farmer{farmerList.length !== 1 ? 's' : ''} · names recorded from crop log entries
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute', left: 10, top: '50%',
              transform: 'translateY(-50%)', fontSize: 12, pointerEvents: 'none', opacity: .6,
            }}>🔍</span>
            <input
              placeholder="Search farmer name..."
              value={farmerSearch}
              onChange={e => setFarmerSearch(e.target.value)}
              style={{
                paddingLeft: 30, paddingRight: 14, paddingTop: 8, paddingBottom: 8,
                fontSize: 12, border: '1px solid var(--border)', borderRadius: 8,
                background: 'var(--sand-50)', outline: 'none',
                fontFamily: 'var(--font-b)', width: 210,
                transition: 'border-color .15s, box-shadow .15s',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'var(--teal-400)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(45,155,144,.12)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        {/* Farmer table */}
        {filteredFarmers.length === 0
          ? <div style={{
              padding: '52px 40px',
              textAlign: 'center',
              color: 'var(--sand-400)',
              fontSize: 13,
            }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>👨‍🌾</div>
              {farmerList.length === 0
                ? <div>
                    <div style={{ fontWeight: 600, color: 'var(--sand-500)', marginBottom: 4 }}>No farmers recorded yet</div>
                    <div style={{ fontSize: 12, fontFamily: 'var(--font-m)' }}>Farmer names are automatically added when crop entries are logged.</div>
                  </div>
                : <div style={{ fontWeight: 600, color: 'var(--sand-500)' }}>No farmers match your search.</div>
              }
            </div>
          : <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--sand-900)' }}>
                    {['#', 'Farmer Name', 'Crops Grown', 'Total', 'Active', 'Harvested', 'Overdue', 'Last Entry'].map(h => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredFarmers.map((f, i) => (
                    <tr key={f.name}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        animation: `slideUp .2s ${i * .04}s both`,
                        transition: 'background .12s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--sand-50)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>

                      {/* # */}
                      <td style={{ padding: '11px 14px', fontSize: 11, color: 'var(--sand-300)', fontFamily: 'var(--font-m)', width: 36 }}>
                        {i + 1}
                      </td>

                      {/* Name + avatar */}
                      <td style={{ padding: '11px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                            background: 'linear-gradient(135deg, var(--teal-400), var(--teal-700))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 14,
                            boxShadow: '0 2px 6px rgba(45,155,144,.3)',
                          }}>
                            {f.name[0]?.toUpperCase() || '?'}
                          </div>
                          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-.01em' }}>{f.name}</span>
                        </div>
                      </td>

                      {/* Crop type tags */}
                      <td style={{ padding: '11px 14px' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                          {f.cropTypes.length === 0
                            ? <span style={{ fontSize: 11, color: 'var(--sand-300)' }}>—</span>
                            : f.cropTypes.map(ct => (
                              <span key={ct} style={{
                                fontSize: 10,
                                padding: '3px 9px',
                                borderRadius: 20,
                                background: 'rgba(45,155,144,.1)',
                                color: 'var(--teal-700)',
                                border: '1px solid rgba(45,155,144,.2)',
                                fontFamily: 'var(--font-m)',
                                fontWeight: 600,
                                letterSpacing: '.03em',
                              }}>
                                {emojiFor(ct)} {ct}
                              </span>
                            ))
                          }
                        </div>
                      </td>

                      {/* Total */}
                      <td style={{ padding: '11px 14px' }}>
                        <span style={{
                          fontFamily: 'var(--font-d)',
                          fontSize: 16,
                          fontWeight: 800,
                          color: 'var(--terra-500)',
                        }}>
                          {f.total}
                        </span>
                      </td>

                      {/* Active */}
                      <td style={{ padding: '11px 14px' }}>
                        <span style={{
                          fontFamily: 'var(--font-d)',
                          fontSize: 16,
                          fontWeight: 800,
                          color: 'var(--teal-600)',
                        }}>
                          {f.active}
                        </span>
                      </td>

                      {/* Harvested */}
                      <td style={{ padding: '11px 14px' }}>
                        <span style={{
                          fontFamily: 'var(--font-d)',
                          fontSize: 16,
                          fontWeight: 800,
                          color: 'var(--amber-600)',
                        }}>
                          {f.harvested}
                        </span>
                      </td>

                      {/* Overdue */}
                      <td style={{ padding: '11px 14px' }}>
                        {f.overdue > 0
                          ? <span style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: '#fff',
                              background: 'var(--terra-500)',
                              borderRadius: 20,
                              padding: '3px 10px',
                              letterSpacing: '.03em',
                            }}>{f.overdue}</span>
                          : <span style={{ fontSize: 13, color: 'var(--sand-300)' }}>—</span>
                        }
                      </td>

                      {/* Last Entry */}
                      <td style={{ padding: '11px 14px', fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-400)' }}>
                        {f.lastEntry ? fmtShort(f.lastEntry) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        }
      </div>

    </div>
  );
}
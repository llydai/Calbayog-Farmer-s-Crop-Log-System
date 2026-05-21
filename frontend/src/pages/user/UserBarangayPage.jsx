import { useMemo } from 'react';
import { StatCard, TableShell, PBar, Badge } from '../../components/UIComponents';
import { classify, emojiFor, growPct, fmtShort } from '../../utils/helpers';

export default function UserBarangayPage({ user, crops }) {
  const myCrops = useMemo(() => crops.filter(c => c.barangay === user.barangay), [crops, user]);
  const stats = {
    total:     myCrops.length,
    growing:   myCrops.filter(c => classify(c) === 'growing').length,
    harvested: myCrops.filter(c => c.status === 'harvested').length,
    overdue:   myCrops.filter(c => classify(c) === 'overdue').length,
  };

  return (
    <div style={{ animation: 'slideUp .35s both', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Barangay Hero ── */}
      <div style={{
        background: 'var(--sand-900)',
        borderRadius: 16,
        padding: '28px 30px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        gap: 22,
      }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 25% 60%, rgba(45,155,144,.22), transparent 58%)',
          pointerEvents: 'none',
        }}/>
        {/* Decorative texture dots */}
        <div style={{
          position: 'absolute',
          right: 28,
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 88,
          opacity: .06,
          pointerEvents: 'none',
          lineHeight: 1,
          userSelect: 'none',
        }}>📍</div>

        {/* Icon badge */}
        <div style={{
          width: 62,
          height: 62,
          background: 'rgba(45,155,144,.18)',
          border: '2px solid rgba(45,155,144,.38)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          flexShrink: 0,
          position: 'relative',
          zIndex: 1,
          boxShadow: '0 4px 16px rgba(45,155,144,.2)',
        }}>📍</div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            fontSize: 10,
            fontFamily: 'var(--font-m)',
            color: 'var(--teal-300)',
            textTransform: 'uppercase',
            letterSpacing: '.12em',
            marginBottom: 5,
            fontWeight: 700,
          }}>
            Your Assigned Barangay
          </div>
          <div style={{
            fontFamily: 'var(--font-d)',
            fontSize: 26,
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-.03em',
            lineHeight: 1.1,
            marginBottom: 5,
          }}>
            Brgy. {user.barangay}
          </div>
          <div style={{ fontSize: 12, color: 'var(--sand-400)', fontFamily: 'var(--font-b)' }}>
            Calbayog City, Samar
          </div>
        </div>

        {/* Inline mini-stats in hero */}
        <div style={{
          marginLeft: 'auto',
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          gap: 10,
        }}>
          {[
            { label: 'Total',     value: stats.total,     color: 'rgba(255,255,255,.5)' },
            { label: 'Growing',   value: stats.growing,   color: 'var(--teal-300)'      },
            { label: 'Harvested', value: stats.harvested, color: 'var(--amber-300)'     },
            { label: 'Overdue',   value: stats.overdue,   color: 'var(--terra-300)'     },
          ].map(s => (
            <div key={s.label} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              background: 'rgba(255,255,255,.06)',
              border: '1px solid rgba(255,255,255,.1)',
              borderRadius: 10,
              padding: '10px 16px',
              minWidth: 58,
            }}>
              <div style={{
                fontFamily: 'var(--font-d)',
                fontWeight: 800,
                fontSize: 22,
                color: s.color,
                lineHeight: 1,
                marginBottom: 4,
              }}>{s.value}</div>
              <div style={{
                fontSize: 9,
                fontFamily: 'var(--font-m)',
                color: 'var(--sand-500)',
                textTransform: 'uppercase',
                letterSpacing: '.07em',
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        <StatCard icon="🌱" num={stats.total}     label="Total Crops" color="var(--terra-400)" i={0}/>
        <StatCard icon="📈" num={stats.growing}   label="Growing"     color="var(--teal-400)"  i={1}/>
        <StatCard icon="✅" num={stats.harvested} label="Harvested"   color="var(--amber-400)" i={2}/>
        <StatCard icon="⚠️" num={stats.overdue}   label="Overdue"     color="var(--terra-500)" i={3}/>
      </div>

      {/* ── Crop Table ── */}
      <div style={{
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(0,0,0,.05)',
      }}>
        {/* Table header bar */}
        <div style={{
          padding: '16px 22px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 4,
              height: 20,
              background: 'var(--teal-400)',
              borderRadius: 3,
              flexShrink: 0,
            }}/>
            <div style={{
              fontFamily: 'var(--font-d)',
              fontWeight: 800,
              fontSize: 15,
              color: 'var(--text-1)',
              letterSpacing: '-.01em',
            }}>
              All Crops in Brgy. {user.barangay}
            </div>
          </div>
          <div style={{
            fontSize: 11,
            fontFamily: 'var(--font-m)',
            color: 'var(--sand-400)',
            background: 'var(--sand-100)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: '3px 11px',
            fontWeight: 600,
          }}>
            {myCrops.length} {myCrops.length === 1 ? 'entry' : 'entries'}
          </div>
        </div>

        {myCrops.length === 0 ? (
          <div style={{
            padding: '64px 40px',
            textAlign: 'center',
            color: 'var(--sand-400)',
            fontSize: 13,
            fontFamily: 'var(--font-b)',
          }}>
            <div style={{ fontSize: 36, marginBottom: 12, opacity: .3 }}>🌾</div>
            No crop entries for this barangay yet.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
              <thead>
                <tr style={{ background: 'var(--sand-900)' }}>
                  {['Crop', 'Farmer', 'Planted', 'Harvest', 'Progress', 'Status'].map(h => (
                    <th key={h} style={{
                      padding: '10px 16px',
                      textAlign: 'left',
                      fontSize: 9,
                      fontFamily: 'var(--font-m)',
                      textTransform: 'uppercase',
                      letterSpacing: '.1em',
                      color: 'var(--sand-400)',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myCrops.map((c, i) => {
                  const st  = classify(c);
                  const pct = c.status === 'harvested' ? 100 : growPct(c.planted, c.expectedHarvest);
                  const isOverdue = st === 'overdue';
                  const barColor  =
                    isOverdue           ? 'var(--terra-400)' :
                    st === 'harvested'  ? 'var(--amber-400)' :
                                          'var(--teal-400)';

                  return (
                    <tr
                      key={c.id}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        animation: `slideUp .25s ${i * .04}s both`,
                        background: isOverdue ? 'rgba(185,74,55,.02)' : 'transparent',
                        transition: 'background .15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = isOverdue ? 'rgba(185,74,55,.05)' : 'var(--surface)'}
                      onMouseLeave={e => e.currentTarget.style.background = isOverdue ? 'rgba(185,74,55,.02)' : 'transparent'}
                    >
                      {/* Crop */}
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                          <div style={{
                            width: 32,
                            height: 32,
                            background: 'var(--sand-100)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 16,
                            flexShrink: 0,
                            border: '1px solid var(--border)',
                          }}>
                            {emojiFor(c.crop)}
                          </div>
                          <span style={{
                            fontFamily: 'var(--font-b)',
                            fontWeight: 700,
                            fontSize: 13,
                            color: 'var(--text-1)',
                          }}>
                            {c.crop}
                          </span>
                        </div>
                      </td>

                      {/* Farmer */}
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{ fontSize: 13, color: 'var(--sand-700)', fontFamily: 'var(--font-b)' }}>{c.farmer}</div>
                      </td>

                      {/* Planted */}
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{
                          fontSize: 11,
                          fontFamily: 'var(--font-m)',
                          color: 'var(--sand-500)',
                          background: 'var(--sand-100)',
                          border: '1px solid var(--border)',
                          borderRadius: 6,
                          padding: '3px 8px',
                          display: 'inline-block',
                        }}>
                          {fmtShort(c.planted)}
                        </div>
                      </td>

                      {/* Harvest */}
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{
                          fontSize: 11,
                          fontFamily: 'var(--font-m)',
                          color: isOverdue ? 'var(--terra-600)' : 'var(--sand-500)',
                          background: isOverdue ? 'rgba(185,74,55,.08)' : 'var(--sand-100)',
                          border: `1px solid ${isOverdue ? 'rgba(185,74,55,.2)' : 'var(--border)'}`,
                          borderRadius: 6,
                          padding: '3px 8px',
                          display: 'inline-block',
                          fontWeight: isOverdue ? 700 : 400,
                        }}>
                          {fmtShort(c.expectedHarvest)}
                        </div>
                      </td>

                      {/* Progress */}
                      <td style={{ padding: '11px 16px', minWidth: 110 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{
                            flex: 1,
                            height: 5,
                            background: 'var(--sand-100)',
                            borderRadius: 99,
                            overflow: 'hidden',
                          }}>
                            <div style={{
                              height: '100%',
                              width: `${pct}%`,
                              borderRadius: 99,
                              background: isOverdue
                                ? 'linear-gradient(90deg, var(--terra-400), var(--terra-300))'
                                : st === 'harvested'
                                  ? 'linear-gradient(90deg, var(--amber-400), var(--amber-300))'
                                  : 'linear-gradient(90deg, var(--forest-400), var(--amber-300))',
                              transition: 'width .6s ease',
                            }}/>
                          </div>
                          <span style={{
                            fontSize: 10,
                            fontFamily: 'var(--font-m)',
                            fontWeight: 700,
                            color: barColor,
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
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
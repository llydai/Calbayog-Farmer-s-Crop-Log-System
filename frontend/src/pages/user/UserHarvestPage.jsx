import { useState, useMemo } from 'react';
import { StatCard, PBar, Badge, Btn, useToast } from '../../components/UIComponents';
import { classify, emojiFor, growPct, daysLeft } from '../../utils/helpers';

export default function UserHarvestPage({ user, crops, onToggle }) {
  const myCrops = useMemo(() => crops.filter(c => c.barangay === user.barangay), [crops, user]);
  const [tab, setTab] = useState('all');
  const toast = useToast();

  const filtered = useMemo(() => tab === 'all' ? myCrops : myCrops.filter(c => classify(c) === tab), [myCrops, tab]);
  const stats = {
    total:     myCrops.length,
    growing:   myCrops.filter(c => classify(c) === 'growing').length,
    harvested: myCrops.filter(c => c.status === 'harvested').length,
    overdue:   myCrops.filter(c => classify(c) === 'overdue').length,
  };
  const tabs = ['all','growing','harvested','overdue'];

  return (
    <div style={{ animation: 'slideUp .35s both', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {[
          { l: 'Total',     n: stats.total,     c: 'var(--terra-400)', icon: '🌱' },
          { l: 'Growing',   n: stats.growing,   c: 'var(--teal-400)',  icon: '📈' },
          { l: 'Harvested', n: stats.harvested, c: 'var(--amber-400)', icon: '✅' },
          { l: 'Overdue',   n: stats.overdue,   c: 'var(--terra-500)', icon: '⚠️' },
        ].map((s, i) => (
          <StatCard key={s.l} icon={s.icon} num={s.n} label={s.l} color={s.c} i={i}/>
        ))}
      </div>

      {/* Tab bar */}
      <div style={{
        display: 'flex',
        gap: 4,
        background: '#fff',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: 5,
        width: 'fit-content',
        boxShadow: '0 1px 4px rgba(0,0,0,.05)',
      }}>
        {tabs.map(t => {
          const active = tab === t;
          const label =
            t === 'all'       ? `All (${stats.total})` :
            t === 'growing'   ? `Growing (${stats.growing})` :
            t === 'harvested' ? `Done (${stats.harvested})` :
                                `Overdue (${stats.overdue})`;
          const accentBg =
            t === 'growing'   ? 'var(--teal-500)'  :
            t === 'harvested' ? 'var(--amber-500)' :
            t === 'overdue'   ? 'var(--terra-500)' :
                                'var(--sand-900)';
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '7px 18px',
                background: active ? accentBg : 'transparent',
                color: active ? '#fff' : 'var(--sand-500)',
                border: 'none',
                borderRadius: 8,
                fontSize: 12,
                fontFamily: 'var(--font-m)',
                fontWeight: active ? 700 : 500,
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all .15s',
                letterSpacing: '.01em',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '72px 40px',
          color: 'var(--sand-400)',
          fontSize: 14,
          background: '#fff',
          border: '1px solid var(--border)',
          borderRadius: 16,
          fontFamily: 'var(--font-b)',
        }}>
          <div style={{ fontSize: 38, marginBottom: 12, opacity: .35 }}>🌾</div>
          No {tab !== 'all' ? tab : ''} entries found
        </div>
      ) : (

        /* Crop cards grid */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 16 }}>
          {filtered.map((c, i) => {
            const st  = classify(c);
            const dl  = daysLeft(c.expectedHarvest);
            const pct = c.status === 'harvested' ? 100 : growPct(c.planted, c.expectedHarvest);

            const isOverdue   = st === 'overdue';
            const isHarvested = st === 'harvested';

            const accentColor =
              isOverdue   ? 'var(--terra-400)' :
              isHarvested ? 'var(--amber-400)' :
                            'var(--teal-400)';

            const dayLabel =
              c.status === 'harvested' ? '✅ Done' :
              dl === null              ? '—'       :
              dl < 0                  ? `${Math.abs(dl)}d overdue` :
                                        `${dl}d left`;

            const dayColor =
              isOverdue   ? 'var(--terra-500)' :
              isHarvested ? 'var(--amber-600)' :
                            'var(--teal-600)';

            return (
              <div
                key={c.id}
                style={{
                  background: isOverdue ? 'rgba(185,74,55,.03)' : '#fff',
                  border: `1px solid ${isOverdue ? 'rgba(185,74,55,.22)' : 'var(--border)'}`,
                  borderTop: `4px solid ${accentColor}`,
                  borderRadius: 14,
                  padding: '18px 18px 14px',
                  animation: `scaleIn .3s ${i * .05}s both`,
                  transition: 'transform .2s, box-shadow .2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 10px 28px rgba(26,21,16,.09)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      background: isOverdue ? 'rgba(185,74,55,.08)' : 'var(--sand-100)',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      flexShrink: 0,
                      border: `1px solid ${isOverdue ? 'rgba(185,74,55,.15)' : 'var(--border)'}`,
                    }}>
                      {emojiFor(c.crop)}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-d)',
                        fontWeight: 800,
                        fontSize: 15,
                        color: 'var(--text-1)',
                        letterSpacing: '-.01em',
                        marginBottom: 2,
                      }}>
                        {c.crop}
                      </div>
                      <div style={{
                        fontSize: 10,
                        color: 'var(--sand-400)',
                        fontFamily: 'var(--font-m)',
                        letterSpacing: '.04em',
                      }}>
                        {c.id}
                      </div>
                    </div>
                  </div>
                  <Badge status={st}/>
                </div>

                {/* Farmer row */}
                <div style={{
                  fontSize: 12,
                  color: 'var(--sand-500)',
                  fontFamily: 'var(--font-b)',
                  marginBottom: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}>
                  <span>👤</span>
                  <span>{c.farmer}</span>
                </div>

                {/* Progress bar */}
                <div style={{ marginBottom: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{
                      fontSize: 10,
                      fontFamily: 'var(--font-m)',
                      fontWeight: 700,
                      color: 'var(--sand-400)',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}>
                      Growth Progress
                    </span>
                    <span style={{
                      fontSize: 11,
                      fontFamily: 'var(--font-m)',
                      fontWeight: 700,
                      color: accentColor,
                    }}>
                      {pct}%
                    </span>
                  </div>
                  {/* Thin custom progress bar */}
                  <div style={{
                    width: '100%',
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
                        : isHarvested
                          ? 'linear-gradient(90deg, var(--amber-400), var(--amber-300))'
                          : 'linear-gradient(90deg, var(--forest-400), var(--amber-300))',
                      transition: 'width .6s ease',
                    }}/>
                  </div>
                </div>

                {/* Footer row */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 13,
                  paddingTop: 12,
                  borderTop: `1px solid ${isOverdue ? 'rgba(185,74,55,.12)' : 'var(--border)'}`,
                }}>
                  <span style={{
                    fontSize: 12,
                    fontFamily: 'var(--font-m)',
                    fontWeight: 700,
                    color: dayColor,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}>
                    {isOverdue && <span style={{ fontSize: 13 }}>⚠️</span>}
                    {dayLabel}
                  </span>
                  {c.status !== 'harvested' && (
                    <Btn small variant="teal" icon="✅" onClick={() => { onToggle(c.id); toast({ title: 'Marked as harvested!', type: 'success' }); }}>
                      Harvest
                    </Btn>
                  )}
                </div>

                {/* Notes */}
                {c.notes && (
                  <div style={{
                    marginTop: 10,
                    fontSize: 11,
                    color: 'var(--sand-400)',
                    fontStyle: 'italic',
                    borderTop: `1px solid ${isOverdue ? 'rgba(185,74,55,.10)' : 'var(--border)'}`,
                    paddingTop: 8,
                    lineHeight: 1.55,
                  }}>
                    {c.notes}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
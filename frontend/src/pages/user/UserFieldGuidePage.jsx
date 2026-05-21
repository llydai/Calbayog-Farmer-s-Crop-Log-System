import { useState } from 'react';
import { CROPS } from '../../data/constants';
import { emojiFor } from '../../utils/helpers';

const TABS = ['All Crops','Planting Tips','Harvest Guide','About'];

const PLANTING_TIPS = [
  ['Rice',    'Lowland: Oct–Nov. Upland: Jun–Jul. Use certified seeds, 20-30 seeds/sqm.'],
  ['Corn',    'Dry season: Nov–Jan. Wet season: May–Jun. Plant 75cm x 25cm spacing.'],
  ['Banana',  'Year-round. Space 3x3m. Use tissue culture or suckers for propagation.'],
  ['Coconut', 'Best rainy season. 9x9m triangular spacing. Regular fertilization needed.'],
  ['Tomato',  'Oct–Feb (cool dry). Raised beds, drip irrigation recommended.'],
  ['Eggplant','Sep–Feb. Stake plants at 30cm. Watch for fruit borer pest.'],
];

const HARVEST_GUIDE = [
  ['Rice',    'Harvest 110–120 days after transplanting. Moisture 20–25%.'],
  ['Corn',    'Harvest 70–90 days after planting when husks are dry.'],
  ['Banana',  'Harvest 9–12 months. Pick when fingers are full and rounded.'],
  ['Cassava', 'Harvest 8–12 months after planting. Check root size before pulling.'],
  ['Tomato',  'Harvest 60–70 days. Pick when 50–75% color change.'],
  ['Pechay',  'Harvest 30–40 days. Cut when 4–6 leaves are fully formed.'],
];

export default function UserFieldGuidePage() {
  const [tab, setTab] = useState(0);

  const content = [
    /* All Crops */
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
        paddingBottom: 14, borderBottom: '2px solid var(--border)'
      }}>
        <div style={{
          width: 32, height: 32, background: 'var(--teal-400)',
          borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, flexShrink: 0
        }}>🌾</div>
        <div>
          <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 16, color: 'var(--sand-900)', lineHeight: 1.2 }}>Tracked Crops</div>
          <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2 }}>All crops monitored in the system</div>
        </div>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
        gap: 10
      }}>
        {CROPS.map(c => (
          <div key={c} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '18px 12px',
            textAlign: 'center',
            transition: 'all .2s ease',
            cursor: 'default'
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(26,21,16,.10)';
              e.currentTarget.style.borderColor = 'var(--teal-400)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}>
            <div style={{ fontSize: 34, marginBottom: 10, lineHeight: 1 }}>{emojiFor(c)}</div>
            <div style={{
              fontFamily: 'var(--font-d)', fontWeight: 700, fontSize: 12,
              color: 'var(--sand-800)', letterSpacing: '.01em'
            }}>{c}</div>
          </div>
        ))}
      </div>
    </div>,

    /* Planting Tips */
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
        paddingBottom: 14, borderBottom: '2px solid var(--border)'
      }}>
        <div style={{
          width: 32, height: 32, background: 'var(--teal-400)',
          borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, flexShrink: 0
        }}>🌱</div>
        <div>
          <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 16, color: 'var(--sand-900)', lineHeight: 1.2 }}>Planting Tips</div>
          <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2 }}>Seasonal schedules & spacing guides</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {PLANTING_TIPS.map(([crop, tip]) => (
          <div key={crop} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '16px 18px',
            borderTop: '3px solid var(--teal-400)',
            transition: 'transform .18s ease, box-shadow .18s ease'
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(26,21,16,.09)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10
            }}>
              <span style={{ fontSize: 20 }}>{emojiFor(crop)}</span>
              <span style={{
                fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13,
                color: 'var(--sand-900)'
              }}>{crop}</span>
            </div>
            <div style={{
              fontSize: 12, color: 'var(--sand-600)', lineHeight: 1.8,
              fontFamily: 'var(--font-b)'
            }}>{tip}</div>
          </div>
        ))}
      </div>
    </div>,

    /* Harvest Guide */
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
        paddingBottom: 14, borderBottom: '2px solid var(--border)'
      }}>
        <div style={{
          width: 32, height: 32, background: 'var(--amber-400)',
          borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, flexShrink: 0
        }}>🌾</div>
        <div>
          <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 16, color: 'var(--sand-900)', lineHeight: 1.2 }}>Harvest Guide</div>
          <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2 }}>Timing, indicators & yield notes</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {HARVEST_GUIDE.map(([crop, guide]) => (
          <div key={crop} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '16px 18px',
            borderTop: '3px solid var(--amber-400)',
            transition: 'transform .18s ease, box-shadow .18s ease'
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(26,21,16,.09)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10
            }}>
              <span style={{ fontSize: 20 }}>{emojiFor(crop)}</span>
              <span style={{
                fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13,
                color: 'var(--sand-900)'
              }}>{crop}</span>
            </div>
            <div style={{
              fontSize: 12, color: 'var(--sand-600)', lineHeight: 1.8,
              fontFamily: 'var(--font-b)'
            }}>{guide}</div>
          </div>
        ))}
      </div>
    </div>,

    /* About */
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
        paddingBottom: 14, borderBottom: '2px solid var(--border)'
      }}>
        <div style={{
          width: 32, height: 32, background: 'var(--terra-400)',
          borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, flexShrink: 0
        }}>ℹ️</div>
        <div>
          <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 16, color: 'var(--sand-900)', lineHeight: 1.2 }}>About</div>
          <div style={{ fontSize: 11, color: 'var(--sand-400)', fontFamily: 'var(--font-m)', marginTop: 2 }}>System information & credits</div>
        </div>
      </div>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 10, padding: '28px 32px', maxWidth: 560,
        borderTop: '3px solid var(--terra-400)'
      }}>
        <div style={{
          width: 52, height: 52,
          background: 'linear-gradient(135deg, var(--terra-500), var(--terra-400))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, marginBottom: 20, borderRadius: 12,
          boxShadow: '0 4px 14px rgba(0,0,0,.10)'
        }}>🌱</div>
        <div style={{
          fontFamily: 'var(--font-d)', fontSize: 22, fontWeight: 800,
          color: 'var(--sand-900)', marginBottom: 10, lineHeight: 1.25
        }}>Calbayog Farmers<br />Crop Log System</div>
        <div style={{
          fontSize: 13, color: 'var(--sand-600)', lineHeight: 1.85,
          marginBottom: 20, fontFamily: 'var(--font-b)', maxWidth: 420
        }}>
          A digital crop tracking solution built for the farmers and agriculture office of Calbayog City, Samar.
          Log crop entries, track harvest progress, and get actionable insights across all 117 barangays.
        </div>
        <div style={{
          display: 'flex', gap: 8, flexWrap: 'wrap'
        }}>
          {['Version 2.0', 'City Agriculture Office', 'Calbayog City, Samar, PH'].map(tag => (
            <span key={tag} style={{
              background: 'var(--surface-2)', border: '1px solid var(--border)',
              borderRadius: 20, padding: '4px 12px',
              fontSize: 11, fontFamily: 'var(--font-m)', color: 'var(--sand-500)'
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>,
  ];

  return (
    <div style={{ animation: 'slideUp .35s both' }}>
      {/* Tab Bar */}
      <div style={{
        display: 'flex', gap: 2, marginBottom: 22,
        background: 'var(--surface)', border: '1px solid var(--border)',
        padding: 4, borderRadius: 8, width: 'fit-content'
      }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            style={{
              padding: '7px 20px',
              background: tab === i ? 'var(--sand-900)' : 'transparent',
              color: tab === i ? '#fff' : 'var(--sand-500)',
              border: 'none', borderRadius: 5,
              fontSize: 12, fontFamily: 'var(--font-m)',
              cursor: 'pointer', transition: 'all .15s ease',
              fontWeight: tab === i ? 700 : 500,
              letterSpacing: '.01em'
            }}
            onMouseEnter={e => {
              if (tab !== i) e.currentTarget.style.color = 'var(--sand-800)';
            }}
            onMouseLeave={e => {
              if (tab !== i) e.currentTarget.style.color = 'var(--sand-500)';
            }}
          >{t}</button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ animation: 'fadeIn .25s both' }}>
        {content[tab]}
      </div>
    </div>
  );
}
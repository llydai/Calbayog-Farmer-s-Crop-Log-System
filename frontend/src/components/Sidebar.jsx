import { ROLE_LABELS } from '../data/constants';

const ADMIN_NAV = [
  { section: 'Overview' },
  { key: 'admin-dashboard', icon: '▦',  label: 'Dashboard' },
  { section: 'Management' },
  { key: 'admin-croplog',   icon: '📋', label: 'Crop Logs' },
  { key: 'admin-harvest',   icon: '🌾', label: 'Harvest Records' },
  { key: 'admin-farmers',   icon: '👨‍🌾', label: 'Farmers List' },
  { key: 'admin-barangay',  icon: '📍', label: 'By Barangay' },
  { key: 'admin-land',      icon: '🗺️', label: 'Land Management' },
  { section: 'Analytics' },
  { key: 'admin-reports',   icon: '📊', label: 'Reports' },
  { section: 'System' },
  { key: 'admin-users',     icon: '👥', label: 'User Management' },
  { key: 'admin-audit',     icon: '📝', label: 'Audit Log' },
  { key: 'admin-settings',  icon: '⚙️', label: 'Settings' },
];

const USER_NAV = [
  { section: 'Overview' },
  { key: 'user-dashboard', icon: '▦',  label: 'Dashboard' },
  { section: 'My Farm' },
  { key: 'user-croplog',   icon: '📋', label: 'Crop Logs' },
  { key: 'user-addentry',  icon: '➕', label: 'Add Entry' },
  { key: 'user-harvest',   icon: '🌾', label: 'Harvest Tracker' },
  { key: 'user-barangay',  icon: '📍', label: 'My Barangay' },
  { key: 'user-farmers',   icon: '👨‍🌾', label: 'Farmers List' },  // ← NEW
  { section: 'Resources' },
  { key: 'user-guide',     icon: '📁', label: 'Field Guide' },
  { section: 'Account' },
  { key: 'user-profile',   icon: '👤', label: 'My Profile' },
];

const ROLE_ACCENT = {
  admin:   '#4d9e4d',
  farmer:  '#a8895f',
  at:      '#f59e0b',
  encoder: '#64748b',
};

export default function Sidebar({ user, active, onNav, stats, onLogout }) {
  const isAdmin = user?.role === 'admin';
  const nav = isAdmin ? ADMIN_NAV : USER_NAV;
  const roleColor = ROLE_ACCENT[user?.role] || '#64748b';

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0, width: 'var(--sidebar-w)', height: '100vh',
      background: '#111b10', display: 'flex', flexDirection: 'column',
      zIndex: 100, overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,.06)',
    }}>
      {/* Subtle texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: `radial-gradient(ellipse at 0% 0%, rgba(77,158,77,.15) 0%, transparent 60%)`,
      }}/>

      {/* Brand */}
      <div style={{
        padding: '20px 18px 16px', borderBottom: '1px solid rgba(255,255,255,.06)',
        position: 'relative', zIndex: 1, flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{
            width: 34, height: 34, background: 'var(--forest-500)',
            borderRadius: 9, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 18, flexShrink: 0,
          }}>🌱</div>
          <div>
            <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13, color: '#fff', lineHeight: 1.2 }}>
              Calbayog Farmers
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,.35)', fontFamily: 'var(--font-m)', marginTop: 1 }}>
              Crop Log System
            </div>
          </div>
        </div>
        {/* Role badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '3px 9px', borderRadius: 100,
          background: `${roleColor}22`, color: roleColor,
          fontSize: 10, fontFamily: 'var(--font-m)', fontWeight: 500, letterSpacing: '.04em',
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: roleColor }}/>
          {ROLE_LABELS[user?.role] || user?.role}
        </div>
      </div>

      {/* Navigation */}
      <nav style={{
        flex: 1, overflowY: 'auto', padding: '8px 10px',
        position: 'relative', zIndex: 1,
      }}>
        {nav.map((item, idx) => {
          if (item.section) {
            return (
              <div key={idx} style={{
                fontSize: 9, fontFamily: 'var(--font-m)', textTransform: 'uppercase',
                letterSpacing: '.14em',
                // USER: slightly warmer section label tint to match earthy forest theme
                color: isAdmin
                  ? 'rgba(255,255,255,.2)'
                  : 'rgba(163,210,163,.28)',
                padding: '14px 8px 5px',
              }}>
                {item.section}
              </div>
            );
          }

          const isActive  = active === item.key;
          const showBadge = item.key?.includes('harvest') && (stats?.overdue || 0) > 0;

          if (isAdmin) {
            // ── ADMIN nav items: original appearance untouched ──
            return (
              <div
                key={item.key}
                onClick={() => onNav(item.key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                  borderRadius: 7, cursor: 'pointer', marginBottom: 1,
                  background: isActive ? 'rgba(77,158,77,.18)' : 'transparent',
                  color: isActive ? '#a3d9a3' : 'rgba(255,255,255,.5)',
                  transition: 'all .15s',
                  position: 'relative',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,.06)'; e.currentTarget.style.color = 'rgba(255,255,255,.8)'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,.5)'; }}}
              >
                {isActive && (
                  <div style={{
                    position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                    width: 3, height: 20, background: 'var(--forest-400)', borderRadius: '0 3px 3px 0',
                  }}/>
                )}
                <span style={{ fontSize: 15, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
                <span style={{
                  fontSize: 13, fontWeight: isActive ? 600 : 400, flex: 1,
                  color: isActive ? '#c8ebc8' : 'inherit',
                }}>{item.label}</span>
                {showBadge && (
                  <span style={{
                    background: '#ef4444', color: '#fff',
                    fontSize: 10, fontFamily: 'var(--font-m)',
                    minWidth: 18, height: 18, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    padding: '0 4px', borderRadius: 100, fontWeight: 600,
                  }}>
                    {stats.overdue}
                  </span>
                )}
              </div>
            );
          }

          // ── USER nav items: restyled ──
          return (
            <div
              key={item.key}
              onClick={() => onNav(item.key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 10px 9px 14px',
                borderRadius: 8, cursor: 'pointer', marginBottom: 2,
                background: isActive
                  ? 'linear-gradient(90deg, rgba(56,130,56,.32) 0%, rgba(56,130,56,.10) 100%)'
                  : 'transparent',
                color: isActive ? '#b8e4b8' : 'rgba(200,230,200,.45)',
                transition: 'background .18s, color .18s',
                position: 'relative',
                borderLeft: isActive
                  ? '3px solid #5ab85a'
                  : '3px solid transparent',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(80,160,80,.12)';
                  e.currentTarget.style.color = 'rgba(200,235,200,.80)';
                  e.currentTarget.style.borderLeft = '3px solid rgba(90,184,90,.35)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'rgba(200,230,200,.45)';
                  e.currentTarget.style.borderLeft = '3px solid transparent';
                }
              }}
            >
              <span style={{ fontSize: 15, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
              <span style={{
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                fontFamily: 'var(--font-m)',
                flex: 1,
                letterSpacing: isActive ? '.01em' : 'normal',
                color: isActive ? '#d4f0d4' : 'inherit',
              }}>{item.label}</span>
              {showBadge && (
                <span style={{
                  background: '#ef4444', color: '#fff',
                  fontSize: 10, fontFamily: 'var(--font-m)',
                  minWidth: 18, height: 18, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '0 4px', borderRadius: 100, fontWeight: 600,
                }}>
                  {stats.overdue}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div style={{
        padding: isAdmin ? '12px 14px' : '14px 14px',
        borderTop: isAdmin
          ? '1px solid rgba(255,255,255,.06)'
          : '1px solid rgba(90,184,90,.14)',
        position: 'relative', zIndex: 1,
        display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0,
        // USER: subtle warm green glow strip at top of footer
        background: isAdmin
          ? 'transparent'
          : 'linear-gradient(180deg, rgba(50,100,50,.18) 0%, transparent 100%)',
      }}>
        <div
          onClick={() => !isAdmin && onNav('user-profile')}
          style={{
            width: 34, height: 34, borderRadius: '50%',
            // USER: warm amber-to-terracotta gradient avatar; admin keeps original
            background: isAdmin
              ? 'linear-gradient(135deg, var(--forest-400), var(--earth-400))'
              : 'linear-gradient(135deg, #c97c3a 0%, #a85c28 50%, #7a3d18 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-d)', fontWeight: 700, color: '#fff',
            fontSize: 13, flexShrink: 0,
            cursor: isAdmin ? 'default' : 'pointer',
            // USER: warm ring accent
            boxShadow: isAdmin
              ? 'none'
              : '0 0 0 2px rgba(201,124,58,.35), 0 2px 6px rgba(0,0,0,.4)',
          }}
        >
          {user?.avatar}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 12, fontWeight: 600,
            color: isAdmin ? 'rgba(255,255,255,.85)' : 'rgba(220,245,220,.90)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{user?.name}</div>
          <div style={{
            fontSize: 10,
            color: isAdmin ? 'rgba(255,255,255,.3)' : 'rgba(160,210,160,.40)',
            fontFamily: 'var(--font-m)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{user?.email}</div>
        </div>
        <button
          onClick={onLogout}
          title="Logout"
          style={{
            width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)',
            borderRadius: 7, color: 'rgba(255,255,255,.4)', cursor: 'pointer',
            fontSize: 13, transition: 'all .15s', flexShrink: 0,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,.15)'; e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.3)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.06)'; e.currentTarget.style.color = 'rgba(255,255,255,.4)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'; }}
        >
          ⏻
        </button>
      </div>
    </aside>
  );
}
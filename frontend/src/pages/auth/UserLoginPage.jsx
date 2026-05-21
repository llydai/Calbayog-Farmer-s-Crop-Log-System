import { useState } from 'react';

const DEMO_USERS = [
  {
    label: 'Admin',
    name: 'System Administrator',
    email: 'admin@calbayog.gov.ph',
    password: 'admin123'
  },

  {
    label: 'Farmer',
    name: 'Rodrigo Lim',
    email: 'rodrigo@farmer.ph',
    password: 'farmer123'
  },

  {
    label: 'Manager',
    name: 'Jose Dela Cruz',
    email: 'manager@farm.ph',
    password: 'manager123'
  },
];

export default function UserLoginPage({ onLogin, onBack, onSignUp }) {
  const [email,   setEmail]   = useState('');
  const [pw,      setPw]      = useState('');
  const [errors,  setErrors]  = useState({});
  const [apiErr,  setApiErr]  = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address.';
    if (!pw) e.pw = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    setApiErr('');
    if (!validate()) return;
    setLoading(true);
    setTimeout(async () => {
      const r = await onLogin(email, pw);
      if (!r.ok) { setApiErr(r.error || 'Invalid credentials. Please check and try again.'); setLoading(false); }
    }, 500);
  };

  const fillDemo = (u) => { setEmail(u.email); setPw(u.password); setErrors({}); setApiErr(''); };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #f5f0e8 0%, #ece6d8 50%, #e8dfc8 100%)',
      padding: '32px 16px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative background blobs */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse at 15% 20%, rgba(45,155,144,.12) 0%, transparent 45%),
          radial-gradient(ellipse at 85% 80%, rgba(201,92,32,.1) 0%, transparent 45%)
        `,
      }}/>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(139,105,60,.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,105,60,.05) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
      }}/>

      {/* Card */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '100%', maxWidth: 420,
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 4px 24px rgba(100,80,50,.12), 0 1px 4px rgba(100,80,50,.08)',
        border: '1.5px solid rgba(180,160,130,.25)',
        overflow: 'hidden',
        animation: 'slideUp .4s both',
      }}>

        {/* Card top accent stripe */}
        <div style={{
          height: 4,
          background: 'linear-gradient(90deg, #4a7c3f, #2d9b90)',
        }}/>

        {/* Header section */}
        <div style={{
          padding: '32px 36px 0',
          textAlign: 'center',
        }}>
          {/* Back link */}
          {/* Logo mark */}
          <div aria-hidden="true" style={{
            width: 58, height: 58,
            background: 'linear-gradient(145deg, #357a35, #2d9b90)',
            borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, margin: '0 auto 18px',
            boxShadow: '0 6px 20px rgba(45,155,144,.3), 0 2px 6px rgba(45,155,144,.15)',
            border: '2px solid rgba(255,255,255,.3)',
          }}>🌾</div>

          <h1 style={{
            fontFamily: 'var(--font-d)',
            fontSize: 26,
            fontWeight: 800,
            color: '#2a3d22',
            letterSpacing: '-.035em',
            lineHeight: 1.15,
            margin: '0 0 6px',
          }}>
            Farm Management <span style={{ color: '#2d9b90' }}>System</span>
          </h1>

          <p style={{
            fontSize: 12, color: '#a89880',
            fontFamily: 'var(--font-m)', margin: '0 0 28px',
          }}>
            Admin and User Access Portal
          </p>

          <div style={{
            width: 36, height: 2,
            background: 'linear-gradient(90deg, #4a7c3f, #2d9b90)',
            borderRadius: 99, margin: '0 auto 28px',
            opacity: .5,
          }}/>
        </div>

        {/* Form body */}
        <div style={{ padding: '0 36px 32px' }}>

          <h2 style={{
            fontFamily: 'var(--font-d)', fontSize: 18, fontWeight: 800,
            color: '#2a3d22', letterSpacing: '-.025em',
            margin: '0 0 4px',
          }}>
            Welcome Back
          </h2>
          <p style={{
            fontSize: 13, color: '#a89880',
            fontFamily: 'var(--font-b)', margin: '0 0 22px',
          }}>
            Sign in using your registered account.
          </p>

          {apiErr && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              background: '#fff5f5',
              border: '1px solid #fecaca',
              borderLeft: '3px solid #f87171',
              borderRadius: '0 8px 8px 0',
              padding: '10px 14px', marginBottom: 18, animation: 'slideUp .2s',
            }}>
              <span style={{ fontSize: 14, flexShrink: 0 }}>❌</span>
              <p style={{ fontSize: 13, color: '#dc2626', margin: 0 }}>{apiErr}</p>
            </div>
          )}

          {/* Email */}
          <div style={{ marginBottom: 16 }}>
            <label style={{
              display: 'block', fontSize: 12, fontWeight: 600,
              color: '#5a6a4a', marginBottom: 6, fontFamily: 'var(--font-m)',
            }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); setApiErr(''); }}
              onKeyDown={e => e.key === 'Enter' && submit()}
              style={{
                width: '100%', padding: '11px 14px',
                border: `1.5px solid ${errors.email ? '#f87171' : 'rgba(180,160,130,.4)'}`,
                borderRadius: 9, fontSize: 13, fontFamily: 'var(--font-b)',
                color: '#2a3d22', background: '#fdfbf8',
                outline: 'none', transition: 'border-color .18s, box-shadow .18s',
                boxSizing: 'border-box',
              }}
              onFocus={e => {
                if (!errors.email) {
                  e.target.style.borderColor = 'var(--teal-400, #2d9b90)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(45,155,144,.12)';
                }
              }}
              onBlur={e => {
                if (!errors.email) {
                  e.target.style.borderColor = 'rgba(180,160,130,.4)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
            {errors.email && (
              <p style={{ fontSize: 11, color: '#dc2626', marginTop: 5, fontFamily: 'var(--font-m)', margin: '5px 0 0' }}>
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div style={{ marginBottom: 26 }}>
            <label style={{
              display: 'block', fontSize: 12, fontWeight: 600,
              color: '#5a6a4a', marginBottom: 6, fontFamily: 'var(--font-m)',
            }}>
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={pw}
              onChange={e => { setPw(e.target.value); setErrors(p => ({ ...p, pw: '' })); setApiErr(''); }}
              onKeyDown={e => e.key === 'Enter' && submit()}
              style={{
                width: '100%', padding: '11px 14px',
                border: `1.5px solid ${errors.pw ? '#f87171' : 'rgba(180,160,130,.4)'}`,
                borderRadius: 9, fontSize: 13, fontFamily: 'var(--font-b)',
                color: '#2a3d22', background: '#fdfbf8',
                outline: 'none', transition: 'border-color .18s, box-shadow .18s',
                boxSizing: 'border-box',
              }}
              onFocus={e => {
                if (!errors.pw) {
                  e.target.style.borderColor = 'var(--teal-400, #2d9b90)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(45,155,144,.12)';
                }
              }}
              onBlur={e => {
                if (!errors.pw) {
                  e.target.style.borderColor = 'rgba(180,160,130,.4)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
            {errors.pw && (
              <p style={{ fontSize: 11, color: '#dc2626', marginTop: 5, fontFamily: 'var(--font-m)', margin: '5px 0 0' }}>
                {errors.pw}
              </p>
            )}
          </div>

          {/* CTA button */}
          <button
            onClick={submit}
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              background: loading
                ? 'rgba(74,124,63,.5)'
                : 'linear-gradient(135deg, #4a7c3f, #357a35)',
              color: '#fff', fontSize: 14, fontFamily: 'var(--font-d)',
              fontWeight: 700, border: 'none', borderRadius: 9,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background .2s, box-shadow .2s, transform .15s',
              boxShadow: loading ? 'none' : '0 4px 14px rgba(74,124,63,.35)',
              letterSpacing: '.01em',
            }}
            onMouseEnter={e => {
              if (!loading) {
                e.currentTarget.style.background = 'linear-gradient(135deg, #3d6934, #2d6a2d)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(74,124,63,.4)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={e => {
              if (!loading) {
                e.currentTarget.style.background = 'linear-gradient(135deg, #4a7c3f, #357a35)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(74,124,63,.35)';
                e.currentTarget.style.transform = 'none';
              }
            }}
          >
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>

          <p style={{ marginTop: 16, textAlign: 'center', fontSize: 13, color: '#a89880' }}>
            Don't have an account?{' '}
            <span
              onClick={onSignUp}
              style={{ color: '#2d9b90', cursor: 'pointer', fontWeight: 600, transition: 'color .15s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#25857b'}
              onMouseLeave={e => e.currentTarget.style.color = '#2d9b90'}
            >
              Sign up here →
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
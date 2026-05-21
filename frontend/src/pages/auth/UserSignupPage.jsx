import { useState } from 'react';
import { BARANGAYS } from '../../data/constants';
import { useToast } from '../../components/UIComponents';
import { authAPI } from '../../utils/api';

export default function UserSignupPage({ onBack }) {
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '',
    contact: '', barangay: '', farmLocation: '', farmSize: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())     e.name     = 'Full name is required.';
    if (!form.email.trim())    e.email    = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.password)        e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match.';
    if (!form.contact.trim())  e.contact  = 'Contact number is required.';
    if (!form.barangay)        e.barangay = 'Please select your barangay.';
    if (!form.farmLocation.trim()) e.farmLocation = 'Farm location description is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await authAPI.signup({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        contact: form.contact.trim(),
        barangay: form.barangay,
        farmLocation: form.farmLocation.trim(),
        farmSize: form.farmSize.trim(),
      });
      toast({ title: 'Account created!', sub: 'You can now sign in.', type: 'success' });
      setTimeout(() => onBack(), 1000);
    } catch (err) {
      const msg = err.message || 'Signup failed. Please try again.';
      if (msg.toLowerCase().includes('email')) {
        setErrors({ email: msg });
      } else {
        setErrors({ general: msg });
      }
    } finally {
      setLoading(false);
    }
  };

  /* ── shared input style ── */
  const iStyle = (k) => ({
    width: '100%',
    padding: '10px 13px',
    border: `1.5px solid ${errors[k] ? 'var(--terra-400,#c0624a)' : 'var(--border)'}`,
    borderRadius: 8,
    fontSize: 13,
    fontFamily: 'var(--font-b)',
    color: 'var(--font-d)',
    background: errors[k] ? 'rgba(192,98,74,.04)' : 'var(--surface)',
    outline: 'none',
    transition: 'border-color .18s, box-shadow .18s',
    boxSizing: 'border-box',
    appearance: 'none',
    WebkitAppearance: 'none',
  });

  const focusStyle = (k) => ({
    onFocus: e => {
      e.target.style.borderColor = errors[k] ? 'var(--terra-400,#c0624a)' : 'var(--teal-500,#2d9b90)';
      e.target.style.boxShadow   = errors[k]
        ? '0 0 0 3px rgba(192,98,74,.12)'
        : '0 0 0 3px rgba(45,155,144,.12)';
    },
    onBlur: e => {
      e.target.style.borderColor = errors[k] ? 'var(--terra-400,#c0624a)' : 'var(--border)';
      e.target.style.boxShadow   = 'none';
    },
  });

  const Label = ({ htmlFor, children, required }) => (
    <label
      htmlFor={htmlFor}
      style={{
        display: 'block',
        fontSize: 11,
        fontFamily: 'var(--font-m)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '.07em',
        color: 'var(--font-m,#5a6e5a)',
        marginBottom: 6,
      }}
    >
      {children}
      {required && <span aria-hidden="true" style={{ color: 'var(--terra-400,#c0624a)', marginLeft: 2 }}>*</span>}
    </label>
  );

  const ErrMsg = ({ k, id }) =>
    errors[k]
      ? <p id={id} role="alert" style={{ fontSize: 11, color: 'var(--terra-500,#b85540)', fontFamily: 'var(--font-m)', margin: '5px 0 0' }}>{errors[k]}</p>
      : null;

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--surface-2,#f5f2ed)',
        padding: '32px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background blobs */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse at 15% 20%, rgba(45,155,144,.10) 0%, transparent 48%),
          radial-gradient(ellipse at 85% 75%, rgba(179,132,71,.10) 0%, transparent 48%)
        `,
      }}/>
      {/* Subtle grain grid */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(90,110,90,.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(90,110,90,.035) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}/>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 600, animation: 'slideUp .4s both' }}>

        {/* ── Brand header ── */}
        <header style={{ textAlign: 'center', marginBottom: 30 }}>
          <div aria-hidden="true" style={{
            width: 52, height: 52,
            background: 'linear-gradient(135deg, var(--teal-500,#2d9b90), var(--forest-600,#357a35))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, margin: '0 auto 16px',
            clipPath: 'polygon(50% 0%,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)',
            boxShadow: '0 6px 20px rgba(45,155,144,.30)',
          }}>🌱</div>

          <h1 style={{
            fontFamily: 'var(--font-d)',
            fontSize: 26,
            fontWeight: 800,
            color: 'var(--sand-900,#1a2218)',
            letterSpacing: '-.03em',
            margin: '0 0 6px',
          }}>
            Create your account
          </h1>
          <p style={{
            fontSize: 12,
            color: 'var(--font-m,#5a6e5a)',
            fontFamily: 'var(--font-m)',
            margin: 0,
          }}>
            Calbayog Farmers Crop Log System
          </p>
        </header>

        {/* ── Card ── */}
        <div style={{
          background: 'var(--surface,#fff)',
          border: '1px solid var(--border)',
          borderTop: '3px solid var(--teal-500,#2d9b90)',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(30,50,30,.08)',
        }}>
          {/* Accent gradient stripe */}
          <div style={{ height: 2, background: 'linear-gradient(to right, var(--teal-500,#2d9b90), var(--amber-400,#f59e0b))' }}/>

          <form
            onSubmit={submit}
            aria-label="Farmer account registration"
            noValidate
            style={{ padding: '28px 32px 32px' }}
          >

            {/* General error banner */}
            {errors.general && (
              <div role="alert" style={{
                marginBottom: 20, padding: '11px 14px',
                background: 'rgba(192,98,74,.08)',
                border: '1px solid rgba(192,98,74,.25)',
                borderLeft: '3px solid var(--terra-400,#c0624a)',
                borderRadius: 8,
                fontSize: 12,
                color: 'var(--terra-600,#9e3d28)',
                fontFamily: 'var(--font-m)',
              }}>
                {errors.general}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 20px' }}>

              {/* Full Name */}
              <div style={{ gridColumn: 'span 2' }}>
                <Label htmlFor="signup-name" required>Full Name</Label>
                <input
                  id="signup-name"
                  style={iStyle('name')}
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Juan dela Cruz"
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  {...focusStyle('name')}
                />
                <ErrMsg k="name" id="err-name" />
              </div>

              {/* Email */}
              <div style={{ gridColumn: 'span 2' }}>
                <Label htmlFor="signup-email" required>Email Address</Label>
                <input
                  id="signup-email"
                  type="email"
                  style={iStyle('email')}
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@example.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  {...focusStyle('email')}
                />
                <ErrMsg k="email" id="err-email" />
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="signup-password" required>Password</Label>
                <input
                  id="signup-password"
                  type="password"
                  style={iStyle('password')}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Min. 6 characters"
                  aria-required="true"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'err-password' : undefined}
                  {...focusStyle('password')}
                />
                <ErrMsg k="password" id="err-password" />
              </div>

              {/* Confirm Password */}
              <div>
                <Label htmlFor="signup-confirm" required>Confirm Password</Label>
                <input
                  id="signup-confirm"
                  type="password"
                  style={iStyle('confirm')}
                  value={form.confirm}
                  onChange={set('confirm')}
                  placeholder="Re-enter password"
                  aria-required="true"
                  aria-invalid={!!errors.confirm}
                  aria-describedby={errors.confirm ? 'err-confirm' : undefined}
                  {...focusStyle('confirm')}
                />
                <ErrMsg k="confirm" id="err-confirm" />
              </div>

              {/* Contact */}
              <div>
                <Label htmlFor="signup-contact" required>Contact Number</Label>
                <input
                  id="signup-contact"
                  style={iStyle('contact')}
                  value={form.contact}
                  onChange={set('contact')}
                  placeholder="09XX XXX XXXX"
                  aria-required="true"
                  aria-invalid={!!errors.contact}
                  aria-describedby={errors.contact ? 'err-contact' : undefined}
                  {...focusStyle('contact')}
                />
                <ErrMsg k="contact" id="err-contact" />
              </div>

              {/* Barangay */}
              <div>
                <Label htmlFor="signup-barangay" required>Barangay</Label>
                <div style={{ position: 'relative' }}>
                  <select
                    id="signup-barangay"
                    style={{
                      ...iStyle('barangay'),
                      cursor: 'pointer',
                      paddingRight: 36,
                    }}
                    value={form.barangay}
                    onChange={set('barangay')}
                    aria-required="true"
                    aria-invalid={!!errors.barangay}
                    aria-describedby={errors.barangay ? 'err-barangay' : undefined}
                    {...focusStyle('barangay')}
                  >
                    <option value="">Select barangay…</option>
                    {BARANGAYS.map(b => <option key={b}>{b}</option>)}
                  </select>
                  {/* Custom chevron */}
                  <span aria-hidden="true" style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    pointerEvents: 'none', fontSize: 10, color: 'var(--font-m,#5a6e5a)',
                  }}>▼</span>
                </div>
                <ErrMsg k="barangay" id="err-barangay" />
              </div>

              {/* Farm Location */}
              <div style={{ gridColumn: 'span 2' }}>
                <Label htmlFor="signup-farmlocation" required>Farm Land Location</Label>
                <input
                  id="signup-farmlocation"
                  style={iStyle('farmLocation')}
                  value={form.farmLocation}
                  onChange={set('farmLocation')}
                  placeholder="e.g. Sitio Mapalad, near the river / Purok 3, upper barangay area"
                  aria-required="true"
                  aria-invalid={!!errors.farmLocation}
                  aria-describedby={errors.farmLocation ? 'err-farmlocation' : 'hint-farmlocation'}
                  {...focusStyle('farmLocation')}
                />
                {errors.farmLocation
                  ? <ErrMsg k="farmLocation" id="err-farmlocation" />
                  : (
                    <p id="hint-farmlocation" style={{
                      fontSize: 10, color: 'var(--font-m,#5a6e5a)', opacity: .7,
                      fontFamily: 'var(--font-m)', margin: '5px 0 0',
                    }}>
                      Describe where your farm is located (sitio, landmark, or area)
                    </p>
                  )
                }
              </div>

              {/* Farm Size */}
              <div style={{ gridColumn: 'span 2' }}>
                <Label htmlFor="signup-farmsize">Farm Size <span style={{ fontWeight: 400, opacity: .6, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></Label>
                <input
                  id="signup-farmsize"
                  style={iStyle('farmSize')}
                  value={form.farmSize}
                  onChange={set('farmSize')}
                  placeholder="e.g. 0.5 hectares, 2 hectares, etc."
                  {...focusStyle('farmSize')}
                />
              </div>
            </div>

            {/* ── CTA button — full width ── */}
            <button
              type="submit"
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                marginTop: 24,
                padding: '12px 20px',
                background: loading
                  ? 'rgba(45,155,144,.45)'
                  : 'linear-gradient(135deg, var(--teal-500,#2d9b90), var(--forest-600,#2e7028))',
                color: '#fff',
                fontSize: 14,
                fontFamily: 'var(--font-d)',
                fontWeight: 700,
                letterSpacing: '-.01em',
                border: 'none',
                borderRadius: 9,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'opacity .18s, box-shadow .18s',
                boxShadow: loading ? 'none' : '0 4px 18px rgba(45,155,144,.32)',
                opacity: loading ? .75 : 1,
              }}
              onMouseEnter={e => { if (!loading) { e.currentTarget.style.opacity = '.88'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(45,155,144,.40)'; }}}
              onMouseLeave={e => { if (!loading) { e.currentTarget.style.opacity = '1'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(45,155,144,.32)'; }}}
            >
              <span aria-live="polite">
                {loading ? 'Creating account…' : '🌱 Create Account'}
              </span>
            </button>

          </form>
        </div>

        {/* ── Back to login link ── */}
        <p style={{
          textAlign: 'center',
          marginTop: 22,
          fontSize: 13,
          color: 'var(--font-m,#5a6e5a)',
          fontFamily: 'var(--font-m)',
        }}>
          Already have an account?{' '}
          <button
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              fontSize: 13,
              fontFamily: 'var(--font-m)',
              fontWeight: 600,
              color: 'var(--teal-600,#237d74)',
              cursor: 'pointer',
              textDecoration: 'underline',
              textDecorationColor: 'transparent',
              transition: 'color .15s, text-decoration-color .15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--teal-700,#1a6b63)'; e.currentTarget.style.textDecorationColor = 'var(--teal-700,#1a6b63)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--teal-600,#237d74)'; e.currentTarget.style.textDecorationColor = 'transparent'; }}
          >
            Sign in here
          </button>
        </p>

      </div>
    </main>
  );
}
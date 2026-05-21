import { useState } from 'react';
import { Btn, useToast } from '../../components/UIComponents';
import { ROLE_LABELS } from '../../data/constants';

export default function UserProfilePage({ user, onUpdateUser }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    contact: user?.contact || '',
    farmLocation: user?.farmLocation || '',
    farmSize: user?.farmSize || '',
  });
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwErr,  setPwErr]  = useState('');
  const toast = useToast();

  const set   = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const setPw = k => e => { setPwForm(p => ({ ...p, [k]: e.target.value })); setPwErr(''); };

  const saveProfile = () => {
    if (!form.name.trim()) { toast({ title: 'Name cannot be empty', type: 'error' }); return; }
    onUpdateUser({
      ...user,
      name: form.name.trim(),
      contact: form.contact.trim(),
      farmLocation: form.farmLocation.trim(),
      farmSize: form.farmSize.trim(),
      avatar: form.name.trim()[0].toUpperCase(),
    });
    toast({ title: 'Profile updated', type: 'success' });
    setEditing(false);
  };

  const savePassword = () => {
    if (!pwForm.current) { setPwErr('Enter your current password.'); return; }
    if (pwForm.current !== user.password) { setPwErr('Current password is incorrect.'); return; }
    if (pwForm.next.length < 6) { setPwErr('New password must be at least 6 characters.'); return; }
    if (pwForm.next !== pwForm.confirm) { setPwErr('Passwords do not match.'); return; }
    onUpdateUser({ ...user, password: pwForm.next });
    toast({ title: 'Password updated', type: 'success' });
    setPwForm({ current: '', next: '', confirm: '' });
    setPwErr('');
  };

  const iStyle = {
    width: '100%', padding: '10px 13px', border: '1px solid var(--border)',
    background: 'var(--sand-50)', fontSize: 13, fontFamily: 'var(--font-b)',
    borderRadius: 7, outline: 'none', transition: 'border-color .2s', color: 'var(--text-1)',
    boxSizing: 'border-box',
  };
  const readStyle = { ...iStyle, background: 'var(--sand-100)', color: 'var(--sand-400)', cursor: 'not-allowed' };

  const Label = ({ children }) => (
    <div style={{
      fontSize: 10, fontFamily: 'var(--font-m)', textTransform: 'uppercase',
      letterSpacing: '.08em', color: 'var(--sand-400)', marginBottom: 5
    }}>
      {children}
    </div>
  );

  const SectionHeading = ({ icon, label, accent = 'var(--teal-400)' }) => (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 9, padding: '13px 20px',
      background: 'var(--surface-2)', borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 7,
        background: accent, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 14, flexShrink: 0,
        boxShadow: `0 2px 6px ${accent}44`
      }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13, color: 'var(--sand-900)' }}>
        {label}
      </div>
    </div>
  );

  const InfoRow = ({ label, value, bold }) => (
    <div style={{ paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
      <Label>{label}</Label>
      <div style={{
        fontSize: 13, color: 'var(--sand-800)', fontWeight: bold ? 700 : 400,
        wordBreak: 'break-word', lineHeight: 1.5
      }}>{value}</div>
    </div>
  );

  const cropCount = 0;

  return (
    <div style={{ animation: 'slideUp .35s both' }}>

      {/* ── Profile Hero ── */}
      <div style={{
        background: 'var(--sand-900)', borderRadius: 10, padding: '28px 32px',
        marginBottom: 24, position: 'relative', overflow: 'hidden',
        display: 'grid', gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'center', gap: 24,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 15% 60%, rgba(45,155,144,.25), transparent 50%), radial-gradient(ellipse at 85% 25%, rgba(120,160,80,.14), transparent 45%)',
          pointerEvents: 'none'
        }} />

        {/* Avatar */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(145deg, var(--forest-400, #3d8b5e), var(--earth-400, #8b6c3d))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-d)', fontWeight: 900, color: '#fff', fontSize: 32,
            border: '3px solid rgba(255,255,255,.18)',
            boxShadow: '0 8px 28px rgba(0,0,0,.35)',
            letterSpacing: '-.02em'
          }}>
            {user?.avatar || user?.name?.[0]?.toUpperCase()}
          </div>
        </div>

        {/* Name + meta */}
        <div style={{ position: 'relative', zIndex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-d)', fontSize: 26, fontWeight: 900, color: '#fff',
            letterSpacing: '-.03em', marginBottom: 6, lineHeight: 1.1
          }}>
            {user?.name}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: 10, fontFamily: 'var(--font-m)', color: 'var(--teal-300)',
              textTransform: 'uppercase', letterSpacing: '.1em',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--teal-400)', flexShrink: 0 }} />
              {ROLE_LABELS[user?.role] || user?.role}
            </span>
            {user?.barangay && (
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,.45)', fontFamily: 'var(--font-m)' }}>
                📍 Brgy. {user.barangay}
              </span>
            )}
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,.3)', fontFamily: 'var(--font-m)' }}>
              {user?.email}
            </span>
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 24 }}>
          {[
            { label: 'Barangay', value: user?.barangay || '—', icon: '📍' },
            { label: 'User ID',  value: user?.id || '—',       icon: '🪪' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, marginBottom: 5 }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-m)', fontSize: 12, color: 'rgba(255,255,255,.75)', fontWeight: 600 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,.3)', textTransform: 'uppercase', letterSpacing: '.07em', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3-column grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, alignItems: 'start' }}>

        {/* Account Info */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderTop: '3px solid var(--teal-400)', borderRadius: 8, overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '13px 20px', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 6, background: 'var(--teal-400)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13
              }}>👤</div>
              <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13, color: 'var(--sand-900)' }}>Account Info</div>
            </div>
            <Btn small variant={editing ? 'danger' : 'ghost'} icon={editing ? '✕' : '✏️'}
              onClick={() => { setEditing(!editing); setForm({ name: user?.name || '', contact: user?.contact || '', farmLocation: user?.farmLocation || '', farmSize: user?.farmSize || '' }); }}>
              {editing ? 'Cancel' : 'Edit'}
            </Btn>
          </div>

          <div style={{ padding: '18px 20px' }}>
            {editing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <Label>Full Name</Label>
                  <input style={iStyle} value={form.name} onChange={set('name')}
                    onFocus={e => e.target.style.borderColor = 'var(--teal-400)'}
                    onBlur={e  => e.target.style.borderColor = 'var(--border)'} />
                </div>
                <div>
                  <Label>Contact Number</Label>
                  <input style={iStyle} value={form.contact} onChange={set('contact')} placeholder="09XX XXX XXXX"
                    onFocus={e => e.target.style.borderColor = 'var(--teal-400)'}
                    onBlur={e  => e.target.style.borderColor = 'var(--border)'} />
                </div>
                <div>
                  <Label>Email (read-only)</Label>
                  <input style={readStyle} value={user?.email} readOnly />
                </div>
                <div>
                  <Label>Barangay (read-only)</Label>
                  <input style={readStyle} value={user?.barangay || 'All Barangays'} readOnly />
                </div>
                <Btn variant="teal" onClick={saveProfile} icon="💾">Save Changes</Btn>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                {[
                  ['User ID',   user?.id,                               false],
                  ['Full Name', user?.name,                             true],
                  ['Role',      ROLE_LABELS[user?.role] || user?.role,  false],
                  ['Email',     user?.email,                            false],
                  ['Contact',   user?.contact || '—',                   false],
                  ['Barangay',  user?.barangay || 'All Barangays (Admin)', false],
                ].map(([label, value, bold]) => (
                  <InfoRow key={label} label={label} value={value} bold={bold} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Farm Land Info */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderTop: '3px solid var(--earth-400)', borderRadius: 8, overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '13px 20px', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)',
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: 6, background: 'var(--earth-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13
            }}>🌾</div>
            <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13, color: 'var(--sand-900)' }}>Farm Land Info</div>
          </div>

          <div style={{ padding: '18px 20px' }}>
            {editing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <Label>Farm Location</Label>
                  <input style={iStyle} value={form.farmLocation} onChange={set('farmLocation')}
                    placeholder="e.g. Sitio Mapalad, near the creek"
                    onFocus={e => e.target.style.borderColor = 'var(--earth-400)'}
                    onBlur={e  => e.target.style.borderColor = 'var(--border)'} />
                </div>
                <div>
                  <Label>Farm Size</Label>
                  <input style={iStyle} value={form.farmSize} onChange={set('farmSize')}
                    placeholder="e.g. 1.5 hectares"
                    onFocus={e => e.target.style.borderColor = 'var(--earth-400)'}
                    onBlur={e  => e.target.style.borderColor = 'var(--border)'} />
                </div>
                <div style={{
                  padding: '10px 13px', background: 'var(--earth-50)',
                  border: '1px solid var(--earth-100)', borderRadius: 7
                }}>
                  <div style={{ fontSize: 11, color: 'var(--earth-700)', fontFamily: 'var(--font-m)', lineHeight: 1.6 }}>
                    Save in Account Info section to apply changes.
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <div style={{ paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                  <Label>Farm Location</Label>
                  <div style={{ fontSize: 13, color: 'var(--sand-800)', lineHeight: 1.5 }}>
                    {user?.farmLocation
                      ? <span>📍 {user.farmLocation}</span>
                      : <span style={{ fontStyle: 'italic', color: 'var(--sand-400)' }}>Not specified</span>
                    }
                  </div>
                </div>
                <div style={{ paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                  <Label>Farm Size</Label>
                  <div style={{ fontSize: 13, color: 'var(--sand-800)', lineHeight: 1.5 }}>
                    {user?.farmSize
                      ? <span>🗺️ {user.farmSize}</span>
                      : <span style={{ fontStyle: 'italic', color: 'var(--sand-400)' }}>Not specified</span>
                    }
                  </div>
                </div>
                <div style={{ paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                  <Label>Assigned Barangay</Label>
                  <div style={{ fontSize: 13, color: 'var(--sand-800)', lineHeight: 1.5 }}>
                    📍 {user?.barangay || '—'}
                  </div>
                </div>
                <div style={{
                  padding: '12px 14px', background: 'var(--earth-50)',
                  border: '1px solid var(--earth-100)', borderRadius: 8,
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>🌾</span>
                  <div style={{ fontSize: 11, color: 'var(--earth-700)', lineHeight: 1.65, fontFamily: 'var(--font-m)' }}>
                    Keep your farm location up to date so admins can manage land records per barangay.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Change Password */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderTop: '3px solid var(--terra-400)', borderRadius: 8, overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '13px 20px', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)',
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: 6, background: 'var(--terra-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13
            }}>🔒</div>
            <div style={{ fontFamily: 'var(--font-d)', fontWeight: 800, fontSize: 13, color: 'var(--sand-900)' }}>Change Password</div>
          </div>

          <div style={{ padding: '18px 20px' }}>
            {pwErr && (
              <div style={{
                background: 'var(--terra-100)', borderLeft: '3px solid var(--terra-400)',
                padding: '9px 13px', fontSize: 12, color: 'var(--terra-700)',
                marginBottom: 14, borderRadius: '0 6px 6px 0', lineHeight: 1.5
              }}>{pwErr}</div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                ['Current Password', 'current'],
                ['New Password', 'next'],
                ['Confirm New Password', 'confirm']
              ].map(([label, key]) => (
                <div key={key}>
                  <Label>{label}</Label>
                  <input type="password" placeholder="••••••••" style={iStyle} value={pwForm[key]} onChange={setPw(key)}
                    onFocus={e => e.target.style.borderColor = 'var(--terra-400)'}
                    onBlur={e  => e.target.style.borderColor = 'var(--border)'} />
                </div>
              ))}
              <Btn variant="primary" onClick={savePassword} icon="🔒">Update Password</Btn>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
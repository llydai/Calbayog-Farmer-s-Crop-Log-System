import { useState, useRef } from 'react';
import { Btn, useToast } from '../../components/UIComponents';
import { CROPS } from '../../data/constants';
import { emojiFor } from '../../utils/helpers';

/* ─── Styles ─── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');

  @keyframes fadeUp   { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:none } }
  @keyframes scaleIn  { from { opacity:0; transform:scale(.88) }        to { opacity:1; transform:none } }
  @keyframes pulse    { 0%,100%{transform:scale(1)} 50%{transform:scale(1.06)} }
  @keyframes modalIn  { from { opacity:0; transform:scale(.93) translateY(12px) } to { opacity:1; transform:none } }
  @keyframes overlayIn{ from { opacity:0 } to { opacity:1 } }

  .entry-root * { box-sizing:border-box; }

  .crop-tile {
    padding:16px 8px;
    text-align:center;
    cursor:pointer;
    border:2px solid #e2e8f0;
    background:#fff;
    border-radius:14px;
    transition:all .18s cubic-bezier(.34,1.56,.64,1);
    user-select:none;
    position:relative;
    overflow:hidden;
  }
  .crop-tile:hover {
    border-color:#5a9e5a;
    background:#f0faf0;
    transform:translateY(-3px);
    box-shadow:0 6px 20px rgba(53,122,53,.18);
  }
  .crop-tile.selected {
    border-color:#357a35;
    background:linear-gradient(145deg,#f0faf0,#e6f5e6);
    box-shadow:0 6px 20px rgba(53,122,53,.22);
    transform:translateY(-2px);
  }
  .crop-tile.add-new-tile {
    border:2px dashed #c8e0c8;
    background:linear-gradient(145deg,#fafffe,#f0faf5);
  }
  .crop-tile.add-new-tile:hover {
    border-color:#357a35;
    background:linear-gradient(145deg,#f0faf0,#e8f7e8);
    transform:translateY(-3px);
    box-shadow:0 6px 20px rgba(53,122,53,.14);
  }
  .crop-tile.custom-tile {
    border:2px solid #a8d4a8;
    background:linear-gradient(145deg,#f4fbf4,#ebf7eb);
  }
  .crop-tile.custom-tile.selected {
    border-color:#357a35;
    box-shadow:0 6px 20px rgba(53,122,53,.22);
    transform:translateY(-2px);
  }

  .field-input {
    width:100%;
    padding:11px 14px;
    border:1.5px solid #e2e8f0;
    border-radius:10px;
    font-size:13px;
    font-family:'DM Sans',sans-serif;
    color:#1a2e1a;
    background:#fff;
    outline:none;
    transition:border-color .18s,box-shadow .18s;
  }
  .field-input:focus {
    border-color:#5a9e5a;
    box-shadow:0 0 0 3px rgba(90,158,90,.12);
  }

  .save-btn {
    width:100%;
    padding:15px;
    background:linear-gradient(135deg,#2d7a2d,#4a9e4a);
    color:#fff;
    border:none;
    border-radius:12px;
    font-size:15px;
    font-family:'DM Sans',sans-serif;
    font-weight:700;
    cursor:pointer;
    transition:opacity .15s,transform .12s,box-shadow .15s;
    box-shadow:0 6px 20px rgba(53,122,53,.32);
    display:flex;
    align-items:center;
    justify-content:center;
    gap:9px;
  }
  .save-btn:hover:not(:disabled) { opacity:.91; transform:translateY(-1px); box-shadow:0 8px 28px rgba(53,122,53,.38); }
  .save-btn:active:not(:disabled){ transform:translateY(0); }
  .save-btn:disabled { background:#c8dfc8; box-shadow:none; cursor:not-allowed; }

  .cancel-btn {
    width:100%;
    padding:12px;
    background:transparent;
    color:#6b7c6b;
    border:1.5px solid #e2e8f0;
    border-radius:12px;
    font-size:13px;
    font-family:'DM Sans',sans-serif;
    font-weight:500;
    cursor:pointer;
    transition:border-color .15s,color .15s,background .15s;
  }
  .cancel-btn:hover { border-color:#94a394; color:#1a2e1a; background:#f8faf8; }

  .modal-overlay {
    position:fixed; inset:0;
    background:rgba(10,20,10,.55);
    backdrop-filter:blur(4px);
    z-index:1000;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:20px;
    animation:overlayIn .2s both;
  }
  .modal-box {
    background:#fff;
    border-radius:22px;
    width:100%;
    max-width:480px;
    box-shadow:0 24px 80px rgba(0,0,0,.18), 0 4px 16px rgba(0,0,0,.08);
    overflow:hidden;
    animation:modalIn .28s cubic-bezier(.34,1.4,.64,1) both;
  }

  .img-drop-zone {
    border:2px dashed #c8e0c8;
    border-radius:14px;
    background:#f8fdf8;
    cursor:pointer;
    transition:border-color .18s, background .18s;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:10px;
    padding:32px 20px;
    text-align:center;
    position:relative;
    overflow:hidden;
  }
  .img-drop-zone:hover, .img-drop-zone.drag-over {
    border-color:#357a35;
    background:#f0faf0;
  }
  .img-drop-zone input[type=file] {
    position:absolute; inset:0; opacity:0; cursor:pointer; width:100%; height:100%;
  }

  .modal-input {
    width:100%;
    padding:11px 14px;
    border:1.5px solid #e2e8f0;
    border-radius:10px;
    font-size:13px;
    font-family:'DM Sans',sans-serif;
    color:#1a2e1a;
    background:#fff;
    outline:none;
    transition:border-color .18s,box-shadow .18s;
  }
  .modal-input:focus {
    border-color:#5a9e5a;
    box-shadow:0 0 0 3px rgba(90,158,90,.12);
  }

  .add-btn {
    padding:12px 24px;
    background:linear-gradient(135deg,#2d7a2d,#4a9e4a);
    color:#fff;
    border:none;
    border-radius:10px;
    font-size:13px;
    font-family:'DM Sans',sans-serif;
    font-weight:700;
    cursor:pointer;
    transition:opacity .15s,transform .12s;
    box-shadow:0 4px 14px rgba(53,122,53,.28);
    display:flex; align-items:center; gap:7px;
  }
  .add-btn:hover { opacity:.88; transform:translateY(-1px); }
  .add-btn:disabled { background:#c8dfc8; box-shadow:none; cursor:not-allowed; transform:none; opacity:1; }

  .progress-ring__circle { transition:stroke-dashoffset .5s cubic-bezier(.4,0,.2,1); transform-origin:50% 50%; }

  .custom-badge {
    position:absolute; top:6px; right:6px;
    background:#357a35; color:#fff;
    font-size:8px; font-weight:700; font-family:'DM Sans',sans-serif;
    padding:2px 6px; border-radius:20px;
    text-transform:uppercase; letter-spacing:.06em;
  }
`;

function injectStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('entry-page-styles')) {
    const s = document.createElement('style');
    s.id = 'entry-page-styles';
    s.textContent = STYLES;
    document.head.appendChild(s);
  }
}

const Label = ({ children, required }) => (
  <div style={{
    fontSize: 11, fontWeight: 700, color: '#6b7c6b',
    marginBottom: 7, letterSpacing: '.07em',
    textTransform: 'uppercase', fontFamily: "'DM Sans',sans-serif",
  }}>
    {children}
    {required && <span style={{ color: '#d9534f', marginLeft: 3 }}>*</span>}
  </div>
);

const StatCard = ({ icon, label, value, isImage }) => (
  <div style={{
    background: 'rgba(255,255,255,.08)',
    border: '1px solid rgba(255,255,255,.12)',
    borderRadius: 12, padding: '12px 14px',
    display: 'flex', alignItems: 'center', gap: 12,
    backdropFilter: 'blur(6px)',
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: 10,
      background: 'rgba(255,255,255,.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 17, flexShrink: 0, overflow: 'hidden',
    }}>
      {isImage
        ? <img src={icon} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }} />
        : icon}
    </div>
    <div>
      <div style={{ fontSize: 9, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600, color: '#fff', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value || '—'}</div>
    </div>
  </div>
);

function daysUntil(planted, harvest) {
  if (!planted || !harvest) return null;
  const d = Math.round((new Date(harvest) - new Date(planted)) / 86400000);
  return d > 0 ? d : null;
}

function ProgressRing({ pct, size = 88, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={stroke} />
      <circle className="progress-ring__circle" cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="#7ede7e" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset} />
    </svg>
  );
}

/* ══════════════════════════════════════════════
   ADD CUSTOM CROP MODAL
══════════════════════════════════════════════ */
function AddCropModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('');
  const [imgSrc, setImgSrc] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please upload a valid image file.'); return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5MB.'); return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = e => setImgSrc(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const submit = () => {
    if (!name.trim()) { setError('Crop name is required.'); return; }
    onAdd({ name: name.trim(), emoji: emoji.trim() || null, image: imgSrc });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg,#1a4a1a,#2d7a2d)',
          padding: '24px 28px 20px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -24, right: -24, width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, color: '#fff', marginBottom: 3 }}>Add Custom Crop</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', fontFamily: "'DM Sans',sans-serif" }}>
                Can't find your crop? Add it with a photo.
              </div>
            </div>
            <button onClick={onClose} style={{
              width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.12)',
              border: '1px solid rgba(255,255,255,.2)', color: '#fff', cursor: 'pointer',
              fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'DM Sans',sans-serif", transition: 'background .15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.12)'}
            >✕</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>

          {/* Image upload */}
          <div>
            <Label>Plant Photo</Label>
            {imgSrc ? (
              <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '2px solid #a8d4a8' }}>
                <img src={imgSrc} alt="crop preview" style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,.5) 0%, transparent 50%)',
                  display: 'flex', alignItems: 'flex-end', padding: '14px 16px',
                }}>
                  <span style={{ fontSize: 12, color: '#fff', fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>✓ Photo uploaded</span>
                </div>
                <button onClick={() => setImgSrc(null)} style={{
                  position: 'absolute', top: 10, right: 10,
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'rgba(0,0,0,.55)', border: 'none',
                  color: '#fff', cursor: 'pointer', fontSize: 13,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backdropFilter: 'blur(4px)',
                }}>✕</button>
              </div>
            ) : (
              <div
                className={`img-drop-zone${dragOver ? ' drag-over' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <input type="file" accept="image/*" onChange={e => handleFile(e.target.files[0])} />
                <div style={{ fontSize: 36, pointerEvents: 'none' }}>📸</div>
                <div style={{ pointerEvents: 'none' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#357a35', fontFamily: "'DM Sans',sans-serif", marginBottom: 4 }}>
                    Drop photo here or click to browse
                  </div>
                  <div style={{ fontSize: 11, color: '#94a394', fontFamily: "'DM Sans',sans-serif" }}>
                    JPG, PNG, WEBP — max 5MB
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Name + Emoji row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: 12 }}>
            <div>
              <Label required>Crop Name</Label>
              <input
                className="modal-input"
                placeholder="e.g. Sweet Potato"
                value={name}
                onChange={e => { setName(e.target.value); setError(''); }}
              />
            </div>
            <div>
              <Label>Emoji</Label>
              <input
                className="modal-input"
                placeholder="🥔"
                value={emoji}
                onChange={e => setEmoji(e.target.value)}
                style={{ textAlign: 'center', fontSize: 20 }}
              />
            </div>
          </div>

          {error && (
            <div style={{
              background: '#fff5f5', border: '1px solid #f5c6c6',
              borderRadius: 9, padding: '10px 14px',
              fontSize: 12, color: '#c0392b', fontFamily: "'DM Sans',sans-serif",
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span>⚠️</span> {error}
            </div>
          )}

          {/* Live preview strip */}
          {(name || imgSrc || emoji) && (
            <div style={{
              background: 'linear-gradient(135deg,#f4fbf4,#ebf7eb)',
              border: '1px solid #c8e0c8', borderRadius: 12,
              padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: 14,
              animation: 'fadeUp .2s both',
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12,
                background: '#e8f5e8', border: '2px solid #a8d4a8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                overflow: 'hidden', flexShrink: 0,
              }}>
                {imgSrc
                  ? <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{ fontSize: 26 }}>{emoji || '🌿'}</span>}
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#6b7c6b', fontFamily: "'DM Sans',sans-serif", marginBottom: 2 }}>Preview</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1a2e1a', fontFamily: "'DM Sans',sans-serif" }}>
                  {name || 'Custom Crop'}
                </div>
                <div style={{ fontSize: 10, color: '#5a9e5a', fontFamily: "'DM Sans',sans-serif", marginTop: 2 }}>Custom · Added by you</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '0 28px 24px', display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button className="cancel-btn" style={{ width: 'auto', padding: '11px 20px' }} onClick={onClose}>Cancel</button>
          <button className="add-btn" onClick={submit} disabled={!name.trim()}>
            <span style={{ fontSize: 15 }}>✚</span> Add Crop
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function UserAddEntryPage({ user, onAdd, onNav }) {
  injectStyles();

  const [form, setForm] = useState({
    crop: '', farmer: user.name, barangay: user.barangay,
    planted: '', expectedHarvest: '', notes: '',
  });
  const [customCrops, setCustomCrops] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const fields = [form.crop, form.farmer, form.planted, form.expectedHarvest];
  const filled = fields.filter(Boolean).length;
  const pct = Math.round((filled / fields.length) * 100);
  const days = daysUntil(form.planted, form.expectedHarvest);

  const selectedCustom = customCrops.find(c => c.name === form.crop);
  const cropIcon = selectedCustom?.image || selectedCustom?.emoji || (form.crop ? emojiFor(form.crop) : '🌿');
  const cropIsImage = !!(selectedCustom?.image);

  const handleAddCustomCrop = (crop) => {
    setCustomCrops(prev => [...prev, crop]);
    setForm(p => ({ ...p, crop: crop.name }));
    toast({ title: `"${crop.name}" added!`, sub: 'Custom crop saved to this session.', type: 'success' });
  };

  const save = async () => {
    if (!form.crop || !form.farmer || !form.planted || !form.expectedHarvest) {
      toast({ title: 'Please fill all required fields', type: 'error' }); return;
    }
    if (new Date(form.expectedHarvest) <= new Date(form.planted)) {
      toast({ title: 'Harvest date must be after planting date', type: 'error' }); return;
    }
    setSaving(true);
    try {
      const id = await onAdd({ ...form });
      setSuccess(id);
      toast({ title: 'Crop entry saved!', sub: `${form.crop} — ${id}`, type: 'success' });
    } catch (err) {
      toast({ title: 'Failed to save entry', sub: err.message, type: 'error' });
    } finally { setSaving(false); }
  };

  /* ── SUCCESS ── */
  if (success) return (
    <div className="entry-root" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - var(--topbar-h) - 48px)', padding: '40px 20px',
      background: '#f4f7f4', animation: 'fadeUp .45s both',
    }}>
      <div style={{
        textAlign: 'center', maxWidth: 460, width: '100%',
        background: '#fff', borderRadius: 24, padding: '60px 48px',
        boxShadow: '0 20px 64px rgba(53,122,53,.12)', border: '1px solid #e8f0e8',
      }}>
        <div style={{
          width: 96, height: 96, borderRadius: '50%',
          background: 'linear-gradient(135deg,#e6f5e6,#c8e8c8)',
          border: '3px solid #a8d4a8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 46, margin: '0 auto 32px',
          animation: 'scaleIn .5s cubic-bezier(.34,1.56,.64,1) both',
        }}>✅</div>
        <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 30, fontWeight: 400, marginBottom: 10, color: '#1a2e1a' }}>Entry Saved!</h2>
        <p style={{ fontSize: 13, color: '#6b7c6b', marginBottom: 6, fontFamily: "'DM Sans',sans-serif" }}>
          Record ID: <span style={{ fontFamily: "'JetBrains Mono',monospace", color: '#357a35', fontWeight: 600 }}>{success}</span>
        </p>
        <p style={{ fontSize: 13, color: '#6b7c6b', marginBottom: 44, fontFamily: "'DM Sans',sans-serif" }}>
          {form.crop} has been logged for Brgy. {form.barangay}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Btn variant="secondary" onClick={() => {
            setSuccess(null);
            setForm({ crop: '', farmer: user.name, barangay: user.barangay, planted: '', expectedHarvest: '', notes: '' });
          }}>Add Another</Btn>
          <Btn variant="primary" onClick={() => onNav('user-croplog')}>View My Log →</Btn>
        </div>
      </div>
    </div>
  );

  /* ── MAIN ── */
  return (
    <div className="entry-root" style={{
      minHeight: 'calc(100vh - var(--topbar-h))',
      background: '#f4f7f4', padding: '24px 20px 48px',
      animation: 'fadeUp .35s both', fontFamily: "'DM Sans',sans-serif",
    }}>
      {showModal && <AddCropModal onClose={() => setShowModal(false)} onAdd={handleAddCustomCrop} />}

      {/* Page heading */}
      <div style={{ maxWidth: 1200, margin: '0 auto 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 28, fontWeight: 400, color: '#1a2e1a', margin: 0, letterSpacing: '-.02em' }}>New Crop Entry</h1>
          <p style={{ fontSize: 13, color: '#6b7c6b', margin: '4px 0 0' }}>
            Logging for <strong style={{ color: '#357a35' }}>Brgy. {user.barangay}</strong>
          </p>
        </div>
        <button className="cancel-btn" style={{ width: 'auto', padding: '9px 20px' }} onClick={() => onNav('user-croplog')}>
          ← Back to Log
        </button>
      </div>

      {/* Two-column layout */}
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>

        {/* ═══ LEFT ═══ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Crop Picker */}
          <section style={{ background: '#fff', borderRadius: 18, border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,.05)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid #f0f5f0', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>🌾</span>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: '#1a2e1a' }}>Select Crop Type</div>
              <span style={{ color: '#d9534f', fontSize: 14 }}>*</span>
              {form.crop && (
                <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: '#357a35', background: '#f0faf0', border: '1px solid #a8d4a8', borderRadius: 20, padding: '3px 12px' }}>
                  ✓ {!cropIsImage && (selectedCustom?.emoji || emojiFor(form.crop))} {form.crop}
                </span>
              )}
            </div>

            <div style={{ padding: '20px 24px' }}>
              {customCrops.length > 0 && (
                <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#5a9e5a', textTransform: 'uppercase', letterSpacing: '.07em', whiteSpace: 'nowrap' }}>
                    Your custom crops ({customCrops.length})
                  </span>
                  <div style={{ flex: 1, height: 1, background: '#e8f5e8' }} />
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 10 }}>

                {/* Standard crops */}
                {CROPS.map(c => (
                  <div key={c} className={`crop-tile${form.crop === c ? ' selected' : ''}`}
                    onClick={() => setForm(p => ({ ...p, crop: c }))}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{emojiFor(c)}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: form.crop === c ? '#357a35' : '#4a5c4a', lineHeight: 1.3 }}>{c}</div>
                  </div>
                ))}

                {/* Custom crops */}
                {customCrops.map(c => (
                  <div key={c.name} className={`crop-tile custom-tile${form.crop === c.name ? ' selected' : ''}`}
                    onClick={() => setForm(p => ({ ...p, crop: c.name }))}>
                    <div className="custom-badge">Custom</div>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10,
                      margin: '0 auto 8px', overflow: 'hidden',
                      background: '#e8f5e8', border: '1.5px solid #a8d4a8',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {c.image
                        ? <img src={c.image} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        : <span style={{ fontSize: 24 }}>{c.emoji || '🌿'}</span>}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: form.crop === c.name ? '#357a35' : '#4a5c4a', lineHeight: 1.3 }}>{c.name}</div>
                  </div>
                ))}

                {/* ✚ Add new tile */}
                <div className="crop-tile add-new-tile" onClick={() => setShowModal(true)}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#e8f5e8,#d0ebd0)',
                    border: '2px dashed #a8d4a8',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, margin: '0 auto 8px', color: '#357a35',
                  }}>✚</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#357a35', lineHeight: 1.3 }}>Add Crop</div>
                  <div style={{ fontSize: 9, color: '#94a394', marginTop: 3, lineHeight: 1.3 }}>+ photo</div>
                </div>

              </div>
            </div>
          </section>

          {/* Entry Details */}
          <section style={{ background: '#fff', borderRadius: 18, border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,.05)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid #f0f5f0', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>📋</span>
              <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: '#1a2e1a' }}>Entry Details</div>
            </div>
            <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <Label required>Farmer Name</Label>
                  <input className="field-input" value={form.farmer} onChange={set('farmer')} />
                </div>
                <div>
                  <Label>Barangay</Label>
                  <div style={{ padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 10, fontSize: 13, background: '#f8faf8', color: '#4a5c4a', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                    <span>📍</span> {user.barangay}
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <Label required>Date Planted</Label>
                  <input type="date" className="field-input" value={form.planted} onChange={set('planted')} />
                </div>
                <div>
                  <Label required>Expected Harvest</Label>
                  <input type="date" className="field-input" value={form.expectedHarvest} onChange={set('expectedHarvest')} />
                </div>
              </div>
              <div>
                <Label>Notes (optional)</Label>
                <textarea className="field-input" style={{ resize: 'vertical', minHeight: 110, lineHeight: 1.65 }}
                  value={form.notes} onChange={set('notes')} placeholder="Variety, methods, field observations…" />
              </div>
            </div>
          </section>

          {/* Tips */}
          <div style={{ background: 'linear-gradient(135deg,#f0faf0,#e8f5e8)', border: '1px solid #c8e0c8', borderRadius: 14, padding: '16px 22px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>💡</span>
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
              {[
                "Can't find your crop? Use the ✚ Add Crop tile.",
                'Harvest date must be after planting date.',
                'Add notes for variety, method, or observations.',
              ].map((tip, i) => (
                <div key={i} style={{ fontSize: 12, color: '#357a35', display: 'flex', alignItems: 'flex-start', gap: 6, lineHeight: 1.5 }}>
                  <span style={{ color: '#5a9e5a', fontWeight: 700 }}>•</span><span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ RIGHT ═══ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 24 }}>
          <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 12px 40px rgba(45,122,53,.22), 0 4px 12px rgba(0,0,0,.08)' }}>

            {/* Dark header */}
            <div style={{ background: 'linear-gradient(160deg,#1a4a1a 0%,#2d7a2d 55%,#3a9a3a 100%)', padding: '28px 24px 24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }} />
              <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,.04)' }} />

              {/* Crop display */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 18, overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: form.crop ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.06)',
                  border: '2px solid rgba(255,255,255,.15)', fontSize: 44,
                  filter: form.crop ? 'none' : 'opacity(.35)', transition: 'filter .3s',
                  animation: form.crop ? 'scaleIn .3s cubic-bezier(.34,1.56,.64,1) both' : 'none',
                }}>
                  {cropIsImage
                    ? <img src={cropIcon} alt={form.crop} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : cropIcon}
                </div>
              </div>

              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 20, color: '#fff', marginBottom: 4 }}>
                  {form.crop || 'No crop selected'}
                </div>
                {selectedCustom && (
                  <span style={{ fontSize: 10, background: 'rgba(126,222,126,.2)', border: '1px solid rgba(126,222,126,.3)', color: '#7ede7e', borderRadius: 20, padding: '2px 10px', fontWeight: 700, letterSpacing: '.07em' }}>
                    CUSTOM CROP
                  </span>
                )}
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', marginTop: 4 }}>
                  {user.barangay} · {form.farmer || user.name}
                </div>
              </div>

              {/* Progress */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(0,0,0,.15)', borderRadius: 14, padding: '14px 18px' }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <ProgressRing pct={pct} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 15, color: '#fff' }}>{pct}%</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,.55)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 3 }}>Form Complete</div>
                  <div style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{filled} of {fields.length} required fields</div>
                  <div style={{ marginTop: 6, height: 4, borderRadius: 4, background: 'rgba(255,255,255,.15)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: '#7ede7e', borderRadius: 4, transition: 'width .4s ease' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ background: '#1e3a1e', padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <StatCard
                icon={cropIsImage ? cropIcon : (selectedCustom?.emoji || (form.crop ? emojiFor(form.crop) : '🌿'))}
                label="Crop" value={form.crop || '—'} isImage={cropIsImage}
              />
              <StatCard icon="👤" label="Farmer" value={form.farmer} />
              <StatCard icon="🌱" label="Date Planted" value={form.planted || '—'} />
              <StatCard icon="🌾" label="Expected Harvest" value={form.expectedHarvest || '—'} />

              {days && (
                <div style={{ background: 'linear-gradient(135deg,rgba(126,222,126,.15),rgba(90,158,90,.1))', border: '1px solid rgba(126,222,126,.25)', borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, animation: 'fadeUp .35s both' }}>
                  <div style={{ fontSize: 28, flexShrink: 0, animation: 'pulse 2.5s ease-in-out infinite' }}>⏳</div>
                  <div>
                    <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 22, color: '#7ede7e', lineHeight: 1 }}>{days} days</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', marginTop: 3 }}>until expected harvest</div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div style={{ background: '#fff', padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="save-btn" onClick={save} disabled={saving}>
                <span style={{ fontSize: 17 }}>💾</span>
                {saving ? 'Saving…' : 'Save Entry'}
              </button>
              <button className="cancel-btn" onClick={() => onNav('user-croplog')}>Cancel</button>
            </div>
          </div>

          {/* Season guide */}
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '18px 20px', boxShadow: '0 2px 10px rgba(0,0,0,.04)' }}>
            <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 15, color: '#1a2e1a', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>📅</span> Season Guide
            </div>
            {[
              { crop: 'Rice', window: 'Jun – Aug / Nov – Jan', color: '#e8f4e8' },
              { crop: 'Corn', window: 'Mar – May / Sep – Nov', color: '#fef9e8' },
              { crop: 'Vegetables', window: 'Oct – Feb (cool season)', color: '#e8f0fe' },
              { crop: 'Banana', window: 'Year-round', color: '#fff8e8' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 9, background: s.color, marginBottom: i < 3 ? 6 : 0 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#5a9e5a', flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: '#1a2e1a' }}>{s.crop}</div>
                <div style={{ fontSize: 11, color: '#6b7c6b' }}>{s.window}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
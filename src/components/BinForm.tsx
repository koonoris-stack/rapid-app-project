"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Save, MapPin, ChevronLeft, Trash2 } from 'lucide-react';

interface BinFormProps {
  mode: 'add' | 'edit';
  initialData?: {
    id?: number;
    type: string;
    lat: string;
    lng: string;
    title: string;
    description: string;
  };
}

interface MapPickerProps { initialLat: number; initialLng: number; onSelect: (lat: number, lng: number) => void; }
const MapPicker = dynamic<MapPickerProps>(() => import('@/components/MapPicker'), { ssr: false });

const BIN_TYPES = [
  { value: 'green',  label: '🟢 ขยะเปียก / อินทรีย์',  color: '#22c55e', bg: 'rgba(34,197,94,0.15)'  },
  { value: 'yellow', label: '🟡 รีไซเคิล / พลาสติก',    color: '#eab308', bg: 'rgba(234,179,8,0.15)'  },
  { value: 'blue',   label: '🔵 ขยะทั่วไป',              color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
  { value: 'red',    label: '🔴 ขยะอันตราย',             color: '#ef4444', bg: 'rgba(239,68,68,0.15)'  },
];

export default function BinForm({ mode, initialData }: BinFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    type: initialData?.type || 'green',
    lat: initialData?.lat || '',
    lng: initialData?.lng || '',
    title: initialData?.title || '',
    description: initialData?.description || '',
  });
  const [showMap, setShowMap] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Auth guard for add mode (edit mode guards in the edit page)
  useEffect(() => {
    if (mode === 'add') {
      try {
        const raw = localStorage.getItem('user');
        if (!raw) { router.replace('/login'); return; }
        const user = JSON.parse(raw);
        if (user.role !== 'admin') router.replace('/map');
      } catch { router.replace('/login'); }
    }
  }, [mode, router]);

  const selectedType = BIN_TYPES.find(t => t.value === form.type) || BIN_TYPES[0];

  const handleSave = async () => {
    if (!form.title.trim()) { setError('กรุณากรอกชื่อถังขยะ'); return; }
    if (!form.lat || !form.lng) { setError('กรุณากรอกพิกัด lat / lng'); return; }
    const lat = parseFloat(form.lat);
    const lng = parseFloat(form.lng);
    if (isNaN(lat) || isNaN(lng)) { setError('พิกัดไม่ถูกต้อง'); return; }

    setSaving(true);
    setError('');
    try {
      const payload = { type: form.type, lat, lng, title: form.title.trim(), description: form.description.trim() };
      let res;
      if (mode === 'edit' && initialData?.id) {
        res = await fetch(`/api/bins/${initialData.id}`, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        });
      } else {
        res = await fetch('/api/bins', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        });
      }
      if (!res.ok) throw new Error('failed');
      router.push('/admin');
      router.refresh();
    } catch {
      setError('บันทึกไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setSaving(false);
    }
  };

  const s: Record<string, React.CSSProperties> = {
    page:    { minHeight: '100vh', background: '#090c10', color: '#fff', fontFamily: "'Inter','Noto Sans Thai',sans-serif", paddingBottom: 40 },
    header:  { background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 },
    back:    { background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 },
    body:    { maxWidth: 560, margin: '0 auto', padding: '24px 16px' },
    label:   { display: 'block', fontSize: 13, color: '#9ca3af', marginBottom: 7, fontWeight: 500 },
    input:   { width: '100%', background: '#1a2030', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '13px 16px', color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' as const },
    textarea:{ width: '100%', background: '#1a2030', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '13px 16px', color: '#fff', fontSize: 15, outline: 'none', resize: 'none' as const, boxSizing: 'border-box' as const },
    section: { marginBottom: 22 },
    grid2:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
    saveBtn: { width: '100%', background: '#22c55e', border: 'none', borderRadius: 14, padding: '15px 0', color: '#000', fontWeight: 800, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 },
    errBox:  { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '11px 14px', color: '#f87171', fontSize: 13, marginBottom: 16 },
    divider: { height: 1, background: 'rgba(255,255,255,0.07)', margin: '22px 0' },
  };

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.back} onClick={() => router.push('/admin')}>
          <ChevronLeft size={18} /> กลับ
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
            {mode === 'add' ? '➕ เพิ่มถังขยะใหม่' : '✏️ แก้ไขถังขยะ'}
          </h1>
          {mode === 'edit' && initialData?.title && (
            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{initialData.title}</div>
          )}
        </div>
      </div>

      <div style={s.body}>
        {/* Error */}
        {error && <div style={s.errBox}>⚠️ {error}</div>}

        {/* Type selector */}
        <div style={s.section}>
          <label style={s.label}>ประเภทถังขยะ *</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {BIN_TYPES.map(t => (
              <button
                key={t.value}
                id={`type-${t.value}`}
                onClick={() => setForm(f => ({ ...f, type: t.value }))}
                style={{
                  background: form.type === t.value ? t.bg : 'rgba(255,255,255,0.04)',
                  border: `2px solid ${form.type === t.value ? t.color : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: 12, padding: '13px 12px', color: form.type === t.value ? t.color : '#9ca3af',
                  cursor: 'pointer', fontSize: 14, fontWeight: form.type === t.value ? 700 : 400,
                  textAlign: 'left', transition: 'all 0.15s',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={s.divider} />

        {/* Title */}
        <div style={s.section}>
          <label style={s.label}>ชื่อถังขยะ *</label>
          <input
            id="bin-title"
            type="text"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            placeholder="เช่น ถังขยะหน้าตลาดวโรรส ชั้น 1"
            style={s.input}
          />
        </div>

        {/* Description */}
        <div style={s.section}>
          <label style={s.label}>รายละเอียดเพิ่มเติม</label>
          <textarea
            id="bin-description"
            rows={3}
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            placeholder="คำอธิบาย, สถานที่อ้างอิง, หมายเหตุ..."
            style={s.textarea}
          />
        </div>

        <div style={s.divider} />

        {/* Coordinates */}
        <div style={s.section}>
          <label style={s.label}>พิกัดตำแหน่ง *</label>
          <div style={s.grid2}>
            <div>
              <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 5 }}>Latitude (ละติจูด)</div>
              <input id="bin-lat" type="number" step="any" value={form.lat}
                onChange={e => setForm(f => ({ ...f, lat: e.target.value }))}
                placeholder="18.788"
                style={s.input}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 5 }}>Longitude (ลองจิจูด)</div>
              <input id="bin-lng" type="number" step="any" value={form.lng}
                onChange={e => setForm(f => ({ ...f, lng: e.target.value }))}
                placeholder="98.988"
                style={s.input}
              />
            </div>
          </div>

          {/* Coordinate hint */}
          {form.lat && form.lng && !isNaN(parseFloat(form.lat)) && !isNaN(parseFloat(form.lng)) && (
            <div style={{ marginTop: 8, fontSize: 12, color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={12} /> {parseFloat(form.lat).toFixed(5)}, {parseFloat(form.lng).toFixed(5)}
            </div>
          )}
        </div>

        {/* Map Picker toggle */}
        <button
          id="toggle-map-picker"
          onClick={() => setShowMap(v => !v)}
          style={{
            width: '100%', background: showMap ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.04)',
            border: `1.5px solid ${showMap ? '#22c55e50' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: 12, padding: '12px 16px', color: showMap ? '#22c55e' : '#9ca3af',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, fontSize: 14, fontWeight: 600, marginBottom: showMap ? 12 : 24, transition: 'all 0.2s'
          }}
        >
          <MapPin size={16} />
          {showMap ? 'ซ่อนแผนที่กำหนดพิกัดเอง (Manual)' : '📍 กำหนดพิกัดแบบ Manual (คลิกบนแผนที่)'}
        </button>

        {/* Leaflet map picker */}
        {showMap && (
          <div style={{ borderRadius: 16, overflow: 'hidden', height: 300, marginBottom: 24, border: '1px solid rgba(34,197,94,0.2)' }}>
            <MapPicker
              initialLat={form.lat && !isNaN(parseFloat(form.lat)) ? parseFloat(form.lat) : 13.736717}
              initialLng={form.lng && !isNaN(parseFloat(form.lng)) ? parseFloat(form.lng) : 100.523186}
              onSelect={(lat, lng) => setForm(f => ({ ...f, lat: lat.toFixed(6), lng: lng.toFixed(6) }))}
            />
          </div>
        )}

        {/* Selected type preview */}
        <div style={{
          background: selectedType.bg, border: `1px solid ${selectedType.color}30`,
          borderRadius: 12, padding: '12px 16px', marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 10
        }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: selectedType.color, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {form.title || '(ยังไม่ได้ใส่ชื่อ)'}
            </div>
            <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{selectedType.label}</div>
          </div>
          {form.lat && form.lng && (
            <div style={{ fontSize: 11, color: '#6b7280', flexShrink: 0 }}>
              📍 {parseFloat(form.lat || '0').toFixed(4)}, {parseFloat(form.lng || '0').toFixed(4)}
            </div>
          )}
        </div>

        {/* Save button */}
        <button
          id="save-bin-btn"
          onClick={handleSave}
          disabled={saving}
          style={{ ...s.saveBtn, opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}
        >
          <Save size={18} />
          {saving ? 'กำลังบันทึก...' : mode === 'add' ? 'เพิ่มถังขยะ' : 'บันทึกการแก้ไข'}
        </button>
      </div>
    </div>
  );
}

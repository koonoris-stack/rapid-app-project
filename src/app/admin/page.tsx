"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Plus, Pencil, Trash2, MapPin, ChevronLeft, AlertTriangle, Map, Users, BarChart3 } from 'lucide-react';

interface Bin {
  id: number;
  type: 'green' | 'yellow' | 'blue' | 'red';
  lat: number;
  lng: number;
  title: string;
  description: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [bins, setBins] = useState<Bin[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<Bin | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [lang, setLang] = useState<'th' | 'en'>('th');

  useEffect(() => {
    const initialLang = (localStorage.getItem('app-lang') as 'th' | 'en') || 'th';
    setLang(initialLang);
    const handleLangChange = () => {
      setLang((localStorage.getItem('app-lang') as 'th' | 'en') || 'th');
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  const TYPE_META: Record<string, { label: string; color: string; bg: string }> = {
    green:  { label: lang === 'th' ? '🟢 ขยะเปียก' : '🟢 Organic',   color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
    yellow: { label: lang === 'th' ? '🟡 รีไซเคิล' : '🟡 Recycle',   color: '#eab308', bg: 'rgba(234,179,8,0.12)' },
    blue:   { label: lang === 'th' ? '🔵 ทั่วไป' : '🔵 General',      color: '#3b82f6', bg: 'rgba(59,130,246,0.12)'},
    red:    { label: lang === 'th' ? '🔴 อันตราย' : '🔴 Hazard',     color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  };

  const t = {
    map: lang === 'th' ? 'แผนที่' : 'Map',
    manageBins: lang === 'th' ? 'จัดการถังขยะ' : 'Manage Bins',
    stats: lang === 'th' ? 'สถิติ' : 'Stats',
    users: lang === 'th' ? 'สมาชิก' : 'Users',
    add: lang === 'th' ? 'เพิ่ม' : 'Add',
    loading: lang === 'th' ? 'กำลังโหลด...' : 'Loading...',
    noBins: lang === 'th' ? 'ยังไม่มีถังขยะ' : 'No bins found',
    addPrompt: lang === 'th' ? 'กดปุ่ม "+ เพิ่ม" เพื่อเริ่มต้น' : 'Click "+ Add" to start',
    edit: lang === 'th' ? 'แก้ไข' : 'Edit',
    delete: lang === 'th' ? 'ลบ' : 'Delete',
    viewOnMap: lang === 'th' ? 'ดูบนแผนที่' : 'View on map',
    confirmDelete: lang === 'th' ? 'ยืนยันการลบ?' : 'Confirm Delete?',
    deleteWarning: lang === 'th' ? 'ข้อมูลจะถูกลบถาวร ไม่สามารถกู้คืนได้' : 'Data will be permanently deleted and cannot be recovered',
    cancel: lang === 'th' ? 'ยกเลิก' : 'Cancel',
    deleteNow: lang === 'th' ? 'ลบเลย' : 'Delete Now',
    delSuccess: lang === 'th' ? 'ลบถังขยะสำเร็จ ✓' : 'Bin deleted ✓',
    delFailed: lang === 'th' ? 'ลบไม่สำเร็จ' : 'Delete failed',
  };

  // Auth guard
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) { router.replace('/login'); return; }
      const user = JSON.parse(raw);
      if (user.role !== 'admin') { router.replace('/map'); return; }
    } catch { router.replace('/login'); }
  }, [router]);

  const fetchBins = useCallback(async () => {
    try {
      const res = await fetch('/api/bins');
      const data = await res.json();
      setBins(data.bins || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchBins(); }, [fetchBins]);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/bins/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setDeleteConfirm(null);
      await fetchBins();
      showToast(t.delSuccess);
    } catch {
      showToast(t.delFailed, false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)', fontFamily: "'Inter','Noto Sans Thai',sans-serif" }}>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 9999,
          background: toast.ok ? 'rgba(34,197,94,0.95)' : 'rgba(239,68,68,0.95)',
          color: '#fff', padding: '10px 24px', borderRadius: 12, fontSize: 14, fontWeight: 600,
          boxShadow: '0 4px 24px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'
        }}>{toast.msg}</div>
      )}

      {/* Header */}
      <div style={{ background: 'var(--bg-panel)', borderBottom: '1px solid var(--border-subtle)', padding: '16px 20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <button onClick={() => router.push('/map')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
          <ChevronLeft size={18} /> {t.map}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 auto', minWidth: '150px' }}>
          <Shield size={20} color="#22c55e" />
          <span style={{ fontWeight: 700, fontSize: 17 }}>{t.manageBins}</span>
          <span style={{ background: '#22c55e', color: '#000', fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 9999 }}>ADMIN</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link
            href="/admin/dashboard"
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(234,179,8,0.15)', color: '#facc15', borderRadius: 10, padding: '9px 16px', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}
          >
            <BarChart3 size={15} /> {t.stats}
          </Link>
          <Link
            href="/admin/users"
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(59,130,246,0.15)', color: '#60a5fa', borderRadius: 10, padding: '9px 16px', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}
          >
            <Users size={15} /> {t.users}
          </Link>
          <Link
            href="/admin/add"
            id="add-bin-btn"
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#22c55e', color: '#000', borderRadius: 10, padding: '9px 16px', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}
          >
            <Plus size={15} /> {t.add}
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 16px' }}>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10, marginBottom: 24 }}>
          {Object.entries(TYPE_META).map(([type, meta]) => (
            <div key={type} style={{ background: meta.bg, border: `1px solid ${meta.color}25`, borderRadius: 14, padding: '13px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{meta.label}</span>
              <span style={{ fontSize: 22, fontWeight: 800, color: meta.color }}>{bins.filter(b => b.type === type).length}</span>
            </div>
          ))}
        </div>

        {/* Bin list */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>{t.loading}</div>
        ) : bins.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 72, color: 'var(--text-muted)' }}>
            <MapPin size={44} style={{ marginBottom: 14, opacity: 0.35 }} />
            <div style={{ fontSize: 16, fontWeight: 600 }}>{t.noBins}</div>
            <div style={{ fontSize: 13, marginTop: 6, opacity: 0.7 }}>{t.addPrompt}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {bins.map(bin => {
              const meta = TYPE_META[bin.type];
              return (
                <div key={bin.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  {/* Color dot */}
                  <div style={{ width: 11, height: 11, borderRadius: '50%', background: meta.color, flexShrink: 0 }} />

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{bin.title}</div>
                    {bin.description && <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 1 }}>{bin.description}</div>}
                    <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 3 }}>
                      <span style={{ background: meta.bg, color: meta.color, padding: '1px 7px', borderRadius: 9999, fontSize: 11, marginRight: 6 }}>{meta.label}</span>
                      📍 {bin.lat.toFixed(4)}, {bin.lng.toFixed(4)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <Link
                      href={`/admin/edit/${bin.id}`}
                      id={`edit-${bin.id}`}
                      style={{ background: 'rgba(59,130,246,0.13)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: 9, padding: '6px 11px', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, textDecoration: 'none' }}
                    >
                      <Pencil size={12} /> {t.edit}
                    </Link>
                    <button
                      id={`delete-${bin.id}`}
                      onClick={() => setDeleteConfirm(bin)}
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 9, padding: '6px 11px', color: '#f87171', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600 }}
                    >
                      <Trash2 size={12} /> {t.delete}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View on map shortcut */}
        {bins.length > 0 && (
          <button
            onClick={() => router.push('/map')}
            style={{ width: '100%', marginTop: 20, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: '13px 0', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14 }}
          >
            <Map size={15} /> {t.viewOnMap}
          </button>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: 20, padding: '28px 24px', maxWidth: 340, width: '100%', textAlign: 'center' }}>
            <AlertTriangle size={36} color="#f87171" style={{ marginBottom: 12 }} />
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6, color: 'var(--text-main)' }}>{t.confirmDelete}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 6 }}>"{deleteConfirm.title}"</div>
            <div style={{ opacity: 0.6, fontSize: 12, marginBottom: 24 }}>{t.deleteWarning}</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: '12px 0', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 600 }}>{t.cancel}</button>
              <button id="confirm-delete-btn" onClick={() => handleDelete(deleteConfirm.id)} style={{ flex: 1, background: '#ef4444', border: 'none', borderRadius: 12, padding: '12px 0', color: '#fff', cursor: 'pointer', fontWeight: 700 }}>{t.deleteNow}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

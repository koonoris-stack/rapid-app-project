"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Trash2, Users, ChevronLeft, AlertTriangle } from 'lucide-react';

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<User | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  // Auth guard
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) { router.replace('/login'); return; }
      const user = JSON.parse(raw);
      if (user.role !== 'admin') { router.replace('/map'); return; }
    } catch { router.replace('/login'); }
  }, [router]);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setDeleteConfirm(null);
      await fetchUsers();
      showToast('ลบบัญชีผู้ใช้สำเร็จ ✓');
    } catch {
      showToast('ลบไม่สำเร็จ', false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#090c10', color: '#fff', fontFamily: "'Inter','Noto Sans Thai',sans-serif" }}>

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
      <div style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => router.push('/admin')} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
          <ChevronLeft size={18} /> กลับ
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <Users size={20} color="#3b82f6" />
          <span style={{ fontWeight: 700, fontSize: 17 }}>จัดการผู้ใช้งาน</span>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 16px' }}>

        {/* Stats */}
        <div style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: 14, padding: '13px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <span style={{ fontSize: 14, color: '#d1d5db', fontWeight: 600 }}>จำนวนผู้ใช้งานทั้งหมด</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#60a5fa' }}>{users.length}</span>
        </div>

        {/* User list */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>กำลังโหลด...</div>
        ) : users.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 72, color: '#4b5563' }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>ยังไม่มีผู้ใช้งาน</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {users.map(u => (
              <div key={u.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                
                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'flex', alignItems: 'center', gap: 8 }}>
                    {u.username}
                    {u.role === 'admin' && <span style={{ background: '#22c55e', color: '#000', fontSize: 10, fontWeight: 800, padding: '2px 6px', borderRadius: 9999 }}>ADMIN</span>}
                  </div>
                  <div style={{ color: '#9ca3af', fontSize: 12, marginTop: 2 }}>{u.email}</div>
                  <div style={{ color: '#4b5563', fontSize: 11, marginTop: 4 }}>
                    สมัครเมื่อ: {new Date(u.created_at).toLocaleDateString('th-TH')}
                  </div>
                </div>

                {/* Actions */}
                {u.role !== 'admin' && (
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button
                      onClick={() => setDeleteConfirm(u)}
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 9, padding: '8px 14px', color: '#f87171', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}
                    >
                      <Trash2 size={14} /> ลบบัญชี
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#141920', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '28px 24px', maxWidth: 340, width: '100%', textAlign: 'center' }}>
            <AlertTriangle size={36} color="#f87171" style={{ marginBottom: 12 }} />
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>ยืนยันลบบัญชี?</div>
            <div style={{ color: '#9ca3af', fontSize: 13, marginBottom: 6 }}>คุณกำลังจะลบ: {deleteConfirm.username}</div>
            <div style={{ color: '#6b7280', fontSize: 12, marginBottom: 24 }}>ข้อมูลและประวัติของผู้ใช้จะถูกลบถาวร ไม่สามารถกู้คืนได้</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 0', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>ยกเลิก</button>
              <button onClick={() => handleDelete(deleteConfirm.id)} style={{ flex: 1, background: '#ef4444', border: 'none', borderRadius: 12, padding: '12px 0', color: '#fff', cursor: 'pointer', fontWeight: 700 }}>ลบเลย</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

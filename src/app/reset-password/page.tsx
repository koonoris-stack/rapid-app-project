"use client";
import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChevronLeft, LockKeyhole } from 'lucide-react';
import SuccessPopup from '@/components/SuccessPopup';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const emailFromQuery = searchParams.get('email') || '';

  const [form, setForm] = useState({ otp: '', newPassword: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.newPassword !== form.confirm) {
      setError('รหัสผ่านใหม่ไม่ตรงกัน');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailFromQuery, otp: form.otp, newPassword: form.newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setShowSuccess(true);
    } catch (err: any) {
      setError(err.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <SuccessPopup
      visible={showSuccess}
      title="เปลี่ยนรหัสผ่านสำเร็จ! 🔒"
      message="รหัสผ่านของคุณได้รับการอัปเดตแล้ว
กำลังพาคุณกลับหน้าเข้าสู่ระบบ..."
      autoCloseDuration={2800}
      onClose={() => router.push('/login')}
    />
    <div className="flex flex-col min-h-screen font-sans px-6 py-8" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>
      <header className="flex items-center mb-12">
        <Link href="/forgot-password" className="p-2 -ml-2 hover:bg-gray-900 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col justify-center">
        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <LockKeyhole className="w-10 h-10 text-blue-400" />
        </div>
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--text-main)" }}>รีเซ็ตรหัสผ่าน</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            ใส่รหัส OTP ที่ส่งไปยัง{' '}
            <span style={{ color: "var(--theme-500)" }}>{emailFromQuery}</span>
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium pl-1" style={{ color: "var(--text-muted)" }}>รหัส OTP (6 หลัก)</label>
            <input
              type="text"
              required
              maxLength={6}
              inputMode="numeric"
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              placeholder="000000"
              className="w-full rounded-xl h-14 px-4 outline-none transition-colors text-center tracking-[12px] text-xl font-bold"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium pl-1" style={{ color: "var(--text-muted)" }}>รหัสผ่านใหม่</label>
            <input
              type="password"
              required
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              placeholder="••••••••"
              className="w-full rounded-xl h-14 px-4 outline-none transition-colors"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium pl-1" style={{ color: "var(--text-muted)" }}>ยืนยันรหัสผ่านใหม่</label>
            <input
              type="password"
              required
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              placeholder="••••••••"
              className="w-full rounded-xl h-14 px-4 outline-none transition-colors"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-green-500 hover:bg-green-600 disabled:opacity-50 rounded-xl text-white font-semibold text-lg mt-6 transition-colors shadow-lg shadow-green-500/20"
          >
            {loading ? 'กำลังรีเซ็ต...' : 'ยืนยันและรีเซ็ตรหัสผ่าน'}
          </button>
        </form>
      </main>
    </div>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-sans" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>กำลังโหลด...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

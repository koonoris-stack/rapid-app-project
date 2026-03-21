"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import SuccessPopup from '@/components/SuccessPopup';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      setShowSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "var(--bg-card)",
    border: "1px solid var(--border-subtle)",
    color: "var(--text-main)",
  };
  const focusIn = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "var(--theme-500)";
  };
  const focusOut = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "var(--border-subtle)";
  };

  return (
    <>
    <SuccessPopup
      visible={showSuccess}
      title="สมัครสมาชิกสำเร็จ! 🎉"
      message="ยินดีต้อนรับเข้าสู่ Near Me Garbage
กำลังพาคุณไปหน้าเข้าสู่ระบบ..."
      autoCloseDuration={2800}
      onClose={() => router.push('/login')}
    />
    <div className="min-h-dvh flex flex-col relative overflow-hidden" style={{ background: "var(--bg-main)" }}>

      {/* Hero gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(170deg, var(--bg-subtle) 0%, transparent 65%)" }}
      />
      <div
        className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(18,149,117,0.3) 0%, transparent 70%)", filter: "blur(8px)" }}
      />

      {/* Back */}
      <div className="relative z-10 px-4" style={{ paddingTop: "max(env(safe-area-inset-top, 0px), 16px)" }}>
        <Link href="/login" className="inline-flex items-center justify-center w-10 h-10 rounded-full active:scale-95 transition-transform"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
      </div>

      {/* Hero text */}
      <div className="relative z-10 flex flex-col items-center justify-center pt-4 pb-8 px-6 text-center">
        <AppLogo size={64} className="mb-4 drop-shadow-[0_0_24px_rgba(18,149,117,0.5)]" />
        <h1 className="text-[24px] font-bold mb-1" style={{ color: "var(--text-main)" }}>สร้างบัญชีใหม่</h1>
        <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>เริ่มต้นช่วยโลกแยกขยะไปกับเรา</p>
      </div>

      {/* Card panel */}
      <div
        className="relative z-10 flex-1 rounded-t-[32px] px-6 pt-7 flex flex-col"
        style={{
          background: "linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-main) 100%)",
          border: "1px solid var(--border-subtle)",
          borderBottom: "none",
        }}
      >
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-[13px] text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Username */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium pl-1" style={{ color: "var(--text-muted)" }}>Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              <input
                type="text" required
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="ชื่อผู้ใช้ของคุณ"
                className="w-full h-[52px] pl-11 pr-4 rounded-2xl text-[14px] outline-none transition-all"
                style={inputStyle} onFocus={focusIn} onBlur={focusOut}
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium pl-1" style={{ color: "var(--text-muted)" }}>Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              <input
                type="email" required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@gmail.com"
                className="w-full h-[52px] pl-11 pr-4 rounded-2xl text-[14px] outline-none transition-all"
                style={inputStyle} onFocus={focusIn} onBlur={focusOut}
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium pl-1" style={{ color: "var(--text-muted)" }}>รหัสผ่าน</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              <input
                type={showPwd ? "text" : "password"} required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full h-[52px] pl-11 pr-12 rounded-2xl text-[14px] outline-none transition-all"
                style={inputStyle} onFocus={focusIn} onBlur={focusOut}
              />
              <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors">
                {showPwd ? <EyeOff className="w-4 h-4 text-emerald-500" /> : <Eye className="w-4 h-4 text-gray-400" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-[54px] rounded-2xl font-semibold text-[16px] text-white disabled:opacity-50 active:scale-[0.98] transition-transform"
            style={{ background: "linear-gradient(135deg, #129575 0%, #0d7a61 100%)", boxShadow: "0 8px 32px rgba(18,149,117,0.3)" }}
          >
            {loading ? 'กำลังลงทะเบียน...' : 'ลงทะเบียน'}
          </button>
        </form>

        <p className="mt-6 text-center text-[13px]" style={{ color: "var(--text-muted)", paddingBottom: "max(env(safe-area-inset-bottom, 0px), 24px)" }}>
          มีบัญชีอยู่แล้ว?{' '}
          <Link href="/login" className="text-emerald-400 font-semibold">เข้าสู่ระบบ</Link>
        </p>
      </div>
    </div>
    </>
  );
}

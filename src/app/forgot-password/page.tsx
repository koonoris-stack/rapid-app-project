"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Mail } from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSent(true);
    } catch (err: any) {
      setError(err.message || 'ไม่สามารถส่ง OTP ได้');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col min-h-screen font-sans px-6 py-8 items-center justify-center text-center" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-2xl font-bold mb-3" style={{ color: "var(--text-main)" }}>ตรวจสอบ Gmail ของคุณ!</h1>
        <p className="mb-2" style={{ color: "var(--text-muted)" }}>เราได้ส่งรหัส OTP 6 หลักไปที่</p>
        <p className="font-semibold mb-8" style={{ color: "var(--theme-500)" }}>{email}</p>
        <Link
          href={`/reset-password?email=${encodeURIComponent(email)}`}
          className="w-full max-w-xs h-14 bg-green-500 hover:bg-green-600 rounded-xl text-white font-semibold text-lg flex items-center justify-center transition-colors"
        >
          ใส่รหัส OTP →
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen font-sans px-6 py-8" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>
      <header className="flex items-center mb-12">
        <Link href="/login" className="p-2 -ml-2 hover:bg-gray-900 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col justify-center">
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <Mail className="w-10 h-10 text-green-500" />
        </div>
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--text-main)" }}>ลืมรหัสผ่าน?</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>ระบบจะส่งรหัส OTP ไปยัง Gmail ของคุณ</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium pl-1" style={{ color: "var(--text-muted)" }}>Gmail ที่ใช้ลงทะเบียน</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full rounded-xl h-14 px-4 outline-none transition-colors"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-green-500 hover:bg-green-600 disabled:opacity-50 rounded-xl text-white font-semibold text-lg mt-6 transition-colors shadow-lg shadow-green-500/20"
          >
            {loading ? 'กำลังส่ง OTP...' : 'ส่ง OTP ไปยัง Gmail'}
          </button>
        </form>
      </main>
    </div>
  );
}

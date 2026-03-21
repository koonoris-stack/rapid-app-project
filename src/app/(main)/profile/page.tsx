"use client";
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Camera, Key, LogOut, User, ChevronRight, ChevronLeft, Globe } from 'lucide-react';
import BottomNav from '@/components/BottomNav';

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<any>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Change password state
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [pwdForm, setPwdForm] = useState({ current: '', newPwd: '', confirm: '' });
  const [pwdError, setPwdError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);

  // Theme state
  const [theme, setTheme] = useState('theme-dark');
  
  // Language state
  const [language, setLanguage] = useState<'th' | 'en'>('th');

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      router.push('/login');
      return;
    }
    const u = JSON.parse(stored);
    setUser(u);
    setAvatar(u.avatar || null);
    const currentTheme = localStorage.getItem('app-theme') || 'theme-dark';
    setTheme(currentTheme);
    const currentLang = (localStorage.getItem('app-lang') as 'th' | 'en') || 'th';
    setLanguage(currentLang);
  }, [router]);

  const changeTheme = (newTheme: string) => {
    document.documentElement.classList.remove('theme-dark', 'theme-light');
    document.documentElement.classList.add(newTheme);
    localStorage.setItem('app-theme', newTheme);
    setTheme(newTheme);
  };
  
  const changeLanguage = (newLang: 'th' | 'en') => {
    localStorage.setItem('app-lang', newLang);
    setLanguage(newLang);
    // Optional: emit event to update language across the app if other components use it
    window.dispatchEvent(new Event('languageChange'));
  };

  const t = {
    profile: language === 'th' ? 'โปรไฟล์' : 'Profile',
    avatarSuccess: language === 'th' ? 'บันทึกรูปโปรไฟล์สำเร็จ!' : 'Profile picture saved successfully!',
    error: language === 'th' ? 'เกิดข้อผิดพลาด' : 'An error occurred',
    saving: language === 'th' ? 'กำลังบันทึก...' : 'Saving...',
    saveNewAvatar: language === 'th' ? 'บันทึกรูปใหม่' : 'Save New Picture',
    pwdMismatch: language === 'th' ? 'รหัสผ่านใหม่ไม่ตรงกัน' : 'New passwords do not match',
    pwdSuccess: language === 'th' ? 'เปลี่ยนรหัสผ่านสำเร็จ!' : 'Password changed successfully!',
    accountInfo: language === 'th' ? 'ข้อมูลบัญชี' : 'Account Info',
    theme: language === 'th' ? 'ธีม' : 'Theme',
    displayMode: language === 'th' ? 'โหมดหน้าจอ' : 'Display Mode',
    light: language === 'th' ? 'สว่าง' : 'Light',
    dark: language === 'th' ? 'มืด' : 'Dark',
    languageLabel: language === 'th' ? 'ภาษาของระบบ' : 'System Language',
    languageSection: language === 'th' ? 'ภาษา (Language)' : 'Language',
    thai: language === 'th' ? 'ไทย' : 'Thai',
    english: language === 'th' ? 'อังกฤษ' : 'English',
    security: language === 'th' ? 'ความปลอดภัย' : 'Security',
    changePwd: language === 'th' ? 'เปลี่ยนรหัสผ่าน' : 'Change Password',
    currentPwd: language === 'th' ? 'รหัสผ่านปัจจุบัน' : 'Current Password',
    newPwd: language === 'th' ? 'รหัสผ่านใหม่' : 'New Password',
    confirmPwd: language === 'th' ? 'ยืนยันรหัสผ่านใหม่' : 'Confirm New Password',
    saveNewPwd: language === 'th' ? 'บันทึกรหัสผ่านใหม่' : 'Save New Password',
    logout: language === 'th' ? 'ออกจากระบบ' : 'Logout'
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const saveAvatar = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const res = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user.username || user.email, avatar })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const updatedUser = { ...user, avatar };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      alert(t.avatarSuccess);
    } catch (err: any) {
      alert(err.message || t.error);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError('');
    setPwdSuccess('');
    if (pwdForm.newPwd !== pwdForm.confirm) {
      setPwdError(t.pwdMismatch);
      return;
    }
    setPwdLoading(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: user.username || user.email,
          currentPassword: pwdForm.current,
          newPassword: pwdForm.newPwd
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPwdSuccess(t.pwdSuccess);
      setPwdForm({ current: '', newPwd: '', confirm: '' });
    } catch (err: any) {
      setPwdError(err.message || t.error);
    } finally {
      setPwdLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) return null;

  const inputCls = "w-full h-11 border rounded-xl px-4 text-[13px] outline-none transition-all";

  return (
    <div
      className="min-h-dvh font-sans relative overflow-x-hidden"
      style={{
        background: "var(--bg-subtle)",
        color: "var(--text-main)",
        paddingBottom: "calc(80px + env(safe-area-inset-bottom, 0px))"
      }}
    >
      {/* ── HERO HEADER ── */}
      <div
        className="relative px-4 pb-8"
        style={{
          paddingTop: "max(env(safe-area-inset-top, 0px), 16px)",
          background: "linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-subtle) 100%)",
        }}
      >
        {/* Top row: back + logout */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/map" className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center active:scale-95 transition-transform">
            <ChevronLeft className="w-4.5 h-4.5 text-gray-300" />
          </Link>
          <h1 className="text-[16px] font-semibold">{t.profile}</h1>
          <button onClick={handleLogout} className="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center active:scale-95 transition-transform">
            <LogOut className="w-4 h-4 text-red-400" />
          </button>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <div
              className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center"
              style={{ border: "2.5px solid rgba(18,149,117,0.6)", background: "var(--bg-card)" }}
            >
              {avatar ? (
                <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-gray-500" />
              )}
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
              style={{ background: "linear-gradient(135deg, #129575, #0d7a61)" }}
            >
              <Camera className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />

          <div className="text-center">
            <p className="font-semibold text-[16px]">{user.username || user.email}</p>
            <p className="text-[12px] text-gray-500 mt-0.5">{user.email}</p>
            <span className={`inline-block mt-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${user.role === 'admin' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-emerald-500/15 text-emerald-400'}`}>
              {user.role === 'admin' ? '⭐ Admin' : '♻️ User'}
            </span>
          </div>

          {avatar !== user.avatar && (
            <button
              onClick={saveAvatar}
              disabled={saving}
              className="px-6 py-2 rounded-full text-white text-[13px] font-semibold disabled:opacity-50 active:scale-95 transition-transform"
              style={{ background: "linear-gradient(135deg, #129575, #0d7a61)", boxShadow: "0 4px 16px rgba(18,149,117,0.3)" }}
            >
              {saving ? t.saving : t.saveNewAvatar}
            </button>
          )}
        </div>
      </div>

      {/* ── SETTINGS SECTIONS ── */}
      <div className="px-4 flex flex-col gap-4 mt-4">

        {/* Account Info */}
        <div>
          <p className="text-[11px] uppercase tracking-widest font-medium px-1 mb-2" style={{ color: "var(--text-muted)" }}>{t.accountInfo}</p>
          <div className="rounded-2xl overflow-hidden divide-y divide-white/5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center justify-between px-4 py-3.5">
              <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>Username</span>
              <span className="text-[13px] font-medium">{user.username || '—'}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3.5">
              <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>Email</span>
              <span className="text-[13px] font-medium truncate max-w-[180px]">{user.email || '—'}</span>
            </div>
          </div>
        </div>

        {/* Theme Component */}
        <div>
          <p className="text-[11px] uppercase tracking-widest font-medium px-1 mb-2" style={{ color: "var(--text-muted)" }}>{t.theme}</p>
          <div className="rounded-2xl px-4 py-4 flex items-center justify-between" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <span className="text-[13px]" style={{ color: "var(--text-main)" }}>{t.displayMode}</span>
            <div className="flex bg-gray-200 dark:bg-gray-800 rounded-full p-1" style={{ background: "var(--bg-main)", border: "1px solid var(--border-subtle)" }}>
              <button
                onClick={() => changeTheme('theme-light')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${theme === 'theme-light' ? 'bg-white text-black shadow-sm' : 'text-gray-500'}`}
              >
                {t.light}
              </button>
              <button
                onClick={() => changeTheme('theme-dark')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${theme === 'theme-dark' ? 'bg-black text-white shadow-sm' : 'text-gray-500'}`}
              >
                {t.dark}
              </button>
            </div>
          </div>
        </div>

        {/* Language Selection */}
        <div>
          <p className="text-[11px] uppercase tracking-widest font-medium px-1 mb-2" style={{ color: "var(--text-muted)" }}>{t.languageSection}</p>
          <div className="rounded-2xl px-4 py-4 flex items-center justify-between" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-blue-400" />
              <span className="text-[13px]" style={{ color: "var(--text-main)" }}>{t.languageLabel}</span>
            </div>
            <div className="flex bg-gray-200 dark:bg-gray-800 rounded-full p-1" style={{ background: "var(--bg-main)", border: "1px solid var(--border-subtle)" }}>
              <button
                onClick={() => changeLanguage('th')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${language === 'th' ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-500'}`}
              >
                {t.thai}
              </button>
              <button
                onClick={() => changeLanguage('en')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${language === 'en' ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-500'}`}
              >
                {t.english}
              </button>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div>
          <p className="text-[11px] uppercase tracking-widest font-medium px-1 mb-2" style={{ color: "var(--text-muted)" }}>{t.security}</p>
          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <button
              onClick={() => setShowChangePwd(!showChangePwd)}
              className="w-full flex items-center justify-between px-4 py-3.5 active:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Key className="w-4 h-4 text-emerald-400" />
                <span className="text-[13px] font-medium">{t.changePwd}</span>
              </div>
              <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${showChangePwd ? 'rotate-90' : ''}`} />
            </button>

            {showChangePwd && (
              <form onSubmit={handleChangePassword} className="px-4 pb-4 flex flex-col gap-3 pt-3" style={{ borderTop: "1px solid var(--border-subtle)" }}>
                {pwdError && <p className="text-red-400 text-[12px] bg-red-500/10 p-2 rounded-lg">{pwdError}</p>}
                {pwdSuccess && <p className="text-emerald-400 text-[12px] bg-emerald-500/10 p-2 rounded-lg">{pwdSuccess}</p>}
                <input type="password" required placeholder={t.currentPwd} value={pwdForm.current}
                  onChange={e => setPwdForm({ ...pwdForm, current: e.target.value })} 
                  className={inputCls} style={{ background: "var(--bg-main)", borderColor: "var(--border-strong)", color: "var(--text-main)" }} />
                <input type="password" required placeholder={t.newPwd} value={pwdForm.newPwd}
                  onChange={e => setPwdForm({ ...pwdForm, newPwd: e.target.value })} 
                  className={inputCls} style={{ background: "var(--bg-main)", borderColor: "var(--border-strong)", color: "var(--text-main)" }} />
                <input type="password" required placeholder={t.confirmPwd} value={pwdForm.confirm}
                  onChange={e => setPwdForm({ ...pwdForm, confirm: e.target.value })} 
                  className={inputCls} style={{ background: "var(--bg-main)", borderColor: "var(--border-strong)", color: "var(--text-main)" }} />
                <button type="submit" disabled={pwdLoading}
                  className="h-11 rounded-xl font-semibold text-[14px] text-white disabled:opacity-50 active:scale-[0.98] transition-transform"
                  style={{ background: "linear-gradient(135deg, #129575, #0d7a61)" }}>
                  {pwdLoading ? t.saving : t.saveNewPwd}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full h-12 rounded-2xl font-semibold text-[14px] text-red-400 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
        >
          <LogOut className="w-4 h-4" />
          {t.logout}
        </button>
      </div>

      <BottomNav active="profile" />
    </div>
  );
}


"use client";
import Link from "next/link";
import AppLogo from "@/components/AppLogo";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <main
      className="relative min-h-dvh flex flex-col overflow-hidden"
      style={{ background: "linear-gradient(160deg, var(--bg-subtle) 0%, var(--bg-main) 50%, var(--bg-subtle) 100%)" }}
    >
      {/* Animated glowing orb */}
      <div
        className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(18,149,117,0.35) 0%, rgba(18,149,117,0.08) 55%, transparent 75%)",
          filter: "blur(8px)",
          animation: mounted ? "pulse-glow 4s ease-in-out infinite" : "none",
        }}
      />

      {/* Subtle dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Top spacer */}
        <div className="flex-1" />

        {/* Center: Logo + title */}
        <div
          className="flex flex-col items-center px-8 text-center"
          style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.6s ease, transform 0.6s ease", transform: mounted ? "translateY(0)" : "translateY(20px)" }}
        >
          <AppLogo size={100} className="mb-6 drop-shadow-[0_0_32px_rgba(18,149,117,0.6)]" />
          <h1 className="text-[32px] font-bold tracking-tight leading-tight mb-2" style={{ color: "var(--text-main)" }}>
            Near Me Garbage
          </h1>
          <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            ค้นหาถังขยะใกล้ตัวคุณ<br />จัดการขยะอย่างถูกวิธี
          </p>

          {/* Feature pills */}
          <div className="flex gap-2 mt-6 flex-wrap justify-center">
            {["🗺️ แผนที่แบบ Real-time", "🤖 AI ผู้ช่วย", "♻️ แยกขยะถูกวิธี"].map(f => (
              <span key={f} className="text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1" />

        {/* Bottom CTA */}
        <div
          className="px-6 pb-safe-bottom flex flex-col gap-3"
          style={{
            paddingBottom: "calc(max(env(safe-area-inset-bottom, 0px), 32px))",
            opacity: mounted ? 1 : 0,
            transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
            transform: mounted ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 h-[56px] rounded-2xl font-semibold text-[16px] text-white transition-all active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #129575 0%, #0d7a61 100%)", boxShadow: "0 8px 32px rgba(18,149,117,0.35)" }}
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/register"
            className="flex items-center justify-center h-[56px] rounded-2xl font-semibold text-[16px] transition-all active:scale-[0.98] backdrop-blur-sm"
            style={{ color: "var(--text-main)", background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}
          >
            ลงทะเบียน
          </Link>

          <p className="text-[11px] text-center mt-1" style={{ color: "var(--text-muted)" }}>
            กรุณาเข้าสู่ระบบก่อนการใช้งาน AI และค้นหาถัง
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.7; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.08); }
        }
      `}</style>
    </main>
  );
}


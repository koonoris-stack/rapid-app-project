"use client";
import React, { useEffect, useRef, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  size: number;
  color: string;
}

interface SuccessPopupProps {
  visible: boolean;
  title?: string;
  message?: string;
  onClose?: () => void;
  autoCloseDuration?: number; // ms, default 2800
}

const COLORS = [
  "#12b981", "#34d399", "#6ee7b7", "#a7f3d0",
  "#10b981", "#059669", "#fff", "#d1fae5",
];

function generateParticles(count = 28): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const speed = 2.2 + Math.random() * 3;
    return {
      id: i,
      x: 50,
      y: 50,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
      vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 2,
      opacity: 1,
      size: 3 + Math.random() * 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  });
}

export default function SuccessPopup({
  visible,
  title = "สำเร็จ!",
  message = "ดำเนินการเรียบร้อยแล้ว",
  onClose,
  autoCloseDuration = 2800,
}: SuccessPopupProps) {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [tick, setTick] = useState(0);
  const animRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Animate particles
  useEffect(() => {
    if (!show) return;
    const p = generateParticles(32);
    setParticles(p);
    let currentParticles = p;
    const animate = () => {
      currentParticles = currentParticles.map((p) => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.12,
        opacity: p.opacity - 0.018,
        vx: p.vx * 0.98,
      })).filter((p) => p.opacity > 0);
      setParticles([...currentParticles]);
      setTick((t) => t + 1);
      if (currentParticles.length > 0) {
        animRef.current = requestAnimationFrame(animate);
      }
    };
    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [show]);

  useEffect(() => {
    if (visible) {
      setClosing(false);
      setShow(true);
      timerRef.current = setTimeout(() => handleClose(), autoCloseDuration);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [visible]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setShow(false);
      onClose?.();
    }, 380);
  };

  if (!show) return null;

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: closing
          ? "rgba(0,0,0,0)"
          : "rgba(0,0,0,0.72)",
        backdropFilter: closing ? "blur(0px)" : "blur(12px)",
        WebkitBackdropFilter: closing ? "blur(0px)" : "blur(12px)",
        transition: "background 0.38s ease, backdrop-filter 0.38s ease",
        padding: "24px",
      }}
    >
      {/* Particle canvas */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          overflow: "visible",
        }}
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        {particles.map((p) => (
          <circle
            key={p.id}
            cx={`${p.x}%`}
            cy={`${p.y}%`}
            r={p.size / 8}
            fill={p.color}
            opacity={Math.max(0, p.opacity)}
          />
        ))}
      </svg>

      {/* Popup card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "320px",
          borderRadius: "28px",
          padding: "36px 28px 32px",
          background: "linear-gradient(145deg, rgba(15,34,26,0.95) 0%, rgba(10,20,16,0.98) 100%)",
          border: "1px solid rgba(18,185,117,0.35)",
          boxShadow: "0 0 0 1px rgba(18,185,117,0.1), 0 32px 80px rgba(0,0,0,0.7), 0 0 60px rgba(18,185,117,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
          textAlign: "center",
          transform: closing ? "scale(0.88) translateY(12px)" : "scale(1) translateY(0)",
          opacity: closing ? 0 : 1,
          transition: "transform 0.38s cubic-bezier(0.34,1.56,0.64,1), opacity 0.38s ease",
          animation: closing ? "none" : "popupIn 0.42s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        {/* Glow ring behind icon */}
        <div style={{
          position: "absolute",
          top: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(18,185,117,0.25) 0%, transparent 70%)",
          filter: "blur(12px)",
        }} />

        {/* Animated checkmark circle */}
        <div style={{
          position: "relative",
          width: "76px",
          height: "76px",
          margin: "0 auto 20px",
        }}>
          {/* Spinning ring */}
          <svg
            width="76" height="76"
            style={{
              position: "absolute",
              inset: 0,
              animation: closing ? "none" : "spinRing 2s linear infinite",
            }}
            viewBox="0 0 76 76"
          >
            <circle
              cx="38" cy="38" r="34"
              fill="none"
              stroke="url(#ringGradient)"
              strokeWidth="2"
              strokeDasharray="50 163"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#12b981" stopOpacity="0" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="1" />
                <stop offset="100%" stopColor="#12b981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Static outer ring */}
          <svg
            width="76" height="76"
            style={{ position: "absolute", inset: 0 }}
            viewBox="0 0 76 76"
          >
            <circle
              cx="38" cy="38" r="34"
              fill="none"
              stroke="rgba(18,185,117,0.18)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Icon bg */}
          <div style={{
            position: "absolute",
            inset: "9px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #129575 0%, #059669 100%)",
            boxShadow: "0 0 28px rgba(18,185,117,0.5), 0 0 8px rgba(18,185,117,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: closing ? "none" : "iconPop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.15s both",
          }}>
            {/* Checkmark SVG */}
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M7 14.5L11.5 19L21 9"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 22,
                  strokeDashoffset: 0,
                  animation: closing ? "none" : "drawCheck 0.4s cubic-bezier(0.65,0,0.35,1) 0.35s both",
                }}
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 style={{
          color: "#fff",
          fontSize: "22px",
          fontWeight: 700,
          margin: "0 0 8px",
          letterSpacing: "-0.3px",
          animation: closing ? "none" : "fadeSlideUp 0.4s ease 0.2s both",
        }}>
          {title}
        </h2>

        {/* Message */}
        <p style={{
          color: "rgba(255,255,255,0.55)",
          fontSize: "14px",
          lineHeight: 1.6,
          margin: "0 0 24px",
          animation: closing ? "none" : "fadeSlideUp 0.4s ease 0.28s both",
        }}>
          {message}
        </p>

        {/* Progress bar */}
        <div style={{
          height: "3px",
          borderRadius: "99px",
          background: "rgba(255,255,255,0.08)",
          overflow: "hidden",
          animation: closing ? "none" : "fadeSlideUp 0.4s ease 0.3s both",
        }}>
          <div style={{
            height: "100%",
            borderRadius: "99px",
            background: "linear-gradient(90deg, #059669, #34d399)",
            animation: `progressShrink ${autoCloseDuration}ms linear both`,
            transformOrigin: "left",
          }} />
        </div>

        {/* Dismiss hint */}
        <p style={{
          color: "rgba(255,255,255,0.2)",
          fontSize: "11px",
          marginTop: "12px",
          animation: closing ? "none" : "fadeSlideUp 0.4s ease 0.35s both",
        }}>
          แตะที่ใดก็ได้เพื่อปิด
        </p>
      </div>

      <style>{`
        @keyframes popupIn {
          from { opacity: 0; transform: scale(0.78) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes iconPop {
          from { opacity: 0; transform: scale(0.5); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes drawCheck {
          from { stroke-dashoffset: 22; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes progressShrink {
          from { transform: scaleX(1); }
          to   { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
}

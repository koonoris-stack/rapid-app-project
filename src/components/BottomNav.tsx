"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Map, Sparkles, User, Shield } from "lucide-react";
import { useEffect, useState } from "react";

interface BottomNavProps {
  active?: "map" | "ai" | "profile" | "admin";
}

export default function BottomNav({ active }: BottomNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [lang, setLang] = useState<'th' | 'en'>('th');

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) {
        const u = JSON.parse(raw);
        setIsAdmin(u.role === "admin");
      }
      const initialLang = (localStorage.getItem('app-lang') as 'th' | 'en') || 'th';
      setLang(initialLang);

      const handleLangChange = () => {
        setLang((localStorage.getItem('app-lang') as 'th' | 'en') || 'th');
      };
      window.addEventListener('languageChange', handleLangChange);
      return () => window.removeEventListener('languageChange', handleLangChange);
    } catch { /* ignore */ }
  }, []);

  const t = {
    map: lang === 'th' ? "แผนที่" : "Map",
    ai: "AI Chat",
    profile: lang === 'th' ? "โปรไฟล์" : "Profile",
    admin: "Admin",
  };

  const currentPage = active ?? (
    pathname === "/map" ? "map" :
    pathname === "/ai-chat" ? "ai" :
    pathname?.startsWith("/profile") ? "profile" :
    pathname?.startsWith("/admin") ? "admin" :
    "map"
  );

  const tabs = [
    {
      id: "map",
      label: t.map,
      href: "/map",
      icon: (active: boolean) => (
        <Map className={`w-5 h-5 ${active ? "text-emerald-400" : "text-gray-500"}`} />
      ),
    },
    {
      id: "ai",
      label: t.ai,
      href: "/ai-chat",
      icon: (active: boolean) => (
        <Sparkles className={`w-5 h-5 ${active ? "text-emerald-400" : "text-gray-500"}`} />
      ),
    },
    {
      id: "profile",
      label: t.profile,
      href: "/profile",
      icon: (active: boolean) => (
        <User className={`w-5 h-5 ${active ? "text-emerald-400" : "text-gray-500"}`} />
      ),
    },
  ];

  if (isAdmin) {
    tabs.push({
      id: "admin",
      label: t.admin,
      href: "/admin",
      icon: (active: boolean) => (
        <Shield className={`w-5 h-5 ${active ? "text-yellow-400" : "text-gray-500"}`} />
      ),
    });
  }

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div
        className="mx-3 mb-3 rounded-2xl flex items-center justify-around px-2 py-2"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(20px)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.1)",
        }}
      >
        {tabs.map((tab) => {
          const isActive = currentPage === tab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className="flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all active:scale-95"
              style={isActive ? { background: "var(--bg-card)", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" } : {}}
            >
              {tab.icon(isActive)}
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? "var(--theme-500)" : "var(--text-muted)" }}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

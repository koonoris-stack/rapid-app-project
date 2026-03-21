"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Search, Navigation, Trash2, Sparkles, Shield, ChevronDown, X } from 'lucide-react';
import BottomNav from '@/components/BottomNav';

// Dynamically import the map component so it doesn't break SSR
const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => {
    // Basic loading fallback before lang is resolved
    return (
      <div className="absolute inset-0 bg-[#0f1115] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full" />
          <span className="text-emerald-400 text-sm font-medium">กำลังโหลดแผนที่... / Loading map...</span>
        </div>
      </div>
    );
  }
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
function rnd(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const BIN_TYPES = ['green', 'yellow', 'blue', 'red'] as const;
const BIN_NAMES: Record<string, string[]> = {
  green: ['ถังขยะเปียก', 'ถังขยะอินทรีย์', 'ถังใบไม้', 'ถังอาหาร'],
  yellow: ['ถังรีไซเคิล', 'ถังพลาสติก', 'ถังกระดาษ', 'ถังแก้ว'],
  blue: ['ถังขยะทั่วไป', 'ถังขยะแห้ง', 'ถังเทศบาล', 'ถังขยะข้างทาง'],
  red: ['ถังขยะอันตราย', 'ถังหลอดไฟ', 'ถังแบตเตอรี่', 'ถังเคมี'],
};

const CITIES = [
  { name: 'กรุงเทพฯ', lat: 13.756, lng: 100.502, count: 600, spread: 0.28 },
  { name: 'นนทบุรี', lat: 13.859, lng: 100.521, count: 180, spread: 0.09 },
  { name: 'ปทุมธานี', lat: 14.016, lng: 100.528, count: 160, spread: 0.09 },
  { name: 'สมุทรปราการ', lat: 13.593, lng: 100.599, count: 150, spread: 0.09 },
  { name: 'สมุทรสาคร', lat: 13.547, lng: 100.274, count: 100, spread: 0.07 },
  { name: 'นครปฐม', lat: 13.820, lng: 100.064, count: 100, spread: 0.08 },
  { name: 'ชลบุรี', lat: 13.360, lng: 100.984, count: 120, spread: 0.10 },
  { name: 'พัทยา', lat: 12.927, lng: 100.877, count: 100, spread: 0.07 },
  { name: 'ระยอง', lat: 12.683, lng: 101.274, count: 90, spread: 0.08 },
  { name: 'จันทบุรี', lat: 12.611, lng: 102.104, count: 70, spread: 0.07 },
  { name: 'เชียงใหม่ (เมือง)', lat: 18.788, lng: 98.988, count: 250, spread: 0.09 },
  { name: 'เชียงใหม่ (รอบนอก)', lat: 18.788, lng: 98.988, count: 150, spread: 0.22 },
  { name: 'เชียงราย', lat: 19.910, lng: 99.841, count: 110, spread: 0.10 },
  { name: 'ลำปาง', lat: 18.286, lng: 99.499, count: 80, spread: 0.08 },
  { name: 'ขอนแก่น', lat: 16.440, lng: 102.836, count: 140, spread: 0.12 },
  { name: 'อุดรธานี', lat: 17.412, lng: 102.787, count: 120, spread: 0.11 },
  { name: 'นครราชสีมา (โคราช)', lat: 14.979, lng: 102.098, count: 150, spread: 0.12 },
  { name: 'อุบลราชธานี', lat: 15.228, lng: 104.860, count: 110, spread: 0.11 },
  { name: 'หาดใหญ่', lat: 7.007, lng: 100.475, count: 120, spread: 0.09 },
  { name: 'ภูเก็ต', lat: 7.891, lng: 98.398, count: 160, spread: 0.10 },
  { name: 'สุราษฎร์ธานี', lat: 9.139, lng: 99.330, count: 90, spread: 0.09 },
  { name: 'นครศรีธรรมราช', lat: 8.432, lng: 99.961, count: 90, spread: 0.09 },
  { name: 'พิษณุโลก', lat: 16.825, lng: 100.266, count: 90, spread: 0.09 },
  { name: 'อยุธยา', lat: 14.357, lng: 100.559, count: 90, spread: 0.09 },
  { name: 'กาญจนบุรี', lat: 14.004, lng: 99.547, count: 70, spread: 0.09 },
];

function generatePins() {
  let uid = 1;
  const pickupTimes = ['วันนี้ 18:00 น.', 'พรุ่งนี้ 08:00 น.', 'พรุ่งนี้ 12:00 น.', 'วันนี้ 20:30 น.'];
  return CITIES.flatMap(city =>
    Array.from({ length: city.count }, () => {
      const type = BIN_TYPES[Math.floor(Math.random() * BIN_TYPES.length)];
      const nameArr = BIN_NAMES[type];
      return {
        id: uid++,
        type,
        lat: city.lat + rnd(-city.spread, city.spread),
        lng: city.lng + rnd(-city.spread, city.spread),
        title: `${nameArr[Math.floor(Math.random() * nameArr.length)]} - ${city.name}`,
        capacity: Math.floor(Math.random() * 101),
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        nextPickup: pickupTimes[Math.floor(Math.random() * pickupTimes.length)],
      };
    })
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────
export default function MapPage() {
  const router = useRouter();
  const [mockPins, setMockPins] = useState<any[]>([]);
  const [realBins, setRealBins] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const defaultLocation: [number, number] = [13.0, 101.5];
  const [userLocation, setUserLocation] = useState<[number, number]>(defaultLocation);
  const [searching, setSearching] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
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

  useEffect(() => {
    setMockPins(generatePins());
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setIsAdmin(u.role === 'admin');
      }
    } catch { /* ignore */ }
  }, []);

  const fetchRealBins = useCallback(async () => {
    try {
      const res = await fetch('/api/bins');
      const data = await res.json();
      setRealBins(data.bins || []);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { fetchRealBins(); }, [fetchRealBins]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&countrycodes=th`
      );
      const data = await res.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        setUserLocation([parseFloat(lat), parseFloat(lon)]);
      } else {
        alert(t.notFound);
      }
    } catch {
      alert(t.error);
    } finally {
      setSearching(false);
    }
  };

  const useCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude]);
          setSearchQuery('');
        },
        () => setUserLocation(defaultLocation)
      );
    }
  };

  useEffect(() => {
    useCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFilter = (id: string) => {
    setActiveFilter(prev => prev === id ? null : id);
  };

  const t = {
    notFound: lang === 'th' ? 'ไม่พบสถานที่ที่คุณค้นหา โปรดลองอีกครั้ง' : 'Location not found. Please try again.',
    error: lang === 'th' ? 'เกิดข้อผิดพลาดในการค้นหา' : 'Error searching location.',
    searchPlaceholder: lang === 'th' ? 'ค้นหาจังหวัด / พื้นที่...' : 'Search province / area...',
    emptyFilter: lang === 'th' ? 'เลือกประเภทถังเพื่อแสดงบนแผนที่' : 'Select bin type to display on map',
    binUnit: lang === 'th' ? 'ถัง' : 'bins',
    clear: lang === 'th' ? 'ล้าง' : 'Clear',
    binTypeHeader: lang === 'th' ? 'ประเภทถังขยะ' : 'Bin Types',
  };

  const filters = [
    { id: 'green', label: lang === 'th' ? 'ขยะเปียก' : 'Organic', emoji: '🟢', activeClass: 'bg-green-500 text-white', dotClass: 'bg-green-500' },
    { id: 'yellow', label: lang === 'th' ? 'รีไซเคิล' : 'Recycle', emoji: '🟡', activeClass: 'bg-yellow-400 text-black', dotClass: 'bg-yellow-400' },
    { id: 'blue', label: lang === 'th' ? 'ทั่วไป' : 'General', emoji: '🔵', activeClass: 'bg-blue-500 text-white', dotClass: 'bg-blue-500' },
    { id: 'red', label: lang === 'th' ? 'อันตราย' : 'Hazard', emoji: '🔴', activeClass: 'bg-red-500 text-white', dotClass: 'bg-red-500' },
  ];

  const allPins = activeFilter
    ? [
      ...mockPins.filter((p: any) => p.type === activeFilter),
      ...realBins.filter((b: any) => b.type === activeFilter),
    ]
    : [];

  const visibleCount = allPins.length;

  return (
    <div className="relative h-dvh overflow-hidden font-sans" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>

      {/* Map Layer — fills entire screen */}
      <div className="absolute inset-0 z-0">
        <MapComponent
          userLocation={userLocation}
          pins={allPins}
          activeFilter={activeFilter}
          lang={lang}
        />
      </div>

      {/* ── TOP BAR ── */}
      <div
        className="absolute top-0 left-0 right-0 z-10 px-3 flex flex-col gap-2 pointer-events-none"
        style={{ paddingTop: "max(env(safe-area-inset-top, 0px), 12px)" }}
      >
        {/* Search + action buttons row */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <form
            onSubmit={handleSearch}
            className="flex-1 h-11 flex items-center gap-2 px-3 rounded-2xl transition-all"
            style={{
              background: searchFocused ? "var(--bg-card)" : "var(--glass-bg)",
              backdropFilter: "blur(16px)",
              border: searchFocused ? "1px solid var(--theme-500)" : "1px solid var(--border-subtle)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          >
            <Search className="w-4 h-4 text-emerald-500 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder={t.searchPlaceholder}
              className="flex-1 bg-transparent outline-none text-[13px]"
              style={{ color: "var(--text-main)" }}
            />
            {searching && (
              <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            )}
            {searchQuery && !searching && (
              <button type="button" onClick={() => setSearchQuery('')} style={{ color: "var(--text-muted)" }}>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* AI Chat button */}
          <a
            href="/ai-chat"
            className="h-11 px-3 rounded-2xl flex items-center gap-1.5 shrink-0 font-semibold text-[12px] transition-all active:scale-95"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(16px)",
              border: "1px solid var(--theme-500)",
              color: "var(--theme-400)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          >
            <Sparkles className="w-4 h-4" />
            AI
          </a>

          {/* Admin button */}
          {isAdmin && (
            <button
              onClick={() => router.push('/admin')}
              className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 active:scale-95 transition-all"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(234,179,8,0.3)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              }}
              title="แผงควบคุม Admin"
            >
              <Shield className="w-4.5 h-4.5 text-yellow-400" />
            </button>
          )}
        </div>

        {/* Stats pill + GPS */}
        <div className="flex items-center justify-between pointer-events-auto">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px]"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Trash2 className="w-3 h-3 text-emerald-500" />
            <span style={{ color: "var(--text-main)" }}>
              {activeFilter
                ? `${visibleCount.toLocaleString()} ${t.binUnit} · ${filters.find(f => f.id === activeFilter)?.label}`
                : t.emptyFilter}
            </span>
          </div>
          <button
            type="button"
            onClick={useCurrentLocation}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-all"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border-subtle)",
            }}
            title="ตำแหน่งปัจจุบัน"
          >
            <Navigation className="w-4 h-4 text-blue-400" />
          </button>
        </div>
      </div>

      {/* ── BOTTOM FILTER PANEL ── */}
      <div
        className="absolute left-0 right-0 z-10 px-3"
        style={{ bottom: "calc(72px + env(safe-area-inset-bottom, 0px) + 8px)" }}
      >
        <div
          className="rounded-2xl p-3.5"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(20px)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
          }}
        >
          {/* Header row */}
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[12px] font-semibold tracking-wide" style={{ color: "var(--text-main)" }}>{t.binTypeHeader}</span>
            {activeFilter && (
              <button
                onClick={() => setActiveFilter(null)}
                className="text-[11px] flex items-center gap-1"
                style={{ color: "var(--text-muted)" }}
              >
                <X className="w-3 h-3" /> {t.clear}
              </button>
            )}
          </div>

          {/* Horizontal chip row */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
            {filters.map(filter => {
              const isActive = activeFilter === filter.id;
              const count = mockPins.filter((p: any) => p.type === filter.id).length;
              return (
                <button
                  key={filter.id}
                  onClick={() => toggleFilter(filter.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border shrink-0 transition-all active:scale-95 ${isActive
                    ? filter.activeClass + " border-transparent shadow-lg"
                    : ""
                    }`}
                  style={!isActive ? { background: "var(--bg-card)", borderColor: "var(--border-subtle)", color: "var(--text-main)" } : {}}
                >
                  <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${filter.dotClass}`} />
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[12px] font-semibold">{filter.label}</span>
                    <span className="text-[10px] mt-0.5" style={{ opacity: isActive ? 0.8 : 1, color: isActive ? "inherit" : "var(--text-muted)" }}>
                      {count.toLocaleString()} {t.binUnit}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNav active="map" />
    </div>
  );
}

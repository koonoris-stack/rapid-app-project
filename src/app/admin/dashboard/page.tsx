"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, Legend
} from 'recharts';
import { ChevronLeft, BarChart3, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

// Mock data
const TYPE_COLORS: Record<string, string> = {
  'ขยะเปียก': '#22c55e',
  'รีไซเคิล': '#eab308',
  'ทั่วไป': '#3b82f6',
  'อันตราย': '#ef4444'
};

// We'll use states instead of constants for real data
const MOCK_USER_GROWTH = [{ month: 'N/A', users: 0 }];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  // States for Real Data
  const [binStats, setBinStats] = useState<any[]>([]);
  const [userGrowth, setUserGrowth] = useState<any[]>(MOCK_USER_GROWTH);
  const [weeklyIssues, setWeeklyIssues] = useState<any[]>([]);
  const [summary, setSummary] = useState({
    totalBins: 0, totalUsers: 0, totalReports: 0, resolvedReports: 0, pendingReports: 0
  });

  useEffect(() => {
    // Auth guard & Fetch Data
    const init = async () => {
      try {
        const raw = localStorage.getItem('user');
        if (!raw) { router.replace('/login'); return; }
        const user = JSON.parse(raw);
        if (user.role !== 'admin') { router.replace('/map'); return; }
        
        // Fetch dashboard data from Supabase wrapper API
        const res = await fetch('/api/admin/dashboard');
        if (res.ok) {
          const data = await res.json();
          setBinStats(data.binStats || []);
          setUserGrowth(data.userGrowth && data.userGrowth.length > 0 ? data.userGrowth : MOCK_USER_GROWTH);
          setWeeklyIssues(data.weeklyIssues || []);
          if (data.summary) setSummary(data.summary);
        }
      } catch (err) { 
        console.error('Failed to init dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [router]);

  if (loading) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#090c10', color: '#fff', fontFamily: "'Inter','Noto Sans Thai',sans-serif" }}>
      
      {/* Header */}
      <div style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => router.push('/admin')} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
          <ChevronLeft size={18} /> จัดการถังขยะ
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <BarChart3 size={20} color="#facc15" />
          <span style={{ fontWeight: 700, fontSize: 17 }}>สถิติและภาพรวม</span>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        
        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af', marginBottom: 8 }}>
              <TrendingUp size={16} color="#60a5fa" /> สมาชิกในระบบ
            </div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{summary.totalUsers.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: '#22c55e', marginTop: 4 }}>ดึงข้อมูล 100% จาก Supabase</div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af', marginBottom: 8 }}>
              <AlertCircle size={16} color="#f87171" /> ปัญหาที่ถูกแจ้ง
            </div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{summary.totalReports.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: '#f87171', marginTop: 4 }}>รอการแก้ไข {summary.pendingReports} รายการ</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af', marginBottom: 8 }}>
              <CheckCircle2 size={16} color="#22c55e" /> เก็บกู้/แก้ไขสำเร็จ
            </div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{summary.resolvedReports.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>ดึงข้อมูลจาก bin_reports จริง</div>
          </div>
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24 }}>
          
          {/* User Growth Line Chart */}
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 16, padding: '20px' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#d1d5db' }}>ยอดผู้สมัครใช้งาน</h3>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: 8, color: '#fff' }} />
                  <Line type="monotone" dataKey="users" name="จำนวนผู้ใช้" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bin Types Pie Chart */}
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 16, padding: '20px' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#d1d5db' }}>สัดส่วนประเภทถังขยะในระบบ</h3>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={binStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {binStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={TYPE_COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: 8, color: '#fff' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: 12, color: '#d1d5db' }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Issue Reports Bar Chart */}
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 16, padding: '20px', gridColumn: '1 / -1' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#d1d5db' }}>กราฟการแจ้งปัญหาแยกตามวัน</h3>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyIssues} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: 8, color: '#fff' }} cursor={{ fill: '#374151', opacity: 0.4 }} />
                  <Legend wrapperStyle={{ fontSize: 12, color: '#d1d5db' }} iconType="circle" />
                  <Bar dataKey="reported" name="รับแจ้งปัญหา" fill="#f87171" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="resolved" name="แก้ไขสำเร็จ" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

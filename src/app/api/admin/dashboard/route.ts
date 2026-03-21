import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // 1. Fetch Bins
    const { data: bins, error: binsError } = await supabase
      .from('bins')
      .select('type');
    
    if (binsError) {
      console.error('Error fetching bins for dashboard:', binsError);
      return NextResponse.json({ error: 'Failed to fetch bins' }, { status: 500 });
    }

    // Default bin stats
    const binStats = [
      { name: 'ขยะเปียก', value: 0 },
      { name: 'รีไซเคิล', value: 0 },
      { name: 'ทั่วไป', value: 0 },
      { name: 'อันตราย', value: 0 }
    ];

    bins?.forEach(bin => {
      if (bin.type === 'green') binStats[0].value++;
      if (bin.type === 'yellow') binStats[1].value++;
      if (bin.type === 'blue') binStats[2].value++;
      if (bin.type === 'red') binStats[3].value++;
    });

    // 2. Fetch Users
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('created_at');

    let userGrowth = [];
    if (!usersError && users) {
      // Group by month
      const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
      const countsByMonth = new Array(12).fill(0);
      
      users.forEach(u => {
        if (u.created_at) {
          const date = new Date(u.created_at);
          countsByMonth[date.getMonth()]++;
        }
      });

      // Simple cumulative growth for the last 6 months (or current year)
      // For demo purposes, we format it nicely
      let cumulative = 0;
      for (let i = 0; i < 12; i++) {
        cumulative += countsByMonth[i];
        if (cumulative > 0 || i === new Date().getMonth()) {
          userGrowth.push({
            month: months[i],
            users: cumulative
          });
        }
      }
      // Guarantee we have something to show
      if (userGrowth.length === 0) {
        userGrowth = [{ month: months[new Date().getMonth()], users: users.length }];
      }
    } else {
      userGrowth = [{ month: 'N/A', users: 0 }];
    }

    // 3. Fetch Reports (Gracefully handle if table doesn't exist yet)
    let totalReports = 0;
    let resolvedReports = 0;
    let weeklyIssues: Array<{ name: string; reported: number; resolved: number }> = [];
    
    try {
      const { data: reports, error: reportsError } = await supabase
        .from('bin_reports')
        .select('created_at, status');
      
      if (!reportsError && reports) {
        totalReports = reports.length;
        resolvedReports = reports.filter(r => r.status === 'resolved').length;
        
        // Very basic weekly grouping mockup based on actual data
        const days = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];
        const dayCounts = days.map(d => ({ name: d, reported: 0, resolved: 0 }));
        
        reports.forEach(r => {
          if (r.created_at) {
            const date = new Date(r.created_at);
            const dayIdx = date.getDay();
            dayCounts[dayIdx].reported++;
            if (r.status === 'resolved') {
              dayCounts[dayIdx].resolved++;
            }
          }
        });
        
        // Reorder to start from Monday
        weeklyIssues = [
          dayCounts[1], dayCounts[2], dayCounts[3], dayCounts[4], dayCounts[5], dayCounts[6], dayCounts[0]
        ];
      }
    } catch {
      // Table might not exist, ignore
    }

    if (weeklyIssues.length === 0) {
       // Fallback mock if no data so the chart isn't completely empty
       weeklyIssues = [
        { name: 'จันทร์', reported: 0, resolved: 0 },
        { name: 'อังคาร', reported: 0, resolved: 0 },
        { name: 'พุธ', reported: 0, resolved: 0 },
        { name: 'พฤหัส', reported: 0, resolved: 0 },
        { name: 'ศุกร์', reported: 0, resolved: 0 },
        { name: 'เสาร์', reported: 0, resolved: 0 },
        { name: 'อาทิตย์', reported: 0, resolved: 0 }
      ];
    }

    return NextResponse.json({ 
      binStats, 
      userGrowth, 
      weeklyIssues,
      summary: {
        totalBins: bins?.length || 0,
        totalUsers: users?.length || 0,
        totalReports,
        resolvedReports,
        pendingReports: totalReports - resolvedReports
      }
    }, { status: 200 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

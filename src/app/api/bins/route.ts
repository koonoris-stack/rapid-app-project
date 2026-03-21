import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET /api/bins - return all bins
export async function GET() {
  try {
    const { data: bins, error } = await supabase.from('bins').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    
    return NextResponse.json({ bins }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to read bins' }, { status: 500 });
  }
}

// POST /api/bins - add a new bin (admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, lat, lng, title, description } = body;

    if (!type || lat === undefined || lng === undefined || !title) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const validTypes = ['green', 'yellow', 'blue', 'red'];
    if (!validTypes.includes(type)) {
      return NextResponse.json({ error: 'Invalid bin type' }, { status: 400 });
    }

    const newBinData = {
      type,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      title: title.trim(),
      description: description?.trim() || '',
    };

    const { data: newBin, error } = await supabase
      .from('bins')
      .insert([newBinData])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ bin: newBin }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to add bin' }, { status: 500 });
  }
}

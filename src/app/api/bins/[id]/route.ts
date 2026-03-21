import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// PUT /api/bins/[id] - update a bin
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    const body = await request.json();
    const { type, lat, lng, title, description } = body;

    const validTypes = ['green', 'yellow', 'blue', 'red'];
    if (type && !validTypes.includes(type)) {
      return NextResponse.json({ error: 'Invalid bin type' }, { status: 400 });
    }

    const updateData: any = {};
    if (type) updateData.type = type;
    if (lat !== undefined) updateData.lat = parseFloat(lat);
    if (lng !== undefined) updateData.lng = parseFloat(lng);
    if (title) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();

    const { data: updatedBin, error } = await supabase
      .from('bins')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ bin: updatedBin }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update bin' }, { status: 500 });
  }
}

// DELETE /api/bins/[id] - delete a bin
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: paramId } = await params;
    const id = parseInt(paramId);
    
    const { error } = await supabase
      .from('bins')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to delete bin' }, { status: 500 });
  }
}

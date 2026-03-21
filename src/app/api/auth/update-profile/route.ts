import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, avatar } = body;

    if (!username) {
      return NextResponse.json({ error: 'ข้อมูลไม่ครบถ้วน' }, { status: 400 });
    }

    const updateData: { avatar?: string } = {};
    if (avatar) updateData.avatar = avatar;

    const { data: updatedUser, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('username', username)
      .select()
      .single();

    if (error) {
       return NextResponse.json({ error: 'ไม่พบบัญชีผู้ใช้ หรือการอัปเดตล้มเหลว' }, { status: 404 });
    }

    const { password: _, ...userWithoutPassword } = updatedUser;
    return NextResponse.json({ user: userWithoutPassword }, { status: 200 });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}

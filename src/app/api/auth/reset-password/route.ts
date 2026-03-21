import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, otp, newPassword } = body;

    if (!email || !otp || !newPassword) {
      return NextResponse.json({ error: 'ข้อมูลไม่ครบถ้วน' }, { status: 400 });
    }

    // Verify OTP
    const { data: record, error: otpError } = await supabase
      .from('otps')
      .select('*')
      .eq('email', email)
      .eq('otp', otp)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (otpError || !record) {
      return NextResponse.json({ error: 'รหัส OTP ไม่ถูกต้อง' }, { status: 400 });
    }

    // Check expiration (10 minutes)
    const createdAt = new Date(record.created_at).getTime();
    if (Date.now() - createdAt > 10 * 60 * 1000) {
      return NextResponse.json({ error: 'รหัส OTP หมดอายุแล้ว กรุณาขอใหม่' }, { status: 400 });
    }

    // Update user password
    const { error: updateError } = await supabase
      .from('users')
      .update({ password: newPassword })
      .eq('email', email);

    if (updateError) {
      return NextResponse.json({ error: 'ไม่พบบัญชีผู้ใช้ หรือเกิดข้อผิดพลาดในการอัปเดต' }, { status: 500 });
    }

    // Remove used OTP
    await supabase.from('otps').delete().eq('id', record.id);

    return NextResponse.json({ message: 'รีเซ็ตรหัสผ่านสำเร็จ' }, { status: 200 });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}

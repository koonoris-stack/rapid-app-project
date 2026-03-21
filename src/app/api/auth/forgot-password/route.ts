import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'กรุณาระบุอีเมล' }, { status: 400 });
    }

    // Check if user with this email exists
    const { data: user, error: fetchError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .single();

    if (fetchError || !user) {
      return NextResponse.json({ error: 'ไม่พบบัญชีที่ใช้อีเมลนี้' }, { status: 404 });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP to otps table
    const { error: insertError } = await supabase
      .from('otps')
      .insert([{ email, otp }]);

    if (insertError) {
      throw insertError;
    }

    // Send OTP via Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Near Me Garbage App" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'รหัส OTP สำหรับรีเซ็ตรหัสผ่าน',
      html: `
        <div style="font-family: sans-serif; max-width: 400px; margin: auto; padding: 24px; background: #111; color: #fff; border-radius: 12px;">
          <h2 style="color: #22c55e;">🔐 รีเซ็ตรหัสผ่าน</h2>
          <p>คุณได้ขอรีเซ็ตรหัสผ่านสำหรับแอป <strong>Near Me Garbage</strong></p>
          <p>รหัส OTP ของคุณคือ:</p>
          <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; text-align: center; padding: 16px; background: #222; border-radius: 8px; color: #22c55e;">
            ${otp}
          </div>
          <p style="color: #aaa; margin-top: 16px;">รหัสนี้จะหมดอายุใน 10 นาที</p>
        </div>
      `,
    });

    return NextResponse.json({ message: 'ส่ง OTP ไปยังอีเมลของคุณแล้ว' }, { status: 200 });

  } catch (error: any) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'ไม่สามารถส่ง OTP ได้ กรุณาลองใหม่อีกครั้ง' }, { status: 500 });
  }
}

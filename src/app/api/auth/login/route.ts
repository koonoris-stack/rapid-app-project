import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
    }

    // Find user by username (stored as email field for legacy admin) or by email field
    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .or(`username.eq.${email},email.eq.${email}`)
      .eq('password', password);

    if (error || !users || users.length === 0) {
      return NextResponse.json({ error: 'Username หรือรหัสผ่านไม่ถูกต้อง' }, { status: 401 });
    }

    const user = users[0];
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json({ user: userWithoutPassword }, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if username or email already exists
    const { data: existingUsers, error: checkError } = await supabase
      .from('users')
      .select('username, email')
      .or(`username.eq.${username},email.eq.${email}`);

    if (checkError) {
      return NextResponse.json({ error: 'Database error while checking existing users' }, { status: 500 });
    }

    if (existingUsers && existingUsers.length > 0) {
      const usernameExists = existingUsers.some(u => u.username === username);
      const emailExists = existingUsers.some(u => u.email === email);

      if (usernameExists) {
        return NextResponse.json({ error: 'Username นี้ถูกใช้แล้ว' }, { status: 400 });
      }
      if (emailExists) {
        return NextResponse.json({ error: 'Email นี้ถูกใช้แล้ว' }, { status: 400 });
      }
    }

    const newUser = {
      username,
      email,
      password,
      role: 'user',
      avatar: null,
    };

    const { data: insertedUser, error: insertError } = await supabase
      .from('users')
      .insert([newUser])
      .select()
      .single();

    if (insertError) {
      console.error('Insert Error:', insertError);
      return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
    }

    // Send the welcome email
    await sendWelcomeEmail(email, username);

    const { password: _, ...userWithoutPassword } = insertedUser;
    return NextResponse.json({ user: userWithoutPassword }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

import nodemailer from 'nodemailer';

// Configure the SMTP transporter using environment variables
// It assumes a generic SMTP setup (e.g., Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this if using another provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Sends a welcome email to the newly registered user.
 * @param email The user's email address
 * @param username The user's username
 */
export async function sendWelcomeEmail(email: string, username: string) {
  try {
    // Basic validation to prevent crashes if env vars are missing
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('⚠️ Missing EMAIL_USER or EMAIL_PASS environment variables. Skipping email send.');
      return;
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #22c55e; margin: 0;">Near Me Garbage</h1>
          <p style="color: #666; font-size: 14px; margin-top: 5px;">ค้นหาถังขยะใกล้ตัวคุณ จัดการขยะอย่างถูกวิธี</p>
        </div>
        
        <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
          <h2 style="color: #333; margin-top: 0;">ยินดีต้อนรับคุณ ${username} 🎉</h2>
          <p style="color: #555; line-height: 1.6;">
            ขอบคุณที่ร่วมเป็นส่วนหนึ่งกับ <strong>Near Me Garbage</strong> เพื่อช่วยกันแบ่งปันจุดทิ้งขยะและจัดการขยะอย่างถูกวิธี! 
          </p>
          <p style="color: #555; line-height: 1.6;">
            บัญชีของคุณ (<strong>${email}</strong>) ได้รับการลงทะเบียนเรียบร้อยแล้ว ตอนนี้คุณสามารถเข้าสู่ระบบและเริ่มใช้งานฟีเจอร์ต่างๆ ได้เลยครับ เช่น
          </p>
          <ul style="color: #555; line-height: 1.6; padding-left: 20px;">
            <li>ค้นหาจุดตั้งถังขยะใกล้ตัว 🗺️</li>
            <li>ดูประเภทขยะผ่านถัง 4 สี 🟢🟡🔵🔴</li>
            <li>ถาม-ตอบ กับ AI ผู้ช่วยแยกขยะ 🤖</li>
          </ul>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/login" style="background-color: #22c55e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              เข้าสู่ระบบทันที
            </a>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
          <p>หากคุณไม่ได้เป็นผู้สมัครบัญชีนี้ กรุณาละเว้นอีเมลฉบับนี้</p>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"Near Me Garbage" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "ยินดีต้อนรับสู่แอปพลิเคชัน Near Me Garbage ♻️",
      text: `ยินดีต้อนรับคุณ ${username} ขอบคุณที่สมัครสมาชิก Near Me Garbage!`,
      html: htmlContent,
    });

    console.log('✅ Welcome email sent successfully: %s', info.messageId);
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    // We do not throw the error because we don't want to block the registration flow 
    // if the email service is temporarily down or misconfigured.
  }
}

const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testMail() {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Near Me Garbage" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: 'Test OTP setup',
      text: 'If you receive this, nodemailer is working locally.',
    });
    console.log('SUCCESS');
  } catch (error) {
    console.error('ERROR:', error);
  }
}

testMail();

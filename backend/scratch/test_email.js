require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('Testing email with:', process.env.EMAIL_USER);
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'Suthali Email Test',
    text: 'If you see this, email sending is working!'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
    console.log('Response:', info.response);
  } catch (error) {
    console.error('Email sending failed:');
    console.error(error);
    
    if (error.code === 'EAUTH') {
      console.log('\n--- DIAGNOSIS: AUTHENTICATION ERROR ---');
      console.log('1. Check if the App Password is correct (no spaces needed, but 16 chars).');
      console.log('2. Ensure 2-Step Verification is ON in your Google Account.');
      console.log('3. Ensure you generated a new "App Password" for "Mail".');
    }
  }
}

testEmail();

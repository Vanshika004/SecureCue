const cron = require('node-cron');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const { checkBreaches } = require('../services/hibpService');

// Configure Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail', // or your preferred service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Run every day at midnight (0 0 * * *)
// For testing purposes, you can change it to run every minute: '* * * * *'
cron.schedule('0 0 * * *', async () => {
  console.log('Running daily breach check job...');
  try {
    // We don't have the raw email to check against the HIBP API directly here, 
    // because we hashed it for privacy.
    // In a real-world scenario where you must monitor, you have two choices:
    // 1. Store the email encrypted (reversible) instead of hashed.
    // 2. The user has to provide it when logging in to trigger checks.
    // For the sake of this assignment/portfolio, let's assume we fetch all users 
    // and if we had an encrypted email we would decrypt and check.
    // Since we only have hashed emails in User schema currently, we can't do a background
    // check on HIBP without the plain email. 
    
    // To solve this for the portfolio, we can either:
    // - Add an encrypted email field.
    // - Or simulate the job running.
    
    console.log('Cron job executed. Note: To fully implement background HIBP checks, emails must be stored using reversible encryption rather than one-way hashing.');

  } catch (error) {
    console.error('Error in cron job:', error.message);
  }
});

// Helper function to send email alert
exports.sendAlertEmail = async (email, newBreaches) => {
  try {
    const breachNames = newBreaches.map(b => b.Name).join(', ');
    
    // Create an ethereal test account on the fly if no real credentials are set
    let activeTransporter = transporter;
    const isMockEmail = !process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@gmail.com';
    
    if (isMockEmail) {
      console.log('No SMTP credentials found. Creating a temporary Ethereal test account...');
      const testAccount = await nodemailer.createTestAccount();
      activeTransporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }
    
    const mailOptions = {
      from: isMockEmail ? '"SecureCue Alerts" <alerts@securecue.net>' : process.env.EMAIL_USER,
      to: email,
      subject: `🚨 SecureCue Alert: New Data Breach Detected (${breachNames})`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #030712; color: #ecfeff; border: 1px solid #164e63; border-radius: 5px;">
          <h2 style="color: #ec4899; text-transform: uppercase; border-bottom: 1px solid #831843; padding-bottom: 10px;">Action Required: New Data Breach Detected</h2>
          <p>User Identity: ${email}</p>
          <p>We detected that your vector was recently exposed in the following compromised dataset(s):</p>
          <ul style="background-color: #4c1d9520; padding: 15px; border-left: 4px solid #be185d; list-style-type: none;">
            ${newBreaches.map(b => `<li style="margin-bottom: 10px;"><strong>${b.Name}</strong><br/>Exposed Data: <span style="color: #f472b6;">${b.DataClasses.join(', ')}</span></li>`).join('')}
          </ul>
          <h3 style="color: #2dd4bf; text-transform: uppercase; margin-top: 25px;">Required Countermeasures:</h3>
          <ol style="line-height: 1.8;">
            <li><strong>Change your password</strong> on ${breachNames} immediately.</li>
            <li>If you use the same password anywhere else, change it there too.</li>
            <li>Enable Two-Factor Authentication (2FA) if available.</li>
          </ol>
          <br/>
          <div style="text-align: center; margin-top: 30px;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard" style="background-color: #06b6d4; color: #030712; padding: 12px 25px; text-decoration: none; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">Initiate Override</a>
          </div>
          <br/><br/>
          <p style="color: #4b5563; font-size: 11px; text-transform: uppercase;">End of transmission<br/>SECURE_CUE // ALL SYSTEMS OPERATIONAL</p>
        </div>
      `
    };

    const info = await activeTransporter.sendMail(mailOptions);
    console.log(`Alert email sent to ${email}`);
    
    if (isMockEmail) {
      console.log('----------------------------------------------------');
      console.log('✉️ TEST EMAIL GENERATED! View it in your browser here:');
      console.log(nodemailer.getTestMessageUrl(info));
      console.log('----------------------------------------------------');
    }
    
  } catch (error) {
    console.error('Failed to send alert email:', error);
  }
};

# 📧 Gmail SMTP Setup Guide

## Quick Setup (5 minutes)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Click **Security** in the left sidebar
3. Scroll to "**How you sign in to Google**"
4. Enable **2-Step Verification** if not already enabled
5. Follow the setup wizard

### Step 2: Generate App Password
1. After enabling 2FA, go back to **Security**
2. Scroll to "**How you sign in to Google**"
3. Click on **App passwords** (or go to https://myaccount.google.com/apppasswords)
4. Select App: **Mail**
5. Select Device: **Other (Custom name)**
6. Enter name: `FinSight App`
7. Click **Generate**
8. **Copy the 16-character password** (remove spaces)

### Step 3: Update Your .env File
Open `server/.env` and update these lines:

```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password-here
EMAIL_FROM=FinSight <your-email@gmail.com>
```

**Example:**
```env
EMAIL_SERVICE=gmail
EMAIL_USER=john.doe@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
EMAIL_FROM=FinSight <john.doe@gmail.com>
```

### Step 4: Restart the Server
Stop the server (`Ctrl+C`) and run:
```bash
cd server
npm run dev
```

### Step 5: Test It!
1. Go to the Signup page
2. Enter your details
3. Check your Gmail inbox for the OTP code
4. You should receive an email within seconds!

## Troubleshooting

### "Invalid credentials" error
- Make sure you're using the **App Password**, not your regular Gmail password
- Remove any spaces from the App Password
- Double-check the email address matches your Gmail

### "Less secure app access" error
- This is not needed with App Passwords
- App Passwords automatically work without enabling "less secure apps"

### Email not received
- Check your spam/junk folder
- Verify the email address is correct
- Make sure 2FA is enabled on your Google account
- Try creating a new App Password

### Still having issues?
- The server terminal will show detailed error messages
- Check the logs for any authentication errors
- Ensure your .env file has no extra spaces or quotes around values

## Switching Back to Test Mode

To use Ethereal (fake emails) for testing:
```env
EMAIL_SERVICE=ethereal
```

Restart the server and it will use test emails again.

## Alternative Email Services

If you don't want to use Gmail, you can use:
- **SendGrid** (100 free emails/day)
- **Mailgun** (Great for production)
- **AWS SES** (Very cheap, but requires AWS setup)
- **Resend** (Modern, developer-friendly)

Let me know if you want instructions for any of these!

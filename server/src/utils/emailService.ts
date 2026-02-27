import nodemailer from 'nodemailer';

// Create a transporter based on environment configuration
let transporter: nodemailer.Transporter;

const createTransporter = async () => {
    if (transporter) return transporter;

    const emailService = process.env.EMAIL_SERVICE || 'ethereal';

    if (emailService === 'gmail') {
        // Use Gmail SMTP for production
        console.log('📧 Email Service: Gmail SMTP (Production)');

        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
            console.error('⚠️ ERROR: EMAIL_USER and EMAIL_PASSWORD must be set in .env file for Gmail!');
            throw new Error('Email credentials not configured');
        }

        transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD, // Use App Password, not regular password
            },
        });

        console.log('✅ Gmail SMTP configured for:', process.env.EMAIL_USER);
    } else {
        // Use Ethereal for development/testing
        console.log('📧 Email Service: Ethereal (Testing)');
        const testAccount = await nodemailer.createTestAccount();

        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });

        console.log('✅ Ethereal Email Initialized');
    }

    return transporter;
};

export const sendOtpEmail = async (to: string, otp: string) => {
    // Sending OTP email
    const mailTransporter = await createTransporter();
    const emailService = process.env.EMAIL_SERVICE || 'ethereal';
    const fromAddress = process.env.EMAIL_FROM || '"FinSight Security" <security@finsight.com>';

    try {
        const info = await mailTransporter.sendMail({
            from: fromAddress,
            to: to,
            subject: 'Your Verification Code - FinSight',
            text: `Your verification code is: ${otp}. It expires in 5 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px; background-color: #f8fafc;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <h1 style="color: #0f172a; margin: 0;">FinSight</h1>
                        <p style="color: #64748b; margin: 5px 0;">Personal Finance Management</p>
                    </div>
                    
                    <h2 style="color: #0f172a; text-align: center;">Verify Your Email</h2>
                    <p style="color: #475569; font-size: 16px;">Welcome to FinSight! Please use the following code to complete your registration:</p>
                    
                    <div style="background: linear-gradient(135deg, #0ea5e9, #2563eb); color: white; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; border-radius: 8px; margin: 30px 0; letter-spacing: 8px;">
                        ${otp}
                    </div>
                    
                    <p style="color: #64748b; font-size: 14px; text-align: center; margin-top: 20px;">
                        This code will expire in <strong>5 minutes</strong>.
                    </p>
                    
                    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
                    
                    <p style="color: #94a3b8; font-size: 12px; text-align: center;">
                        If you didn't request this code, please ignore this email.
                    </p>
                </div>
            `,
        });

        console.log(`📨 Email sent to: ${to}`);
        console.log(`📧 Message ID: ${info.messageId}`);

        if (emailService === 'ethereal') {
            console.log(`🔗 Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
        } else {
            console.log(`✅ Real email sent via Gmail`);
        }

        return info;
    } catch (error) {
        console.error('❌ FAILED TO SEND EMAIL ❌');
        console.error('Error details:', error);
        throw error;
    }
};
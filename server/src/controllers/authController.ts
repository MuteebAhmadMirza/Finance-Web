import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { Otp } from '../models/Otp';
import { sendOtpEmail } from '../utils/emailService';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.passwordHash);

        if (!isValidPassword) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const secret = process.env.JWT_SECRET || 'finance-app-secret-key-2024';

        const token = jwt.sign(
            { id: user._id.toString(), email: user.email },
            secret,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error during login', error });
    }
};

// Step 1: Initialize Signup (Send OTP)
export const initSignup = async (req: Request, res: Response) => {
    try {
        const { email } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Log OTP to console for testing
        console.log('═══════════════════════════════════════');
        console.log('📧 SIGNUP OTP FOR:', email);
        console.log('🔑 OTP CODE:', otp);
        console.log('═══════════════════════════════════════');

        // Save OTP to DB (upsert: update if exists)
        await Otp.findOneAndUpdate(
            { email: email.toLowerCase() },
            { otp, createdAt: new Date() },
            { upsert: true, new: true }
        );

        // Send Email
        await sendOtpEmail(email, otp);

        res.json({ message: 'OTP sent to email' });
    } catch (error) {
        console.error('Init Signup Error:', error);
        res.status(500).json({ message: 'Error sending OTP', error });
    }
};

// Step 2: Complete Signup (Verify OTP and Create User)
export const completeSignup = async (req: Request, res: Response) => {
    try {
        const { name, email, password, otp } = req.body;

        // Verify OTP
        const otpRecord = await Otp.findOne({ email: email.toLowerCase(), otp });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Check if user already exists (double check)
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email: email.toLowerCase(),
            passwordHash
        });

        await newUser.save();

        // Delete OTP
        await Otp.deleteOne({ _id: otpRecord._id });

        // Generate JWT token
        const token = jwt.sign(
            { id: newUser._id, email: newUser.email },
            process.env.JWT_SECRET || 'finance-app-secret-key-2024',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                avatar: newUser.avatar
            }
        });
    } catch (error) {
        console.error('Complete Signup Error:', error);
        res.status(500).json({ message: 'Error creating account', error });
    }
};

// Legacy register (optional, can be removed or kept for other clients)
export const register = async (req: Request, res: Response) => {
    res.status(400).json({ message: 'Please use the new OTP signup flow' });
};

// Update Profile
export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, email, currentPassword, newPassword } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update Name
        if (name) user.name = name;

        // Update Email (if changed, check uniqueness)
        if (email && email.toLowerCase() !== user.email) {
            const existingUser = await User.findOne({ email: email.toLowerCase() });
            if (existingUser) {
                return res.status(400).json({ message: 'Email already in use' });
            }
            user.email = email.toLowerCase();
        }

        // Update Password
        if (newPassword) {
            if (!currentPassword) {
                return res.status(400).json({ message: 'Current password is required to set a new password' });
            }
            const isValidPassword = await bcrypt.compare(currentPassword, user.passwordHash);
            if (!isValidPassword) {
                return res.status(400).json({ message: 'Incorrect current password' });
            }
            user.passwordHash = await bcrypt.hash(newPassword, 10);
        }

        await user.save();

        res.json({
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                avatar: user.avatar
            },
            message: 'Profile updated successfully'
        });
    } catch (error) {
        console.error('Update Profile Error:', error);
        res.status(500).json({ message: 'Error updating profile', error });
    }
};

// Forgot Password (Send OTP)
export const forgotPassword = async (req: Request, res: Response) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            // Don't reveal if user exists
            return res.json({ message: 'If an account exists, an OTP has been sent.' });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Log OTP to console for testing
        console.log('═══════════════════════════════════════');
        console.log('🔐 PASSWORD RESET OTP FOR:', email);
        console.log('🔑 OTP CODE:', otp);
        console.log('═══════════════════════════════════════');

        await Otp.findOneAndUpdate(
            { email: email.toLowerCase() },
            { otp, createdAt: new Date() },
            { upsert: true, new: true }
        );

        await sendOtpEmail(email, otp);

        res.json({ message: 'OTP sent to email' });
    } catch (error) {
        console.error('Forgot Password Error:', error);
        res.status(500).json({ message: 'Error sending OTP', error });
    }
};

// Reset Password (Verify OTP and Update Password)
export const resetPassword = async (req: Request, res: Response) => {
    try {
        const { email, otp, newPassword } = req.body;

        const otpRecord = await Otp.findOne({ email: email.toLowerCase(), otp });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.passwordHash = await bcrypt.hash(newPassword, 10);
        await user.save();

        await Otp.deleteOne({ _id: otpRecord._id });

        res.json({ message: 'Password reset successfully' });
    } catch (error) {
        console.error('Reset Password Error:', error);
        res.status(500).json({ message: 'Error resetting password', error });
    }
};

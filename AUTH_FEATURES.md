# 🔐 Authentication & Profile Features

## Overview
Enhanced authentication system with OTP verification, password recovery, and user profile management.

## ✨ New Features

### 1. OTP-Based Signup
- **Flow:** User enters details -> System sends OTP via Email -> User verifies OTP -> Account created.
- **Security:** Prevents fake email registrations.
- **Implementation:** Uses `nodemailer` with Ethereal Email (for dev/test).

### 2. Password Recovery
- **Flow:** User requests reset -> System sends OTP -> User verifies OTP & sets new password.
- **Access:** "Forgot Password?" link on Login page.

### 3. Profile Management
- **Page:** `/profile` (accessible via Sidebar "Settings" or User Avatar).
- **Features:** Update Name, Email, and Change Password.
- **Security:** Requires current password to set a new one.

### 4. UI Improvements
- **Input Styling:** Fixed white background issue on browser autofill.
- **Mobile:** Fully responsive designs for all auth pages.

## 🛠️ Technical Details
- **Backend:**
    - `POST /auth/signup-init`: Sends OTP.
    - `POST /auth/signup-complete`: Verifies OTP & creates user.
    - `POST /auth/forgot-password`: Sends OTP.
    - `POST /auth/reset-password`: Resets password.
    - `PUT /auth/profile`: Updates user info.
    - **Models:** Added `Otp` model (expires in 5 mins).
    - **Utils:** Added `emailService.ts` for sending emails.

- **Frontend:**
    - `Signup.tsx`: 2-step form.
    - `ForgotPassword.tsx`: 2-step form.
    - `Profile.tsx`: User settings form.
    - `AuthContext.tsx`: Updated to support new auth flows.

## 📧 Testing Emails
Since we are using **Ethereal Email** for development:
1. Trigger an email (Signup or Forgot Password).
2. Check the **Server Terminal**.
3. You will see a log: `🔗 Preview URL: https://ethereal.email/...`
4. Click the link to view the OTP.

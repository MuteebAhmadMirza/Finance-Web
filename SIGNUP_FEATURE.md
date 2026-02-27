# 🆕 Signup Feature Added

## Overview
A full user registration flow has been implemented, allowing new users to create accounts.

## ✨ Features
- **Registration Page:** A beautiful, responsive signup page matching the login design.
- **Form Validation:** Client-side validation for required fields and password length.
- **API Integration:** Connects to the backend `/api/auth/register` endpoint.
- **Auto-Login:** Automatically logs the user in and redirects to the dashboard upon successful registration.
- **Error Handling:** Displays server-side errors (e.g., "User already exists") directly on the form.

## 🛠️ Components Created/Modified
- `client/src/pages/Signup.tsx`: New signup page component.
- `client/src/services/api.ts`: Added `registerRequest` function.
- `client/src/context/AuthContext.tsx`: Added `register` method to context.
- `client/src/App.tsx`: Added `/signup` route.
- `client/src/pages/Login.tsx`: Added link to Signup page.

## 🚀 How to Use
1. Go to the **Login Page**.
2. Click the **"Sign up"** link at the bottom.
3. Enter your **Name**, **Email**, and **Password**.
4. Click **"Create Account"**.
5. You will be redirected to the Dashboard!

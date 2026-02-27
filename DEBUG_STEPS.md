# 🔍 Step-by-Step Debugging Guide

## Follow These Steps IN ORDER:

### Step 1: Check if Database Has Data

Open your browser and go to:
```
http://localhost:5000/api/debug/check-data
```

**What you should see:**
```json
{
  "userCount": 1,
  "expenseCount": 14,
  "sampleUser": { ... },
  "sampleExpenses": [ ... ]
}
```

**If you see `userCount: 0` or `expenseCount: 0`:**
→ Run this command in server directory:
```bash
npm run seed
```

---

### Step 2: Check Server Logs

Look at your **server terminal** (where `npm run dev` is running).

You should see:
```
✅ MongoDB Connected Successfully
📊 Database: finance-app
Server is running on port 5000
```

**If you see errors** → Copy the error message and let me know

---

### Step 3: Try to Login

1. Go to `http://localhost:5173/` in your browser
2. Open **Browser DevTools** (Press F12)
3. Go to **Console** tab
4. Try to login with:
   - Email: `muteeb@example.com`
   - Password: `password123`

**Watch the server terminal** - you should see:
```
🔐 Login attempt for: muteeb@example.com
👤 User found: Yes
🔑 Password valid: true
✅ Login successful, user ID: [some ID]
```

**In browser console**, check for errors.

---

### Step 4: After Login - Check Network Tab

1. In DevTools, go to **Network** tab
2. Navigate to Dashboard or Expenses page
3. Look for request to `/api/expenses`
4. Click on it and check:
   - **Status**: Should be `200 OK`
   - **Response**: Should show array of expenses

**In server terminal**, you should see:
```
🔍 GET /expenses - User ID: [some ID]
✅ Found expenses: 14
```

---

### Step 5: Check Local Storage

In browser DevTools:
1. Go to **Application** tab
2. Click **Local Storage** → `http://localhost:5173`
3. Check for:
   - `fs_token` - should have a long string
   - `fs_user` - should have user data

**If missing** → Logout and login again

---

## 🐛 Common Issues & Fixes:

### Issue: "userCount: 0" in debug endpoint
**Fix:**
```bash
cd server
npm run seed
```

### Issue: Login fails with "Invalid credentials"
**Check server logs** - it will tell you if:
- User not found → Run `npm run seed`
- Password invalid → Use `password123`

### Issue: Login works but no data shows
**Check server logs when loading page** - look for:
```
🔍 GET /expenses - User ID: undefined
```
If user ID is `undefined` → JWT token issue

**Fix:** Logout, clear browser cache, login again

### Issue: "Network Error" in browser
**Check:**
- Server is running on port 5000
- No firewall blocking
- CORS is enabled

---

## 📋 Checklist:

Run through this checklist:

- [ ] Server is running (`npm run dev` in server folder)
- [ ] Client is running (`npm run dev` in client folder)
- [ ] MongoDB shows "Connected Successfully"
- [ ] Debug endpoint shows data exists
- [ ] Can login without errors
- [ ] Browser has `fs_token` in localStorage
- [ ] Network tab shows 200 responses

---

## 🆘 If Still Not Working:

**Do this:**

1. **Stop both servers** (Ctrl+C)

2. **Clear everything:**
```bash
# In server terminal
cd server
npm run seed

# Wait for "Database seeded successfully"
```

3. **Restart servers:**
```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client  
cd client
npm run dev
```

4. **In browser:**
   - Clear all site data (DevTools → Application → Clear storage)
   - Refresh page
   - Login with: `muteeb@example.com` / `password123`

5. **Watch server terminal** for the emoji logs I added

---

## 📸 What to Share:

If still not working, share:
1. Screenshot of `http://localhost:5000/api/debug/check-data`
2. Server terminal output (the emoji logs)
3. Browser console errors (if any)
4. Network tab showing the `/api/expenses` request

This will help me identify exactly where the issue is!

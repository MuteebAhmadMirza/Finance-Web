# 🔍 Troubleshooting - No Data Showing

## Quick Checks:

### 1. Check if data exists in database
Open your browser and go to:
```
http://localhost:5000/api/debug/check-data
```

You should see:
```json
{
  "userCount": 1,
  "expenseCount": 14,
  "sampleUser": { ... },
  "sampleExpenses": [ ... ]
}
```

If counts are 0, run: `npm run seed` in the server directory

---

### 2. Check if you're logged in
Open browser console (F12) and check localStorage:
```javascript
localStorage.getItem('fs_token')
localStorage.getItem('fs_user')
```

Both should have values. If not, you need to login.

---

### 3. Check network requests
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to load a page (e.g., Expenses)
4. Look for API calls to `/api/expenses`
5. Check the response:
   - **401 Unauthorized**: Token issue, try logging out and back in
   - **500 Error**: Server error, check server logs
   - **Empty array []**: User ID mismatch

---

### 4. Check server logs
Look at your server terminal for errors when you try to load data.

---

### 5. Try logging out and back in
1. Click logout in sidebar
2. Login again with:
   - Email: `muteeb@example.com`
   - Password: `password123`

---

### 6. Clear browser data and retry
1. Open DevTools (F12)
2. Application tab → Storage → Clear site data
3. Refresh page
4. Login again

---

## Common Issues:

### Issue: "401 Unauthorized" errors
**Fix:** The JWT token is invalid or expired
- Logout and login again
- Check that JWT_SECRET in `.env` matches

### Issue: Empty arrays [] returned
**Fix:** User ID mismatch between token and database
- Run `npm run seed` to recreate data
- Logout and login again

### Issue: "Network Error"
**Fix:** Server not running or CORS issue
- Check server is running on port 5000
- Check no firewall blocking

---

## Manual Database Check (MongoDB Atlas):

1. Go to https://cloud.mongodb.com/
2. Click "Browse Collections"
3. Select `finance-app` database
4. Check `users` collection - should have 1 user
5. Check `expenses` collection - should have 14 entries
6. Verify the `userId` field in expenses matches the `_id` in users

---

## If Still Not Working:

Run these commands in order:

```bash
# 1. Stop servers (Ctrl+C in both terminals)

# 2. Re-seed database
cd server
npm run seed

# 3. Start server
npm run dev

# 4. In another terminal, start client
cd client
npm run dev

# 5. Open browser, clear cache, and login
```

---

## Debug Endpoint Results:

If `/api/debug/check-data` shows:
- `userCount: 0` → Run `npm run seed`
- `expenseCount: 0` → Run `npm run seed`
- Data exists but not showing → JWT/Auth issue, logout and login

Let me know what you see at `http://localhost:5000/api/debug/check-data`!

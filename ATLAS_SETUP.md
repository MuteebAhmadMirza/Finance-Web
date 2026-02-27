# MongoDB Atlas Setup Guide - Step by Step

## Step 1: Create MongoDB Atlas Account

1. **Go to MongoDB Atlas**
   - Open your browser and visit: https://www.mongodb.com/cloud/atlas/register
   
2. **Sign Up**
   - You can sign up with:
     - Google account (fastest)
     - GitHub account
     - Email and password
   
3. **Complete Registration**
   - Fill in your details
   - Verify your email if using email signup

---

## Step 2: Create Your First Cluster (FREE)

1. **After logging in, you'll see "Create a Deployment"**
   - Click on **"Create"** or **"Build a Database"**

2. **Choose Deployment Type**
   - Select **"M0 FREE"** (Shared cluster)
   - This gives you:
     - 512 MB storage (plenty for learning)
     - Shared RAM
     - No credit card required!

3. **Choose Cloud Provider & Region**
   - **Provider**: AWS, Google Cloud, or Azure (any works fine)
   - **Region**: Choose the one closest to you for better speed
     - For Pakistan: Singapore (ap-southeast-1) or Mumbai (ap-south-1)
   - Click **"Create Deployment"**

4. **Security Quickstart**
   
   **A. Create Database User**
   - Username: `financeapp` (or your choice)
   - Password: Click "Autogenerate Secure Password" and **SAVE IT**
   - Or create your own password (remember it!)
   - Click **"Create User"**

   **B. Add IP Address**
   - You'll see "Where would you like to connect from?"
   - For development, click **"Add My Current IP Address"**
   - Or click **"Allow Access from Anywhere"** (0.0.0.0/0)
     - ⚠️ Only for development! Not for production.
   - Click **"Add Entry"**

5. **Finish and Close**
   - Click **"Finish and Close"**
   - Then click **"Go to Database"**

---

## Step 3: Get Your Connection String

1. **On the Database Deployments page**
   - You'll see your cluster (usually named "Cluster0")
   - Click the **"Connect"** button

2. **Choose Connection Method**
   - Select **"Drivers"**
   - Driver: **Node.js**
   - Version: **5.5 or later**

3. **Copy Your Connection String**
   - You'll see something like:
   ```
   mongodb+srv://financeapp:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   
4. **Replace `<password>`**
   - Replace `<password>` with your actual database user password
   - Example:
   ```
   mongodb+srv://financeapp:MySecurePass123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

5. **Add Database Name**
   - Add `/finance-app` before the `?` in the URL:
   ```
   mongodb+srv://financeapp:MySecurePass123@cluster0.xxxxx.mongodb.net/finance-app?retryWrites=true&w=majority
   ```

---

## Step 4: Configure Your Application

1. **Create `.env` file** in `server` directory (if not exists)
   ```bash
   # In your terminal, from the server directory:
   # Windows:
   type nul > .env
   
   # Mac/Linux:
   touch .env
   ```

2. **Add Your Connection String to `.env`**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://financeapp:YourPassword@cluster0.xxxxx.mongodb.net/finance-app?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-to-random-string
   ```

   **Important Notes:**
   - Replace `YourPassword` with your actual password
   - Replace `cluster0.xxxxx` with your actual cluster URL
   - Keep the `/finance-app` database name
   - Change `JWT_SECRET` to a random string

3. **Save the file**

---

## Step 5: Test the Connection

1. **Restart Your Server**
   - Stop the current server (Ctrl+C in terminal)
   - Start it again:
   ```bash
   npm run dev
   ```

2. **Look for Success Message**
   You should see:
   ```
   ✅ MongoDB Connected Successfully
   📊 Database: finance-app
   Server is running on port 5000
   ```

3. **If You See Errors:**
   
   **Error: "MongooseServerSelectionError"**
   - Check your internet connection
   - Verify the connection string is correct
   - Make sure you replaced `<password>` with actual password
   - Check if your IP is whitelisted in Atlas

   **Error: "Authentication failed"**
   - Password is incorrect
   - Go back to Atlas → Database Access → Edit User → Reset Password

   **Error: "Network timeout"**
   - Your IP might not be whitelisted
   - Go to Atlas → Network Access → Add IP Address

---

## Step 6: Verify in MongoDB Atlas Dashboard

1. **Go to Atlas Dashboard**
   - Click on **"Database"** in the left sidebar
   - Click **"Browse Collections"** on your cluster

2. **You Should See:**
   - Database: `finance-app`
   - Collections will appear as you use the app (expenses, incomes, etc.)

---

## Quick Checklist

- [ ] Created MongoDB Atlas account
- [ ] Created FREE M0 cluster
- [ ] Created database user with password
- [ ] Whitelisted IP address (or allowed all IPs for dev)
- [ ] Copied connection string
- [ ] Created `.env` file in server directory
- [ ] Added `MONGODB_URI` with correct password
- [ ] Restarted server
- [ ] Saw "MongoDB Connected Successfully" message

---

## What's Next?

Once connected, you're ready to:
1. ✅ Update all controllers to use MongoDB
2. ✅ Create a seed script to populate initial data
3. ✅ Test your app with real database

---

## Pro Tips

1. **Bookmark Your Atlas Dashboard**: You'll use it to view data
2. **Save Your Password**: Store it in a password manager
3. **Monitor Usage**: Atlas shows you storage and connection stats
4. **Upgrade Later**: You can upgrade to paid tiers when needed

---

## Need Help?

If you encounter any issues:
1. Check the error message in your terminal
2. Verify your `.env` file has no typos
3. Make sure there are no spaces around the `=` in `.env`
4. Ensure your password doesn't contain special characters that need URL encoding

**Special Characters in Password?**
If your password has `@`, `#`, `%`, etc., you need to URL encode them:
- `@` becomes `%40`
- `#` becomes `%23`
- `%` becomes `%25`

Or just regenerate a password without special characters!

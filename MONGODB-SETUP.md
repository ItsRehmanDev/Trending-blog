# 🔧 MongoDB Setup Guide - Fix "Database Not Connected" Error

## ❌ Problem

When you try to signup, you see: **"Database connection failed"**

## ✅ Solution (3 Easy Steps)

### Step 1: Get Your MongoDB Password

1. Go to **MongoDB Atlas**: https://cloud.mongodb.com/
2. **Login** with your account
3. Click on **"Database Access"** in the left sidebar
4. Find user: `itsrehmandevi_db_user`

**Option A: View Existing Password**

- If you saved the password when creating the user, use that

**Option B: Create New Password**

- Click **"Edit"** next to the user
- Click **"Edit Password"**
- Choose **"Autogenerate Secure Password"** or enter your own
- **COPY THE PASSWORD** (you'll need it!)
- Click **"Update User"**

---

### Step 2: Update .env.local File

1. Open file: `d:\BLOG\.env.local`
2. Find this line:

```env
MONGODB_URI=mongodb+srv://itsrehmandevi_db_user:trending-blog@trending-blog.joqgay5.mongodb.net/?appName=TRENDING-BLOG
```

3. Replace `trending-blog` with your **actual password**:

```env
MONGODB_URI=mongodb+srv://itsrehmandevi_db_user:YOUR_ACTUAL_PASSWORD@trending-blog.joqgay5.mongodb.net/?appName=TRENDING-BLOG
```

**Example:**
If your password is: `Abc123XyZ456`

```env
MONGODB_URI=mongodb+srv://itsrehmandevi_db_user:Abc123XyZ456@trending-blog.joqgay5.mongodb.net/?appName=TRENDING-BLOG
```

4. **Save the file** (Ctrl+S)

---

### Step 3: Restart Dev Server

```powershell
# Stop the current server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

---

## 🧪 Test If It's Working

1. Go to: http://localhost:3000/signup
2. Fill in the form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `123456`
3. Click **"Sign Up"**

**✅ Success:** You'll see "Account created successfully!" and redirect to login page

**❌ Still Error?** See troubleshooting below

---

## 🔍 Troubleshooting

### Error: "Database authentication failed"

**Problem:** Wrong username or password  
**Fix:**

- Double-check password in .env.local
- Make sure no extra spaces before/after password
- Password is case-sensitive

### Error: "ENOTFOUND"

**Problem:** Wrong cluster URL  
**Fix:**

1. Go to MongoDB Atlas → Databases
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the full connection string
5. Paste into .env.local

### Error: "Network timeout"

**Problem:** IP address not whitelisted  
**Fix:**

1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for testing)
4. Confirm

---

## 📝 Full .env.local Example

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://itsrehmandevi_db_user:YOUR_PASSWORD_HERE@trending-blog.joqgay5.mongodb.net/?appName=TRENDING-BLOG

# JWT Secrets (change in production)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NEXTAUTH_SECRET=your-super-secret-nextauth-key-change-in-production

# Next.js URLs
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

---

## 🎯 Quick Checklist

- [ ] Got MongoDB password from Atlas
- [ ] Updated .env.local with real password
- [ ] Saved .env.local file
- [ ] Restarted dev server (`npm run dev`)
- [ ] Tested signup at http://localhost:3000/signup
- [ ] Saw success message ✅

---

## 💡 Tips

1. **Password Special Characters:** If your password has special characters like `@`, `#`, `%`, they need to be URL-encoded:

   - `@` becomes `%40`
   - `#` becomes `%23`
   - `%` becomes `%25`

   **Example:**

   - Password: `Pass@123#`
   - In .env.local: `Pass%40123%23`

2. **No Spaces:** Make sure there are no spaces in the password

3. **Keep it Secret:** Never commit `.env.local` to GitHub (it's already in `.gitignore`)

---

## 🚀 After It Works

Once signup is successful:

1. **Login** at http://localhost:3000/login
2. You'll see your **profile icon** in navbar (instead of Login/Signup buttons)
3. Click profile icon to see dropdown menu:
   - **My Profile** → Your public profile page
   - **Dashboard** → Your personal dashboard with stats
   - **Create Post** → Create new blog post
   - **Logout** → Sign out

---

## ❓ Still Need Help?

Check the terminal where `npm run dev` is running. You should see:

**✅ Good:**

```
✅ MongoDB connected successfully
✅ User created successfully: testuser
```

**❌ Error:**

```
❌ MongoDB connection error: authentication failed
```

The error message will tell you exactly what's wrong!

---

## 🎉 You're Done!

Once you see "Account created successfully", your database is connected and working! 🚀

Now you can:

- Create posts
- Like posts
- Comment on posts
- View your dashboard
- See your stats

Enjoy your blog! 📝

# 👨‍💼 Admin System Guide

## 🔐 Admin vs User Login

Your blog has **2 types of users**:

### 1. **Admin** (Administrator)

- **Role:** `admin`
- **Access:** Full control
- **Login Redirect:** `/admin` panel
- **Can:**
  - ✅ Create posts
  - ✅ Manage categories
  - ✅ View analytics
  - ✅ Delete any post
  - ✅ Manage all users
  - ✅ View admin dashboard

### 2. **Regular User**

- **Role:** `user`
- **Access:** Limited
- **Login Redirect:** `/dashboard` (personal dashboard)
- **Can:**
  - ✅ Create posts
  - ✅ Like posts
  - ✅ Comment on posts
  - ✅ View own stats
  - ❌ Cannot access admin panel

---

## 🎯 How It Works

### Login Flow:

```
User enters email & password
         ↓
   NextAuth verifies
         ↓
    Check user.role
         ↓
   ┌─────┴─────┐
   │           │
role=admin   role=user
   │           │
/admin      /dashboard
```

### Code (Already Working):

```tsx
// In app/login/page.tsx
const session = await res.json();

if (session?.user?.role === "admin") {
  router.push("/admin"); // ✅ Admin → Admin panel
} else {
  router.push("/dashboard"); // ✅ User → Dashboard
}
```

---

## 👤 Create Admin User

### Method 1: Via Database (Recommended)

**Step 1:** Register normally at `/signup`

- Username: `admin`
- Email: `admin@yourdomain.com`
- Password: (your choice)

**Step 2:** Open MongoDB Compass/Atlas

**Step 3:** Find user in `users` collection

**Step 4:** Change role:

```json
{
  "role": "user" // Change this
}
```

To:

```json
{
  "role": "admin" // Admin access
}
```

**Step 5:** Save and login again

---

### Method 2: Direct Insert (MongoDB Compass)

Insert this document in `users` collection:

```json
{
  "username": "admin",
  "email": "admin@yourdomain.com",
  "password": "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
  "role": "admin",
  "avatar": "",
  "bio": "Administrator",
  "badges": [],
  "readingStats": {
    "totalPosts": 0,
    "totalTime": 0,
    "averageSpeed": 0
  },
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Note:** Password above is hashed version of: `password`

---

## 🏷️ Categories Setup

### Default Categories:

1. **Technology** 💻

   - Color: `#778873` (Sage Green)
   - Icon: `FaLaptopCode`
   - For: Tech tutorials, coding

2. **Design** 🎨

   - Color: `#A1BC98` (Light Green)
   - Icon: `FaPalette`
   - For: UI/UX, graphics

3. **Development** ⚙️

   - Color: `#D2DCB6` (Pale Green)
   - Icon: `FaCode`
   - For: Web dev, programming

4. **Memes** 😂

   - Color: `#FFD700` (Gold)
   - Icon: `FaLaughSquint`
   - For: Funny content, humor

5. **Islamic** ☪️

   - Color: `#2E8B57` (Sea Green)
   - Icon: `FaMosque`
   - For: Islamic teachings, Quran

6. **Poetry** 📝
   - Color: `#9370DB` (Purple)
   - Icon: `FaFeatherAlt`
   - For: Shayari, verses

---

## 🚀 Add Categories to Database

### Automatic Method:

```powershell
# Run this command:
node scripts/add-categories.js
```

You'll see:

```
✅ Connected to MongoDB
✅ Added category: Technology
✅ Added category: Memes
✅ Added category: Islamic
✅ Added category: Poetry
🎉 All categories added successfully!
```

### Manual Method (MongoDB Compass):

1. Open MongoDB Compass
2. Connect to your database
3. Find `categories` collection
4. Click "Insert Document"
5. Paste:

```json
{
  "name": "Memes",
  "slug": "memes",
  "description": "Funny memes, humor, and entertainment",
  "color": "#FFD700",
  "icon": "FaLaughSquint",
  "postCount": 0,
  "viewCount": 0
}
```

Repeat for Islamic and Poetry.

---

## 📊 Admin Panel Features

### Once logged in as Admin:

#### 1. **Create Post**

- Rich text editor (TipTap)
- Image upload
- Select category
- Tags support
- SEO meta fields
- Schedule publishing

#### 2. **Manage Categories**

- Add new categories
- Edit existing ones
- Custom colors
- Custom icons

#### 3. **Analytics**

- Total users
- Total posts
- Total views
- Total likes
- Total comments
- Recent posts list
- Recent users list

#### 4. **Manage Posts** (Coming Soon)

- Edit any post
- Delete posts
- Change status (draft/published)

---

## 🔒 Protected Routes

### Admin-Only Routes:

```
/admin                    → Admin panel
/api/admin/stats          → Admin statistics
```

### User-Only Routes:

```
/dashboard                → User dashboard
/create-post              → Create new post
/api/user/dashboard       → User stats
```

### Public Routes:

```
/                         → Homepage
/login                    → Login page
/signup                   → Signup page
/post/[slug]              → View post
/user/[username]          → User profile
/search                   → Search posts
```

---

## ✅ Testing Admin System

### Test Admin Login:

1. **Create admin user** (see above)
2. **Go to:** http://localhost:3000/login
3. **Enter:**
   - Email: `admin@yourdomain.com`
   - Password: (your admin password)
4. **Click Login**
5. **Should redirect to:** http://localhost:3000/admin ✅

### Test Regular User:

1. **Register at:** http://localhost:3000/signup
2. **Login with user credentials**
3. **Should redirect to:** http://localhost:3000/dashboard ✅

---

## 🎨 Navbar Changes Based on Role

### When **NOT** logged in:

```
[Logo] [Search] [Theme] [Login] [Sign Up]
```

### When logged in as **User**:

```
[Logo] [Search] [Theme] [Profile Icon]
                         ↓
                    [My Profile]
                    [Dashboard]
                    [Create Post]
                    [Logout]
```

### When logged in as **Admin**:

```
[Logo] [Search] [Theme] [Profile Icon]
                         ↓
                    [My Profile]
                    [Admin Panel]  ← Different!
                    [Create Post]
                    [Logout]
```

---

## 🔧 Troubleshooting

### "Cannot access admin panel"

- **Check:** User role in database
- **Fix:** Change `role: "user"` to `role: "admin"`

### "Still redirecting to dashboard"

- **Fix:** Clear browser cookies
- **Fix:** Logout and login again

### "Categories not showing"

- **Fix:** Run `node scripts/add-categories.js`
- **Or:** Add manually via MongoDB Compass

---

## 💡 Tips

1. **First Login:** After changing role to admin, logout and login again
2. **Session:** NextAuth stores role in JWT token
3. **Multiple Admins:** You can have multiple admin users
4. **Change Role:** Can be done anytime in database
5. **Security:** Never share admin credentials

---

## 🎉 You're All Set!

Your admin system is **fully functional** and ready to use! 🚀

- ✅ Admin login → Admin panel
- ✅ User login → Dashboard
- ✅ Role-based access control
- ✅ Protected routes
- ✅ Categories ready (Technology, Memes, Islamic, Poetry)

**Next Steps:**

1. Update MongoDB password in `.env.local`
2. Run `node scripts/add-categories.js`
3. Create admin user
4. Login and enjoy! 📝

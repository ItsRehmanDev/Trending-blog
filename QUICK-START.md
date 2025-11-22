# 🚀 QUICK START GUIDE

## ⚡ Get Your Blog Running in 5 Minutes

### Step 1: Fix MongoDB Connection (REQUIRED)

1. Open `.env.local` file
2. Find this line:
   ```env
   MONGODB_URI=mongodb+srv://itsrehmandevi_db_user:trending-blog@trending-blog.joqgay5.mongodb.net/?appName=TRENDING-BLOG
   ```
3. Replace `trending-blog` with your actual MongoDB password
4. Save the file

**Don't have the password?**

- Go to [MongoDB Atlas](https://cloud.mongodb.com/)
- Navigate to "Database Access"
- Reset password for user `itsrehmandevi_db_user`
- Copy the new password and paste it in `.env.local`

---

### Step 2: Start Development Server

```powershell
npm run dev
```

Visit: http://localhost:3000

---

### Step 3: Create Admin Account

**Option A: Via Signup Page**

1. Go to http://localhost:3000/signup
2. Fill in details:
   - Username: admin
   - Email: admin@yourdomain.com
   - Password: (your choice)
3. Click "Sign Up"
4. Open MongoDB Compass or Atlas
5. Find the user in `users` collection
6. Change `"role": "user"` to `"role": "admin"`

**Option B: Direct Database Insert**
Use MongoDB Compass to insert:

```json
{
  "username": "admin",
  "email": "admin@yourdomain.com",
  "password": "$2a$10$YourHashedPasswordHere",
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

---

### Step 4: Login

1. Go to http://localhost:3000/login
2. Enter admin credentials
3. You'll be redirected to http://localhost:3000/admin

---

### Step 5: Create First Post

1. Click "Create Post" in admin sidebar
2. Fill in:
   - Title: "Welcome to My Blog"
   - Upload thumbnail image
   - Write content in rich text editor
   - Select category
   - Add tags
3. Click "Publish Post"

---

## 🎯 What You Can Do Now

### As Admin:

- ✅ Create posts with rich text editor
- ✅ Manage categories
- ✅ View analytics
- ✅ Access admin dashboard

### As User:

- ✅ Register and login
- ✅ Create posts (if authenticated)
- ✅ Like posts
- ✅ Comment on posts
- ✅ View personal dashboard
- ✅ See stats (posts, likes, comments)

---

## 🌐 Available Routes

| Route              | Description     | Auth Required |
| ------------------ | --------------- | ------------- |
| `/`                | Homepage        | No            |
| `/login`           | Login page      | No            |
| `/signup`          | Registration    | No            |
| `/dashboard`       | User dashboard  | Yes           |
| `/create-post`     | Create new post | Yes           |
| `/admin`           | Admin panel     | Yes (Admin)   |
| `/post/[slug]`     | View post       | No            |
| `/user/[username]` | User profile    | No            |
| `/search`          | Search posts    | No            |

---

## 🔑 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth login handler

### Posts

- `GET /api/posts` - List posts (supports pagination, filters)
- `POST /api/posts` - Create post (auth required)
- `GET /api/posts/[id]` - Get single post (slug or ObjectId)
- `PUT /api/posts/[id]` - Update post (auth required)
- `DELETE /api/posts/[id]` - Delete post (auth/admin required)

### Likes

- `POST /api/likes` - Toggle like (auth required)
- `GET /api/likes?postId=xxx` - Check if user liked post

### Comments

- `GET /api/comments?postId=xxx` - Get comments for post
- `POST /api/comments` - Create comment (auth required)

### User

- `GET /api/user/dashboard` - User stats (auth required)
- `GET /api/user/profile/[username]` - Public profile

### Admin

- `GET /api/admin/stats` - Admin statistics (admin only)

### Categories

- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category

### Upload

- `POST /api/upload` - Upload image (returns placeholder for now)

---

## 🎨 Customization

### Change Brand Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  sage: {
    DEFAULT: '#778873',     // Main brand color
    light: '#A1BC98',       // Light variant
    lighter: '#D2DCB6',     // Lighter variant
    lightest: '#F1F3E0',    // Lightest variant
  }
}
```

### Update Site Title

Edit `app/layout.tsx`:

```typescript
export const metadata = {
  title: "Your Blog Name",
  description: "Your blog description",
};
```

---

## 🐛 Troubleshooting

### "Database connection failed"

- **Fix:** Update MongoDB password in `.env.local`
- **Test:** Try registering a new user

### "Unauthorized" on protected routes

- **Fix:** Make sure you're logged in
- **Check:** Open browser DevTools > Application > Cookies > Look for `next-auth.session-token`

### Build errors

- **Run:** `npm install` to ensure all dependencies installed
- **Clear cache:** Delete `.next` folder and rebuild

### Images not uploading

- **Current:** Returns placeholder URLs
- **Production:** Setup Cloudinary or AWS S3 (see AUDIT-REPORT.md)

---

## 📚 Learn More

- **Full Audit Report:** `AUDIT-REPORT.md`
- **Feature List:** `FEATURES.md`
- **Deployment Guide:** `DEPLOYMENT.md`
- **Project Summary:** `PROJECT-SUMMARY.md`

---

## 🚀 Deploy to Production

### Vercel (Recommended)

1. Push code to GitHub:

   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Random 64-character string
   - `NEXTAUTH_SECRET` - Random 64-character string
   - `NEXTAUTH_URL` - Your production URL (e.g., https://yourblog.vercel.app)
6. Click "Deploy"

**Done!** Your blog is live in 2 minutes! 🎉

---

## ✅ Pre-Deployment Checklist

- [ ] MongoDB password updated in `.env.local`
- [ ] JWT_SECRET changed to random string
- [ ] NEXTAUTH_SECRET changed to random string
- [ ] Admin user created in database
- [ ] At least 1 test post created
- [ ] Tested login/logout flow
- [ ] Tested creating a post
- [ ] Tested like/comment features
- [ ] Build succeeds: `npm run build`

---

## 🆘 Need Help?

**Common Commands:**

```powershell
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

**Project Structure:**

```
d:\BLOG\
├── app/                  # Next.js pages
│   ├── api/             # API routes
│   ├── login/           # Login page
│   ├── signup/          # Signup page
│   ├── dashboard/       # User dashboard
│   ├── admin/           # Admin panel
│   └── ...
├── components/          # React components
├── lib/                 # Utilities
├── models/              # Database models
├── .env.local          # Environment variables
└── package.json        # Dependencies
```

---

**🎉 You're all set! Enjoy your NextGen Blog!**

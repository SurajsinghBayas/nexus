# Deploying NEXUS to Vercel - Complete Guide

## 🚀 Deployment Architecture

Your NEXUS app has two parts:
1. **Frontend** (React + Vite) → Deploy to Vercel
2. **Backend** (Express + SQLite) → Deploy to Railway/Render

## Option 1: Vercel Frontend + Railway Backend (Recommended)

### Part A: Deploy Backend to Railway

#### Step 1: Prepare Backend for Railway

Create a separate folder for backend:
```bash
# Create backend directory
mkdir backend
cp server.js backend/
cp package.json backend/
cd backend
```

#### Step 2: Create Railway-specific files

**backend/package.json** (simplified):
```json
{
  "name": "nexus-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^5.2.1",
    "cors": "^2.8.6",
    "dotenv": "^17.2.3",
    "resend": "^6.8.0",
    "better-sqlite3": "^11.7.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cookie-parser": "^1.4.7"
  }
}
```

#### Step 3: Deploy to Railway

1. **Sign up**: https://railway.app/
2. **Click "New Project"**
3. **Deploy from GitHub**:
   - Connect your repository
   - Select the `backend` folder
4. **Add Environment Variables** in Railway dashboard:
   ```
   RESEND_API_KEY=your_resend_key
   JWT_SECRET=your_random_secret_key
   PORT=3001
   ```
5. **Deploy!** Railway will auto-deploy
6. **Copy your backend URL**: e.g., `https://nexus-backend-production.up.railway.app`

### Part B: Deploy Frontend to Vercel

#### Step 1: Update API URLs in Frontend

Create `.env.production`:
```bash
VITE_API_URL=https://nexus-backend-production.up.railway.app
```

Update `vite.config.js` to use env variable:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
```

Update `src/pages/LandingPage.jsx` and `src/pages/Dashboard.jsx`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5173';

// In fetch calls, use:
fetch(`${API_URL}/api/subscribe`, {
  // ...
})
```

#### Step 2: Build Frontend
```bash
npm run build
```

#### Step 3: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: nexus
# - Directory: ./
# - Build command: npm run build
# - Output directory: dist
```

**Option B: Using Vercel Dashboard**
1. Go to https://vercel.com/
2. Click "Add New" → "Project"
3. Import from Git (GitHub/GitLab)
4. **Framework Preset**: Vite
5. **Root Directory**: ./
6. **Build Command**: `npm run build`
7. **Output Directory**: `dist`
8. **Environment Variables**:
   ```
   VITE_API_URL=https://nexus-backend-production.up.railway.app
   ```
9. Click **Deploy**

#### Step 4: Update CORS on Backend

In `backend/server.js`, update CORS:
```javascript
app.use(cors({
  origin: ['https://your-vercel-app.vercel.app', 'http://localhost:5173'],
  credentials: true
}));
```

---

## Option 2: All-in-One Vercel Deployment (Serverless)

Convert Express to Vercel Serverless Functions.

### Step 1: Create Vercel Serverless API

Create `api/subscribe.js`:
```javascript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    try {
      const { data, error } = await resend.emails.send({
        from: 'NEXUS <onboarding@resend.dev>',
        to: [email],
        subject: 'Welcome to NEXUS!',
        html: '<h1>Welcome!</h1><p>Thanks for subscribing.</p>',
      });

      if (error) {
        return res.status(500).json({ error: 'Failed to send email' });
      }

      return res.json({ success: true, message: 'Subscribed!' });
    } catch (error) {
      return res.status(500).json({ error: 'Server error' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
```

### Step 2: Update Frontend API Calls

In components, use:
```javascript
fetch('/api/subscribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email })
})
```

### Step 3: Create `vercel.json`
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    }
  ]
}
```

### Step 4: Deploy
```bash
vercel
```

**Note**: For this option, you'll need to replace SQLite with Vercel Postgres or another cloud database since serverless functions are stateless.

---

## 📊 Database Options for Production

### Option 1: Railway PostgreSQL (with Backend on Railway)
1. In Railway dashboard, add PostgreSQL addon
2. Update `server.js` to use PostgreSQL instead of SQLite
3. Install `pg`: `npm install pg`

### Option 2: Vercel Postgres (with Serverless)
1. Add Vercel Postgres in Vercel dashboard
2. Use Vercel's database client

### Option 3: Supabase (Free tier, recommended)
1. Sign up: https://supabase.com
2. Create new project
3. Get connection string
4. Update backend to use PostgreSQL

---

## 🔑 Environment Variables Needed

### Backend (Railway/Render):
```env
RESEND_API_KEY=re_xxx
JWT_SECRET=your_random_secret_key
PORT=3001
NODE_ENV=production
DATABASE_URL=postgres://... (if using PostgreSQL)
```

### Frontend (Vercel):
```env
VITE_API_URL=https://your-backend-url.railway.app
```

---

## ✅ Post-Deployment Checklist

1. **Test Email Subscription**:
   - Visit your Vercel URL
   - Subscribe with real email
   - Check if email arrives

2. **Test Admin Dashboard**:
   - Go to `/admin/dashboard`
   - Login with credentials
   - Send test newsletter

3. **Update Domain** (optional):
   - Vercel: Settings → Domains → Add custom domain
   - Update CORS origins with new domain

4. **Update Links**:
   - In emails, replace `localhost:5173` with your domain
   - Update social links in footer

5. **Monitor**:
   - Check Vercel deployment logs
   - Check Railway logs for backend
   - Monitor email delivery in Resend dashboard

---

## 🚨 Common Issues & Solutions

### Issue: CORS errors
**Solution**: Update CORS origin in backend:
```javascript
origin: ['https://your-vercel-app.vercel.app']
```

### Issue: API calls failing
**Solution**: Check VITE_API_URL is set correctly in Vercel env vars

### Issue: Database not persisting
**Solution**: SQLite doesn't work in serverless. Switch to PostgreSQL.

### Issue: Build fails on Vercel
**Solution**: 
- Check all dependencies are in `package.json`
- Ensure Node version matches (18.x recommended)
- Check build logs for specific errors

---

## 📱 Recommended Setup (Production-Ready)

```
Frontend (Vercel)
    ↓ API calls
Backend (Railway)
    ↓ stores data
PostgreSQL (Railway/Supabase)
    ↓ sends emails
Resend
```

### Monthly Costs:
- **Vercel**: Free (Hobby plan)
- **Railway**: $5/month (starter)
- **PostgreSQL**: Included in Railway
- **Resend**: Free (3,000 emails/month)

**Total: ~$5/month**

---

## 🎯 Quick Deploy Commands

```bash
# 1. Build frontend
npm run build

# 2. Deploy to Vercel
vercel --prod

# 3. Deploy backend to Railway (via GitHub)
git push origin main
# Railway auto-deploys

# 4. Test
curl https://your-vercel-app.vercel.app
```

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app/)
- [Resend Documentation](https://resend.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

**Need help?** Check the deployment logs in Vercel dashboard for detailed error messages!

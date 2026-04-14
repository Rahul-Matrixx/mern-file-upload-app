# 🚀 Cloud Deployment Guide

## Option 1: Railway (Recommended - Full Stack)

### Step 1: Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub or email
3. Connect your GitHub repository

### Step 2: Deploy Backend
1. Click "New Project" → "Deploy from GitHub"
2. Select this repository
3. Railway will auto-detect as Node.js project
4. Set environment variables in Railway dashboard:

```
NODE_ENV=production
PORT=8080
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
FRONTEND_URL=https://your-app-name.railway.app
```

### Step 3: Build and Deploy
Railway will automatically:
- Install dependencies
- Build the application
- Start the server
- Provide a live URL

## Option 2: Render (Alternative)

### Step 1: Create Render Account
1. Go to [Render.com](https://render.com)
2. Sign up and connect GitHub

### Step 2: Create Web Service
1. Click "New" → "Web Service"
2. Connect your repository
3. Configure:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`

### Step 3: Add Environment Variables
Same variables as Railway above.

## Option 3: Vercel + Railway (Frontend/Backend Split)

### Frontend on Vercel:
1. Go to [Vercel.com](https://vercel.com)
2. Import the `fullstack-project` folder
3. Set `REACT_APP_API_URL=https://your-backend-url.railway.app`

### Backend on Railway:
Deploy the `backend` folder as described in Option 1.

## 📋 Required Environment Variables

### MongoDB Atlas Setup:
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create free cluster
3. Get connection string
4. Whitelist Railway/Render IP (0.0.0.0/0 for development)

### Cloudinary Setup:
1. Go to [Cloudinary](https://cloudinary.com)
2. Create free account
3. Get cloud name, API key, and secret

### JWT Secret Generation:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 🔧 Pre-deployment Checklist

- [ ] MongoDB Atlas database created
- [ ] Cloudinary account configured
- [ ] Environment variables set
- [ ] Frontend built (if needed)
- [ ] Repository pushed to GitHub

## 🌐 Your Live URLs

After deployment:
- **Full App**: `https://your-app-name.railway.app`
- **API**: `https://your-app-name.railway.app/api`
- **Health Check**: `https://your-app-name.railway.app/api/health`

## 🐛 Troubleshooting

### Common Issues:
1. **Port Issues**: Railway uses PORT=8080 by default
2. **CORS**: Update FRONTEND_URL in environment variables
3. **Database**: Ensure MongoDB Atlas IP whitelist includes 0.0.0.0/0
4. **File Uploads**: Verify Cloudinary credentials

### Logs:
Check Railway/Render logs for detailed error messages.
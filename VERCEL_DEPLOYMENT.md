# Vercel Deployment Guide

## Environment Variables

Create these environment variables in your Vercel project settings:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your-secure-secret-key-here
NEXT_PUBLIC_API_URL=/api
```

## Steps to Deploy

### 1. Prepare Your Code
- Push your code to GitHub (all files should be in the root directory)
- The `/client` folder contains the Next.js app with integrated API routes

### 2. Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub

### 3. Import Project
- Click "New Project"
- Select your GitHub repository
- Root Directory: `.` (root)
- Framework Preset: Next.js
- Build Command: `npm run build` (default is fine since we use `vercel.json`)

### 4. Configure Environment Variables
- In Project Settings → Environment Variables
- Add the variables above:
  - `MONGO_URI` - Your MongoDB Atlas connection string
  - `JWT_SECRET` - A secure random string for JWT signing
  - `NEXT_PUBLIC_API_URL` - Set to `/api` (for API routes in the same deployment)

### 5. Deploy
- Click "Deploy"
- Vercel will build and deploy automatically

## MongoDB Atlas Setup (if not already done)

1. Go to [mongodb.com](https://mongodb.com)
2. Create an account or sign in
3. Create a new cluster
4. Get the connection string
5. Replace `<password>` in the connection string with your database user password
6. Use this as your `MONGO_URI` in Vercel

## API Endpoints

All API endpoints are now at `/api`:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth token)
- `GET /api/products` - Get all products
- `GET /api/products/[id]` - Get single product
- `POST /api/orders` - Create order (requires auth token)
- `GET /api/orders` - Get user's orders (requires auth token)
- `GET /api/orders/[id]` - Get order details (requires auth token)
- `PUT /api/orders/[id]` - Update order status (requires auth token)

## Troubleshooting

### MongoDB Connection Issues
- Verify your `MONGO_URI` is correct
- Check that your IP address is whitelisted in MongoDB Atlas
- The app has fallback mock data, so it will still work without MongoDB

### Build Errors
- Run `npm install` locally to check for dependency issues
- Check that all environment variables are set in Vercel

### API Not Working
- Make sure your frontend is calling `/api/...` routes
- Check browser console for CORS errors
- Verify environment variables are properly set in Vercel

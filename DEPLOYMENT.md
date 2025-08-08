# 🚀 Vercel Deployment Guide

## Deployment Method 1: GitHub Integration (Recommended)

### Step 1: Push to GitHub
```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial commit: Flex Living Reviews Dashboard"

# Add your GitHub repository
git remote add origin https://github.com/yourusername/flexliving.git
git push -u origin main
```

### Step 2: Deploy via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Import Project" or "New Project"
4. Select your `flexliving` repository
5. Vercel will auto-detect Next.js and configure everything

### Step 3: Environment Variables
In Vercel Dashboard → Settings → Environment Variables, add:
```
HOSTAWAY_API_KEY=f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152
GOOGLE_PLACES_API_KEY=your_google_places_api_key_here
NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
NODE_ENV=production
```

---

## Deployment Method 2: Vercel CLI (Alternative)

### Step 1: Login to Vercel
```bash
vercel login
```

### Step 2: Deploy
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## 🔧 What Gets Deployed

### Frontend (Static + SSR)
- ✅ Dashboard (`/dashboard`)
- ✅ Public Reviews (`/reviews`) 
- ✅ Property Pages (`/property/[id]`)
- ✅ Properties Listing (`/properties`)

### Backend API Routes
- ✅ `/api/reviews/hostaway` - Mock + Real Hostaway reviews
- ✅ `/api/reviews/google` - Google Places reviews  
- ✅ `/api/reviews/combined` - Combined reviews from all sources
- ✅ `/api/places/search` - Google Places search

### Features Included
- ✅ Multi-language translation (Spanish, French → English)
- ✅ Review management (approve, reject, select)
- ✅ Real property images from Unsplash
- ✅ Responsive design for mobile/desktop
- ✅ Professional UI with Tailwind CSS

---

## 🌍 Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   External      │
│   (React)       │    │   (API Routes)  │    │   APIs          │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ • Dashboard     │◄──►│ • Hostaway API  │◄──►│ • Hostaway      │
│ • Property Pgs  │    │ • Google API    │    │ • Google Places │
│ • Public Views  │    │ • Translation   │    │ • LibreTranslate│
│ • Mobile/Tablet │    │ • Data Norm.    │    │ • Unsplash      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                ▲
                                │
                        ┌─────────────────┐
                        │   Vercel        │
                        │   (Hosting)     │
                        │ • Edge Functions│
                        │ • Global CDN    │
                        │ • Auto SSL      │
                        └─────────────────┘
```

**Single Deployment = Full-Stack Application**

---

## 🔍 Post-Deployment Testing

### Test URLs (replace with your domain)
```
https://your-app.vercel.app/                    # Home
https://your-app.vercel.app/dashboard           # Manager Dashboard
https://your-app.vercel.app/reviews             # Public Reviews
https://your-app.vercel.app/properties          # Properties List
https://your-app.vercel.app/property/1          # Shoreditch Property
https://your-app.vercel.app/api/reviews/hostaway # API Test
```

### API Testing
```bash
# Test reviews API
curl "https://your-app.vercel.app/api/reviews/hostaway?mock=true"

# Test Spanish reviews
curl "https://your-app.vercel.app/api/reviews/hostaway?mock=true" | jq '.data[] | select(.originalLanguage == "es")'
```

---

## 📈 Performance Features

- ✅ **Global CDN**: Fast loading worldwide
- ✅ **Edge Functions**: API routes run at the edge
- ✅ **Image Optimization**: Automatic WebP conversion
- ✅ **Static Generation**: Pre-built pages for speed
- ✅ **Code Splitting**: Optimized JavaScript bundles

---

## 🎯 Next Steps After Deployment

1. **Custom Domain**: Add your domain in Vercel settings
2. **Analytics**: Enable Vercel Analytics for insights
3. **Monitoring**: Set up error tracking (Sentry)
4. **Real APIs**: Switch from mock to production data
5. **SEO**: Add meta tags and sitemap

---

**Ready to deploy? Choose Method 1 (GitHub) or Method 2 (CLI) above!** 🚀

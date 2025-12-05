# 🚀 GhostGPT Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "👻 Initial commit - GhostGPT is alive!"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Add environment variable: `OPENAI_API_KEY`
- Click "Deploy"

3. **Done!** Your ghost is haunting the web at `your-project.vercel.app`

### Option 2: Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `.next` folder
- Or connect your GitHub repo
- Add `OPENAI_API_KEY` in environment variables

### Option 3: Docker

1. **Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

2. **Build and run**
```bash
docker build -t ghostgpt .
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key ghostgpt
```

### Option 4: Traditional VPS

1. **SSH into your server**
```bash
ssh user@your-server.com
```

2. **Clone and setup**
```bash
git clone <your-repo>
cd ghostgpt
npm install
npm run build
```

3. **Use PM2 for process management**
```bash
npm install -g pm2
pm2 start npm --name "ghostgpt" -- start
pm2 save
pm2 startup
```

4. **Setup Nginx reverse proxy**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Variables

Required for full functionality:
```bash
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

Optional:
```bash
NODE_ENV=production
```

## Performance Optimization

### 1. Enable Caching
Add to `next.config.js`:
```javascript
module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
}
```

### 2. Optimize Images
GhostGPT uses SVG icons (already optimized), but if you add images:
```javascript
import Image from 'next/image'
<Image src="/ghost.png" width={100} height={100} alt="Ghost" />
```

### 3. Enable CDN
Vercel and Netlify automatically provide CDN. For custom deployments, use Cloudflare.

## Monitoring

### Vercel Analytics
Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Error Tracking
Consider adding Sentry:
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

## Security Checklist

- ✅ API key stored in environment variables (never in code)
- ✅ HTTPS enabled (automatic on Vercel/Netlify)
- ✅ Rate limiting on API routes (consider adding)
- ✅ Input validation on all user inputs
- ✅ CORS configured properly

## Troubleshooting

### Build fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### API routes not working
- Check environment variables are set
- Verify API key is valid
- Check server logs for errors

### Animations laggy
- Reduce Framer Motion complexity
- Use `will-change` CSS property
- Enable hardware acceleration

## Post-Deployment

1. **Test all three modes**
   - Ghost Mode: General chat
   - Possession Mode: Text transformation
   - Haunted Fusion: File merging

2. **Monitor performance**
   - Check response times
   - Monitor API usage
   - Watch for errors

3. **Share your ghost!**
   - Submit to Devpost
   - Share on social media
   - Add to your portfolio

---

*"It's alive! ALIVE!"* 🧟⚡👻

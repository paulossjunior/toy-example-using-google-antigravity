# Deployment Guide

This guide explains how to deploy the Edite Front application to production with mock data enabled for demonstration purposes.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Access to a web server or hosting platform

## Build for Production

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create or edit `.env.production`:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_MOCK_MODE=true
VITE_ENABLE_CACHE=true
VITE_CACHE_TTL=300
```

**Important:** Set `VITE_MOCK_MODE=true` to enable mock data mode for demo without backend.

### 3. Build the Application

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Bundle and minify all code
- Optimize assets
- Generate production build in `dist/` directory

### 4. Preview Locally

Test the production build locally:

```bash
npm run preview
```

Navigate to `http://localhost:4173` to verify the build.

---

## Deployment Options

### Option 1: Static Hosting (Netlify)

#### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=dist
   ```

#### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

---

### Option 2: Vercel

#### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

#### Vercel Configuration

Create `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

### Option 3: GitHub Pages

#### Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to `package.json`:**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

4. **Configure GitHub Pages:**
   - Go to repository Settings → Pages
   - Set source to `gh-pages` branch
   - Save

---

### Option 4: Traditional Web Server (Apache/Nginx)

#### Apache Configuration

Create `.htaccess` in `dist/`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Nginx Configuration

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/edite-front/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

---

## Mock Data Configuration

### Demo Credentials

When `VITE_MOCK_MODE=true`, use these credentials:

- **Username:** `demo`
- **Password:** `demo123`

### Available Mock Data

The mock service provides:
- 50 conversations
- 200 messages
- 5 agents (human and artificial)
- 3 organizations
- 2 organizational units
- 2 editals
- 2 knowledge items
- Dashboard with KPIs and charts

### Customizing Mock Data

Edit `src/config/mock-data-service.ts` to customize:

```typescript
export const mockAgentes: AgenteRead[] = [
  {
    id: 1,
    nome: 'Your Custom Agent',
    contato: 'agent@example.com',
    papel: 'QUESTIONANTE'
  },
  // Add more...
]
```

---

## Performance Optimization

### 1. Enable Compression

Ensure your server enables Gzip/Brotli compression for text assets.

### 2. Configure Caching

Set appropriate cache headers:

```
Cache-Control: max-age=31536000, immutable  # For hashed assets
Cache-Control: no-cache                      # For index.html
```

### 3. Use CDN

For better global performance, serve static assets from a CDN:

- Cloudflare
- AWS CloudFront
- Google Cloud CDN

---

## Monitoring and Analytics

### Enable Analytics (Optional)

In `.env.production`:

```env
VITE_ENABLE_ANALYTICS=true
VITE_ANALYTICS_ID=your-analytics-id
```

### Performance Monitoring

Use tools like:
- Google Lighthouse
- WebPageTest
- GTmetrix

Target metrics:
- Performance Score: > 90
- Accessibility Score: > 90
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.0s

---

## Troubleshooting

### Issue: Blank page after deployment

**Solution:** Check browser console for errors. Ensure base URL is configured correctly.

### Issue: Routes not working (404 errors)

**Solution:** Configure server to redirect all routes to `index.html` (SPA routing).

### Issue: Assets not loading

**Solution:** Check that asset paths are relative. Verify `base` in `vite.config.ts`.

### Issue: Mock data not working

**Solution:** Verify `VITE_MOCK_MODE=true` in `.env.production` and rebuild.

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured (CSP, X-Frame-Options, etc.)
- [ ] No sensitive data in client-side code
- [ ] Environment variables properly configured
- [ ] Dependencies updated and audited (`npm audit`)

---

## Rollback Procedure

If deployment fails:

1. **Netlify/Vercel:** Use platform's rollback feature
2. **GitHub Pages:** Revert to previous commit and redeploy
3. **Traditional Server:** Restore previous `dist/` directory from backup

---

## Post-Deployment Verification

1. **Functionality:**
   - [ ] Login works with demo credentials
   - [ ] Dashboard displays correctly
   - [ ] All routes are accessible
   - [ ] Forms submit successfully (mock mode)

2. **Performance:**
   - [ ] Run Lighthouse audit
   - [ ] Check page load times
   - [ ] Verify caching is working

3. **Accessibility:**
   - [ ] Test keyboard navigation
   - [ ] Test with screen reader
   - [ ] Verify WCAG compliance

4. **Cross-Browser:**
   - [ ] Test in Chrome
   - [ ] Test in Firefox
   - [ ] Test in Safari
   - [ ] Test in Edge

5. **Mobile:**
   - [ ] Test on iOS device
   - [ ] Test on Android device
   - [ ] Verify responsive design

---

## Support

For issues or questions:
- Check documentation in `docs/`
- Review `README.md`
- Contact development team

---

## Next Steps

After successful deployment:

1. Share demo URL with stakeholders
2. Gather feedback
3. Plan backend integration
4. Set up CI/CD pipeline
5. Configure monitoring and alerts

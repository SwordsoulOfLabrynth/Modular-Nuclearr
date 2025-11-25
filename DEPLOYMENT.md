# Deployment Guide

## Production Build

### Build the Application

```bash
npm run build
```

This creates an optimized production build in the `build` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment Options

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=build
```

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t smr-dashboard .
docker run -p 80:80 smr-dashboard
```

### Nginx Configuration

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Environment Variables

Create a `.env.production` file:

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_ENV=production
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_ERROR_TRACKING=true
```

## Performance Optimization

- Enable CDN for static assets
- Use HTTP/2
- Enable compression (gzip/brotli)
- Set proper cache headers
- Use a CDN for global distribution

## Security Checklist

- [ ] Enable HTTPS
- [ ] Set security headers
- [ ] Configure CORS properly
- [ ] Sanitize all user inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Regular security audits

## Monitoring

Set up monitoring for:
- Error tracking (Sentry, Rollbar)
- Analytics (Google Analytics, Plausible)
- Performance monitoring (Web Vitals)
- Uptime monitoring


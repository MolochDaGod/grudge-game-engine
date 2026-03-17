# 🔒 Secure Deployment Guide - Grudge NFT Island

## ⚠️ HTTPS/SSL Certificate Issue - FIXED!

The previous configuration used self-signed SSL certificates which caused browser security warnings.
**This has been fixed** - the server now runs on standard HTTP for local development.

---

## 🚀 Running the Game Securely

### Option 1: Local Development (HTTP - No Warnings)

```bash
cd grudge-game-engine
npm run dev
```

Opens at: **http://localhost:3000** (✅ No security warnings!)

### Option 2: Production Preview (HTTP - No Warnings)

```bash
npm run build
npm run preview
```

Opens at: **http://localhost:4173** (✅ No security warnings!)

---

## 🌐 Production Deployment (Automatic HTTPS)

When you deploy to production platforms, they provide **free, trusted SSL certificates**:

### 1. Vercel (Recommended - Automatic HTTPS)

```bash
npm install -g vercel
vercel login
vercel --prod
```

✅ **Automatic HTTPS** with Let's Encrypt certificate
✅ **No browser warnings**
✅ **Free SSL certificate**
✅ **Global CDN**

**Your URL will be:** `https://your-game.vercel.app`

### 2. Netlify (Automatic HTTPS)

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

✅ **Automatic HTTPS** with Let's Encrypt
✅ **Free SSL certificate**
✅ **Custom domain support**

**Your URL will be:** `https://your-game.netlify.app`

### 3. GitHub Pages (Automatic HTTPS)

1. Push to GitHub repository
2. Go to **Settings** > **Pages**
3. Select branch and `/dist` folder
4. GitHub automatically enables HTTPS

✅ **Automatic HTTPS**
✅ **Free hosting**
✅ **Custom domain support**

**Your URL will be:** `https://yourusername.github.io/your-repo`

### 4. Cloudflare Pages (Automatic HTTPS)

```bash
npm install -g wrangler
wrangler login
wrangler pages publish dist
```

✅ **Automatic HTTPS**
✅ **Global CDN**
✅ **DDoS protection**

---

## 🔐 Why Production is Secure

### Local Development (HTTP)
- ✅ No SSL warnings
- ✅ Fast development
- ⚠️ Only accessible on your computer
- ⚠️ Not suitable for public access

### Production Deployment (HTTPS)
- ✅ Trusted SSL certificate (Let's Encrypt)
- ✅ No browser warnings
- ✅ Encrypted connections
- ✅ SEO benefits
- ✅ Required for Web3/NFT features
- ✅ Required for PWA features

---

## 🎮 Web3/NFT Considerations

For NFT and blockchain features, you **MUST** use HTTPS in production:

### Why HTTPS is Required:
1. **MetaMask** requires HTTPS
2. **Web3 wallets** require HTTPS
3. **Browser security policies** require HTTPS for crypto operations
4. **Service Workers** (for PWA) require HTTPS

### Local Development Workaround:
- MetaMask allows `http://localhost` for development
- Other wallets may require HTTPS even locally

### If You Need HTTPS Locally:
Use a tunneling service like:

```bash
# Option 1: Cloudflare Tunnel (Free)
npm install -g cloudflared
cloudflared tunnel --url http://localhost:3000

# Option 2: ngrok (Free tier available)
npm install -g ngrok
ngrok http 3000
```

Both provide a temporary HTTPS URL like:
- `https://random-name.trycloudflare.com`
- `https://random-id.ngrok.io`

---

## 📋 Security Checklist

### ✅ Local Development
- [x] Removed self-signed SSL certificates
- [x] Using HTTP for local development
- [x] No browser security warnings
- [x] Fast hot-reload

### ✅ Production Deployment
- [ ] Choose deployment platform (Vercel/Netlify/GitHub Pages)
- [ ] Deploy to platform
- [ ] Verify HTTPS is enabled (automatic)
- [ ] Test in browser (no warnings)
- [ ] Configure custom domain (optional)

### ✅ Web3 Integration
- [ ] Ensure production uses HTTPS
- [ ] Test MetaMask connection
- [ ] Test NFT minting
- [ ] Test wallet transactions

---

## 🛠️ Updated Configuration

### vite.config.js (Fixed)
```javascript
export default defineConfig({
  plugins: [],  // Removed basicSsl plugin
  server: {
    port: 3000,
    open: true,
    host: true  // Allows network access
  },
  preview: {
    port: 4173,
    open: true,
    host: true
  }
});
```

### package.json (Fixed)
```json
{
  "devDependencies": {
    "vite": "^5.4.11"
    // Removed @vitejs/plugin-basic-ssl
  }
}
```

---

## 🎯 Quick Start Commands

### Development (No SSL Warnings)
```bash
npm run dev
# Opens http://localhost:3000
```

### Production Build
```bash
npm run build
# Creates dist/ folder
```

### Preview Production Build
```bash
npm run preview
# Opens http://localhost:4173
```

### Deploy to Vercel (Automatic HTTPS)
```bash
vercel --prod
# Deploys to https://your-game.vercel.app
```

---

## ✅ Summary

**Problem:** Self-signed SSL certificates caused browser warnings
**Solution:** Use HTTP for local development, HTTPS for production

**Local:** `http://localhost:3000` - No warnings ✅
**Production:** `https://your-game.vercel.app` - Trusted SSL ✅

**Result:** Secure, professional deployment with no browser warnings!


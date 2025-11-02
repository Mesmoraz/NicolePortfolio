# 🚀 GitHub Pages Setup Instructions

Follow these steps to deploy Nicole's portfolio to GitHub Pages for client testing.

## Step 1: Push to GitHub

1. **Initialize Git repository** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Nicole's actor portfolio"
```

2. **Create GitHub repository**:
   - Go to [GitHub.com](https://github.com)
   - Click "New repository"
   - Name it `NicolePortfolio` (exact name matters for config)
   - Make it **Public** (required for GitHub Pages on free accounts)
   - **Don't** initialize with README (we already have one)

3. **Connect and push**:
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/NicolePortfolio.git
git push -u origin main
```

## Step 2: Enable GitHub Pages

1. **Go to repository Settings**:
   - Navigate to your GitHub repo
   - Click the "Settings" tab
   - Scroll down to "Pages" in the left sidebar

2. **Configure Pages**:
   - **Source**: Select "GitHub Actions"
   - The workflow file is already configured in `.github/workflows/deploy.yml`

3. **Save settings**

## Step 3: Automatic Deployment

The GitHub Action will automatically:
- ✅ Install dependencies
- ✅ Run linting and type checking
- ✅ Validate content files
- ✅ Build the static site
- ✅ Deploy to GitHub Pages

**First deployment takes 2-3 minutes.**

## Step 4: Access Your Site

Once deployed, your site will be available at:
```
https://YOUR_USERNAME.github.io/NicolePortfolio/
```

## 📝 Making Updates

Every time you push to the `main` branch:
1. **Auto-deployment** triggers
2. **Site updates** within 2-3 minutes
3. **Client sees changes** immediately

### Quick Update Workflow:
```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push

# Site automatically updates!
```

## 🔧 Troubleshooting

### Build Fails
1. Check the **Actions** tab in GitHub
2. Look for **red X** marks
3. Click on failed run to see error details

### Common Issues

**Images not loading**:
- Ensure images are in `public/` folder
- Use absolute paths: `/headshots/image.jpg`

**Links broken**:
- Use relative paths for internal links
- The base path `/NicolePortfolio` is handled automatically

**Content errors**:
- Run `npm run validate:resume` locally first
- Fix any YAML syntax errors

### Local Testing
Test the production build locally:
```bash
npm run build
npx serve out
```

## 📱 Client Testing Checklist

Share this with Nicole for testing:

### ✅ **Functionality Tests**
- [ ] Homepage loads quickly
- [ ] Navigation works on all pages
- [ ] Email links work correctly
- [ ] Copy email button functions
- [ ] Mobile responsive on phone/tablet
- [ ] All images display properly

### ✅ **Content Review**
- [ ] Bio content is accurate
- [ ] Contact email is correct
- [ ] Headshots are professional quality
- [ ] Resume data is up-to-date
- [ ] No placeholder content visible

### ✅ **Professional Review**
- [ ] Looks appropriate for agents/casting
- [ ] Fast loading on slow connections
- [ ] Professional on mobile devices
- [ ] Easy to find contact information

## 🎯 Next Steps After Testing

1. **Collect feedback** from Nicole
2. **Make updates** based on feedback
3. **Push changes** (auto-deploys)
4. **Final approval** from client
5. **Move to custom domain** (Vercel/Netlify) for production

## 🔒 Production Deployment

For the final production site:
1. **Move to Vercel** (recommended) or custom hosting
2. **Set up custom domain** (nicolename.com)
3. **Add analytics** if desired
4. **Remove GitHub Pages** deployment

---

**🌟 The site is optimized for agent/casting director viewing and will make a strong professional impression!**
# GitHub Pages Deployment Guide

## 📋 Prerequisites

- GitHub account (sign up at https://github.com)
- All project files ready in `video-show` folder

## 🚀 Step-by-Step Deployment

### Step 1: Create GitHub Repository

1. Log in to GitHub
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in repository details:
   - **Repository name**: `battery-demo` (or any name you prefer)
   - **Description**: "Interactive smartphone battery life modeling demo for MCM 2026"
   - **Visibility**: Select "Public" (required for GitHub Pages)
   - **DO NOT** check "Initialize this repository with a README"
5. Click "Create repository"

### Step 2: Upload Project Files

#### Method A: Web Upload (Easiest)

1. On the new repository page, click "uploading an existing file"
2. Drag and drop ALL files from `video-show` folder:
   - `index.html`
   - `index_zh.html`
   - `README.md`
   - `README_ZH.md`
   - `DEPLOYMENT_GUIDE.md`
   - `css/` folder (with `style.css`)
   - `js/` folder (with all 8 JavaScript files)
3. Write commit message: `Initial commit: Battery life modeling demo`
4. Click "Commit changes"

#### Method B: Git Command Line (Advanced)

```bash
# Navigate to video-show folder
cd video-show

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Battery life modeling demo"

# Add remote repository (replace YOUR-USERNAME and REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. In the left sidebar, click "Pages"
4. Under "Source":
   - Select "Deploy from a branch"
   - Branch: Select "main"
   - Folder: Select "/ (root)"
5. Click "Save"
6. Wait 2-3 minutes for deployment
7. Refresh the page - you'll see: "Your site is live at https://YOUR-USERNAME.github.io/REPO-NAME/"

### Step 4: Verify Deployment

1. Click the provided URL
2. Test the following:
   - ✅ Page loads correctly
   - ✅ All charts display properly
   - ✅ Scenario selection works
   - ✅ Play button starts simulation
   - ✅ Game theory toggle functions
   - ✅ Language switch works (EN ↔ 中文)

## 🔧 Troubleshooting

### Issue: Page shows 404 error

**Solution**: 
- Wait 5 minutes for GitHub Pages to build
- Check that `index.html` is in the root directory
- Verify repository is set to "Public"

### Issue: Charts not displaying

**Solution**:
- Check browser console for errors (F12)
- Verify Chart.js CDN is accessible
- Try a different browser

### Issue: Files not uploading

**Solution**:
- Ensure total size < 100MB
- Upload folders separately if needed
- Try Method B (Git command line)

## 📝 Update Your README

After deployment, update the README.md with your actual URL:

1. Edit `README.md` on GitHub
2. Replace `https://your-username.github.io/battery-demo/` with your actual URL
3. Commit changes

## 🎓 For MCM Paper

Include this in your paper:

```
Interactive Demo: https://YOUR-USERNAME.github.io/REPO-NAME/
Source Code: https://github.com/YOUR-USERNAME/REPO-NAME
```

## 🌟 Optional Enhancements

### Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, GoDaddy)
2. In GitHub Pages settings, add custom domain
3. Configure DNS records as instructed

### Add Google Analytics (Optional)

1. Create Google Analytics account
2. Get tracking ID
3. Add tracking code to `index.html` before `</head>`

## 📊 Expected Results

- **Deployment Time**: 2-5 minutes
- **URL Format**: `https://username.github.io/repo-name/`
- **Uptime**: 99.9%
- **Load Time**: < 2 seconds (US), 2-5 seconds (China)
- **Cost**: FREE

## 🆘 Need Help?

- GitHub Pages Documentation: https://docs.github.com/en/pages
- GitHub Community: https://github.community
- Stack Overflow: Tag your question with `github-pages`

---

**Congratulations!** Your interactive demo is now live and accessible worldwide! 🎉

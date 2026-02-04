# 🚀 GitHub Pages Setup - Step by Step

Follow these exact steps to deploy your widgets to GitHub Pages.

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `personal-lab` (or any name you prefer)
3. Description: "Personal widgets and tools"
4. **Public** (required for free GitHub Pages)
5. **DO NOT** check "Initialize with README"
6. Click "Create repository"

## Step 2: Push Your Code

Open Terminal and run these commands:

```bash
cd /Users/idf/Projects/iDF/personal-lab

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/personal-lab.git

# Push to GitHub
git branch -M main
git push -u origin main
```

You'll be asked for your GitHub credentials.

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under "Source":
   - Branch: select `main`
   - Folder: select `/ (root)`
5. Click **Save**

Wait 1-2 minutes for deployment.

## Step 4: Get Your Widget URLs

Your widgets will be available at:

```
https://YOUR_USERNAME.github.io/personal-lab/notion/gym-quotes-widget/
https://YOUR_USERNAME.github.io/personal-lab/notion/focus-timer/
https://YOUR_USERNAME.github.io/personal-lab/notion/weekly-rule/
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 5: Use in Notion

### For each widget:

1. Open Notion page
2. Type `/embed` and press Enter
3. Paste widget URL
4. (Optional) Add parameters: `?bg=transparent`
5. Press Enter
6. Resize the embed as desired

### Example URLs for Notion:

```
# Gym Quotes - transparent background
https://YOUR_USERNAME.github.io/personal-lab/notion/gym-quotes-widget/?bg=transparent

# Focus Timer - transparent, 45 minutes
https://YOUR_USERNAME.github.io/personal-lab/notion/focus-timer/?bg=transparent&duration=45

# Weekly Rule - minimal view
https://YOUR_USERNAME.github.io/personal-lab/notion/weekly-rule/?bg=transparent&note=hide
```

## Step 6: Update Widgets (Future)

When you make changes:

```bash
cd /Users/idf/Projects/iDF/personal-lab
git add -A
git commit -m "Update widgets"
git push
```

Changes go live in ~1 minute.

---

## ✅ Verification

To verify it works:

1. Go to: `https://YOUR_USERNAME.github.io/personal-lab/`
2. You should see your landing page
3. Click on widget links to test

---

## 🎨 Notion Embed Best Practices

### Recommended Settings:

**Gym Quotes:**
- URL: `...gym-quotes-widget/?bg=transparent`
- Size: Medium width, auto height
- Best for: Dashboard, motivation pages

**Focus Timer:**
- URL: `...focus-timer/?bg=transparent&duration=25`
- Size: Small/medium width
- Best for: Work sessions, study pages

**Weekly Rule:**
- URL: `...weekly-rule/?bg=transparent`
- Size: Medium width
- Best for: Weekly planners, habit tracking

### Pro Tips:

1. Always use `?bg=transparent` in Notion
2. Test in private browser first
3. Refresh Notion if widget doesn't load
4. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

---

## 🆘 Troubleshooting

**Widget not loading?**
- Check GitHub Pages is enabled
- Wait 2-3 minutes after first deploy
- Try hard refresh in browser

**404 Error?**
- Verify repository is public
- Check URL spelling
- Make sure GitHub Pages source is set to `main` branch

**Changes not showing?**
- Wait 1-2 minutes after git push
- Clear browser cache
- Hard refresh the page

---

**Need help?** Check the GitHub Pages status at the bottom of Settings → Pages

---

Ready to deploy? Start with Step 1! 🚀

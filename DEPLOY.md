# 🚀 Guide: Publish on GitHub Pages

## 1. Create Repository on GitHub

```bash
# On your terminal (already committed locally)
cd /Users/idf/Projects/iDF/personal-lab
```

Go to **github.com** and:
1. Create new repository called `personal-lab`
2. **DO NOT** initialize with README (you already have one)
3. Copy the repository URL

## 2. Connect and Push

```bash
# Replace [username] with your GitHub username
git remote add origin https://github.com/[username]/personal-lab.git
git branch -M main
git push -u origin main
```

## 3. Activate GitHub Pages

1. Go to repository **Settings**
2. Click on **Pages** in the sidebar
3. Under **Source** select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

Wait 1-2 minutes for deployment.

## 4. Get Widget URLs

Your widgets will be available at:

```
https://[username].github.io/personal-lab/notion/gym-quotes-widget/
https://[username].github.io/personal-lab/notion/focus-timer/
https://[username].github.io/personal-lab/notion/weekly-rule/
```

## 5. Use in Notion

In a Notion page:
1. Type `/embed`
2. Paste the widget URL
3. Press Enter
4. Resize as you prefer

---

## 🔄 Update Widgets

After modifying files:

```bash
cd /Users/idf/Projects/iDF/personal-lab
git add .
git commit -m "Update gym-quotes phrases"
git push
```

Changes will be live in ~1 minute.

---

## 🎨 Quick Customization

### Change Gym Quotes
Edit: `notion/gym-quotes-widget/index.html` (quotes array)

### Change Weekly Rules
Edit: `notion/weekly-rule/index.html` (rules array)

### Change Focus Timer Phrases
Edit: `notion/focus-timer/index.html` (phrases array)

---

## ✅ Local Testing

To test before pushing:

```bash
# Open in browser
open notion/gym-quotes-widget/index.html
open notion/focus-timer/index.html
open notion/weekly-rule/index.html
```

---

**All ready. Now push and work in silence.**

*¡Skål!*

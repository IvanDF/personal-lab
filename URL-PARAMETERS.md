# URL Parameters Guide

Quick reference for customizing widgets via URL parameters.

## 🎯 Gym Quotes Widget

**Base URL:** `notion/gym-quotes-widget/index.html`

### Parameters:

- **`?bg=transparent`** - Remove background and border (perfect for Notion embeds)
- **`?author=hide`** - Hide author attribution
- **`?size=2`** - Custom font size in rem (default: 1.75)

### Examples:

```
# Transparent background for Notion
notion/gym-quotes-widget/index.html?bg=transparent

# Hide authors
notion/gym-quotes-widget/index.html?author=hide

# Larger text
notion/gym-quotes-widget/index.html?size=2.5

# Multiple parameters
notion/gym-quotes-widget/index.html?bg=transparent&author=hide&size=2
```

---

## ⏱️ Focus Timer

**Base URL:** `notion/focus-timer/index.html`

### Parameters:

- **`?bg=transparent`** - Remove background and border
- **`?phrase=hide`** - Hide motivational phrase
- **`?duration=45`** - Custom duration in minutes (default: 25)

### Examples:

```
# Transparent with 45 min timer
notion/focus-timer/index.html?bg=transparent&duration=45

# Just timer, no phrase
notion/focus-timer/index.html?phrase=hide

# Quick 10 minute session
notion/focus-timer/index.html?duration=10
```

---

## 📋 Weekly Rule

**Base URL:** `notion/weekly-rule/index.html`

### Parameters:

- **`?bg=transparent`** - Remove background and border
- **`?week=hide`** - Hide week number label
- **`?number=hide`** - Hide rule number
- **`?note=hide`** - Hide bottom note text

### Examples:

```
# Clean minimal view
notion/weekly-rule/index.html?bg=transparent&week=hide&note=hide

# Just the rule text
notion/weekly-rule/index.html?week=hide&number=hide&note=hide

# Transparent background only
notion/weekly-rule/index.html?bg=transparent
```

---

## 💡 Tips

### For Notion Embeds:
Always use `?bg=transparent` to blend seamlessly with your Notion page background.

### Combining Parameters:
Use `&` to combine multiple parameters:
```
?bg=transparent&author=hide&size=2
```

### Testing Locally:
URL parameters work both locally and on GitHub Pages. Test them by manually adding to the URL bar.

### GitHub Pages URLs:
Once deployed, use:
```
https://[username].github.io/personal-lab/notion/gym-quotes-widget/?bg=transparent
```

---

## 🎨 Figma Tools

Figma tools don't use URL parameters - they're interactive web apps with built-in controls.

- **Design Tokens Generator** - Add colors, export to CSS/JSON/SCSS
- **Color Mood Generator** - Select mood, generate palettes

---

**Pro tip:** Bookmark your favorite configurations!

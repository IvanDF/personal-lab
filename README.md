# Personal Lab

Personal laboratory of mini-projects, widgets and digital tools.

**Philosophy:** Minimal, elegant and functional tools. Discipline before aesthetics.

---

## 📂 Structure

```
personal-lab/
├── notion/          → Notion widgets
├── figma/           → Design and Figma tools
└── experiments/     → Experiments and prototypes
```

---

## 🎯 Notion Widgets

### Gym Quotes Widget
Motivational widget for the gym with real quotes from notable figures.

**Features:**
- Random quote on each load
- Real quotes with author attribution
- Old Money design: clean, serif, elegant
- 15 curated quotes
- Dark mode support
- URL parameters for customization

**URL Parameters:**
- `?bg=transparent` - Remove background
- `?author=hide` - Hide author names
- `?size=2` - Custom font size (in rem)

**[Open widget →](notion/gym-quotes-widget/index.html)**

---

### Focus Timer
Pomodoro timer (25 min) with motivational phrases.

**Features:**
- 25 minute timer (customizable via URL)
- Different phrase on each reset
- Minimal controls: Start/Pause/Reset
- Clean and readable design

**URL Parameters:**
- `?bg=transparent` - Remove background
- `?phrase=hide` - Hide motivational phrase
- `?duration=45` - Custom duration in minutes

**[Open timer →](notion/focus-timer/index.html)**

---

### Weekly Rule
One rule to follow for the entire week. Changes automatically every Monday.

**Features:**
- Different rule each week
- Automatic rotation based on week number
- 12 total rules
- Essential design

**URL Parameters:**
- `?bg=transparent` - Remove background
- `?week=hide` - Hide week number
- `?number=hide` - Hide rule number
- `?note=hide` - Hide bottom note

**[Open weekly rule →](notion/weekly-rule/index.html)**

---

## 🎨 Figma Tools

### Design Tokens Generator
Generate CSS, JSON, or SCSS design tokens from your color palette.

**Features:**
- Add custom colors with names
- Export to CSS variables, SCSS variables, or JSON
- Copy to clipboard
- Visual color preview

**[Open tool →](figma/design-tokens/index.html)**

---

### Color Mood Generator
Generate color palettes based on psychological moods.

**Features:**
- 6 mood presets: Calm, Energetic, Professional, Nocturnal, Warm, Minimal
- Generates 5 colors per palette
- Click to copy individual colors
- Export entire palette as CSS variables
- Randomized variations within each mood

**[Open tool →](figma/color-mood-generator/index.html)**

---

## 🚀 How to Use with Notion

1. **Publish on GitHub Pages:**
   - Go to Settings → Pages
   - Select branch `main` and folder `/` (root)
   - Save

2. **Get the widget URL:**
   ```
   https://[username].github.io/personal-lab/notion/[widget-name]/
   ```

3. **Embed in Notion:**
   - Type `/embed` in a Notion page
   - Paste the widget URL
   - Add URL parameters if needed (e.g., `?bg=transparent`)
   - Resize as desired

---

## 🛠 Tech Stack

- **HTML5 + CSS3 + Vanilla JS** (zero frameworks)
- **Self-contained** (no external dependencies)
- **GitHub Pages** for hosting
- **Responsive & Dark Mode** ready
- **URL parameters** for customization

---

## ✨ Design Principles

1. **Minimal:** Nothing superfluous
2. **Readable:** Classic fonts, generous spacing
3. **Functional:** Zero useless animations
4. **Fast:** No external libraries
5. **Elegant:** Old Money aesthetic

---

## 📝 Customization

### Gym Quotes
Edit the `quotes` array in `index.html` to add/remove quotes:

```javascript
{
  text: "Your quote here.",
  author: "Author Name"
}
```

### Focus Timer
Edit the `phrases` array in `index.html` to change phrases.

### Weekly Rule
Edit the `rules` array in `index.html` to change weekly rules.

---

## 🎨 Color Palette

**Light Mode:**
- Background: `#f8f7f4`
- Card: `#ffffff`
- Text: `#1a1a1a` / `#2c2c2c`
- Border: `#e8e6e1`

**Dark Mode:**
- Background: `#1a1a1a`
- Card: `#242424`
- Text: `#e8e6e1` / `#ffffff`
- Border: `#333333`

---

## 🧠 Next Steps

### Notion
- [ ] Habit Tracker
- [ ] Daily Quote Rotator
- [ ] Progress Bar Widget

### Figma
- [ ] Typography Scale Generator
- [ ] Spacing System Calculator

### Experiments
- [ ] Neuro-UI prototypes
- [ ] Micro-interactions library

---

## 📄 License

Personal use. Feel free to fork and modify as you wish.

---

**The iron doesn't lie. Neither does a good widget.**

*¡Skål!*

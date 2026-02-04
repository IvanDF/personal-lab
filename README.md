# Personal Lab

Personal laboratory of mini-projects, widgets and digital tools.

**Philosophy:** Minimal, elegant and functional tools. Discipline before aesthetics.

---

## 📂 Structure

```
personal-lab/
├── notion/          → Notion widgets
├── figma/           → Design and Figma tools
├── life/            → Habit and daily life tools
└── experiments/     → Experiments and prototypes
```

---

## 🎯 Notion Widgets

### Gym Quotes Widget
Motivational widget for the gym with quotes in English and Spanish.

**Features:**
- Random quote on each load
- Old Money design: clean, serif, elegant
- 15 curated quotes (no cringe, no emoji)
- Multilingual: EN / ES
- Dark mode support

**[Open widget →](notion/gym-quotes-widget/index.html)**

---

### Focus Timer
Pomodoro timer (25 min) with motivational phrases.

**Features:**
- 25 minute timer
- Different phrase on each reset
- Minimal controls: Start/Pause/Reset
- Clean and readable design

**[Open timer →](notion/focus-timer/index.html)**

---

### Weekly Rule
One rule to follow for the entire week. Changes automatically every Monday.

**Features:**
- Different rule each week
- Automatic rotation based on week number
- 12 total rules
- Essential design

**[Open weekly rule →](notion/weekly-rule/index.html)**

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
   - Resize as desired

---

## 🛠 Tech Stack

- **HTML5 + CSS3 + Vanilla JS** (zero frameworks)
- **Self-contained** (no external dependencies)
- **GitHub Pages** for hosting
- **Responsive & Dark Mode** ready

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
  language: "en"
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
- [ ] Habit Scoreboard
- [ ] Daily Stoic Quote
- [ ] Progress Tracker

### Figma
- [ ] Design Tokens Export
- [ ] Color Mood Generator

### Life
- [ ] Morning Routine Checklist
- [ ] Energy Level Tracker

### Experiments
- [ ] Neuro-UI prototypes
- [ ] Micro-interactions library

---

## 📄 License

Personal use. Feel free to fork and modify as you wish.

---

**The iron doesn't lie. Neither does a good widget.**

*¡Skål!*

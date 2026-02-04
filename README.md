# Personal Lab

Laboratorio personale di mini-progetti, widget e strumenti digitali.

**Filosofia:** Strumenti minimali, eleganti e funzionali. Disciplina prima dell'estetica.

---

## 📂 Struttura

```
personal-lab/
├── notion/          → Widget per Notion
├── figma/           → Tool per design e Figma
├── life/            → Strumenti per abitudini e vita quotidiana
└── experiments/     → Esperimenti e prototipi
```

---

## 🎯 Notion Widgets

### Gym Quotes Widget
Widget motivazionale per la palestra con frasi in italiano, spagnolo e inglese.

**Caratteristiche:**
- Frase casuale ad ogni caricamento
- Design Old Money: pulito, serif, elegante
- 15 frasi curate (no cringe, no emoji)
- Multilingua: IT / ES / EN
- Dark mode support

**[Apri widget →](notion/gym-quotes-widget/index.html)**

---

### Focus Timer
Pomodoro timer (25 min) con frasi motivazionali.

**Caratteristiche:**
- Timer 25 minuti
- Frase diversa ad ogni reset
- Controlli minimal: Start/Pause/Reset
- Design pulito e leggibile

**[Apri timer →](notion/focus-timer/index.html)**

---

### Weekly Rule
Una regola da seguire per tutta la settimana. Cambia automaticamente ogni lunedì.

**Caratteristiche:**
- Regola diversa ogni settimana
- Rotazione automatica basata sul numero della settimana
- 12 regole totali
- Design essenziale

**[Apri weekly rule →](notion/weekly-rule/index.html)**

---

## 🚀 Come usare con Notion

1. **Pubblica su GitHub Pages:**
   - Vai su Settings → Pages
   - Seleziona branch `main` e cartella `/` (root)
   - Salva

2. **Ottieni l'URL del widget:**
   ```
   https://[username].github.io/personal-lab/notion/[widget-name]/
   ```

3. **Embed in Notion:**
   - Scrivi `/embed` in una pagina Notion
   - Incolla l'URL del widget
   - Regola dimensioni a piacere

---

## 🛠 Stack Tecnico

- **HTML5 + CSS3 + Vanilla JS** (zero framework)
- **ES6 Modules** per codice modulare
- **GitHub Pages** per hosting
- **Responsive & Dark Mode** ready

---

## ✨ Design Principles

1. **Minimal:** Niente di superfluo
2. **Leggibile:** Font classici, spacing generoso
3. **Funzionale:** Zero animazioni inutili
4. **Rapido:** Niente librerie esterne
5. **Elegante:** Old Money aesthetic

---

## 📝 Personalizzazione

### Gym Quotes
Modifica `quotes.js` per aggiungere/rimuovere frasi:

```javascript
{
  text: "La tua frase qui.",
  language: "it"
}
```

### Focus Timer
Modifica l'array `phrases` in `index.html` per cambiare le frasi.

### Weekly Rule
Modifica l'array `rules` in `index.html` per cambiare le regole settimanali.

---

## 🎨 Palette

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

## 🧠 Prossimi Step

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

## 📄 Licenza

Uso personale. Fai pure fork e modifica come vuoi.

---

**Il ferro non mente. E neppure un buon widget.**

*¡Skål!*

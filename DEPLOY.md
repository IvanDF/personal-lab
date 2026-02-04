# 🚀 Guida: Pubblicare su GitHub Pages

## 1. Crea repository su GitHub

```bash
# Sul tuo terminale (già fatto il commit locale)
cd /Users/idf/Projects/iDF/personal-lab
```

Vai su **github.com** e:
1. Crea nuovo repository chiamato `personal-lab`
2. **NON** inizializzare con README (ce l'hai già)
3. Copia l'URL del repository

## 2. Collega e pusha

```bash
# Sostituisci [username] con il tuo username GitHub
git remote add origin https://github.com/[username]/personal-lab.git
git branch -M main
git push -u origin main
```

## 3. Attiva GitHub Pages

1. Vai su **Settings** del repository
2. Nella barra laterale clicca su **Pages**
3. In **Source** seleziona:
   - Branch: `main`
   - Folder: `/ (root)`
4. Clicca **Save**

Aspetta 1-2 minuti per il deploy.

## 4. Ottieni gli URL dei widget

I tuoi widget saranno disponibili a:

```
https://[username].github.io/personal-lab/notion/gym-quotes-widget/
https://[username].github.io/personal-lab/notion/focus-timer/
https://[username].github.io/personal-lab/notion/weekly-rule/
```

## 5. Usa in Notion

In una pagina Notion:
1. Scrivi `/embed`
2. Incolla l'URL del widget
3. Premi Invio
4. Ridimensiona come preferisci

---

## 🔄 Aggiornare i widget

Dopo aver modificato i file:

```bash
cd /Users/idf/Projects/iDF/personal-lab
git add .
git commit -m "Aggiorna frasi gym-quotes"
git push
```

Le modifiche saranno live in ~1 minuto.

---

## 🎨 Personalizzazione rapida

### Cambiare le frasi del Gym Quotes
Modifica: `notion/gym-quotes-widget/quotes.js`

### Cambiare le regole settimanali
Modifica: `notion/weekly-rule/index.html` (array `rules`)

### Cambiare le frasi del Focus Timer
Modifica: `notion/focus-timer/index.html` (array `phrases`)

---

## ✅ Test locale

Per testare prima di pushare:

```bash
# Apri in browser
open notion/gym-quotes-widget/index.html
open notion/focus-timer/index.html
open notion/weekly-rule/index.html
```

---

**Tutto pronto. Ora pusha e lavora in silenzio.**

*¡Skål!*

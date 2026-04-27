# Multi-Step Subscription Form

A clean, fully responsive multi-step form built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies.

---

## 📋 Overview

This project is a guided subscription sign-up flow that walks users through four steps before confirming their order:

1. **Personal Info** — Name, email address, and phone number
2. **Select Plan** — Choose between Arcade, Advanced, or Pro with monthly or yearly billing
3. **Add-ons** — Optional extras like Online Service, Larger Storage, and Customizable Profile
4. **Summary** — A full review of selections with a computed total before confirming

After confirmation, a thank-you screen is shown.

---

## ✨ Features

- **Multi-step navigation** — Move forward and back between steps without losing data
- **Form validation** — Inline error messages for empty fields and invalid email formats
- **Billing toggle** — Switch between monthly and yearly pricing; all prices update dynamically
- **Dynamic summary** — Step 4 is built entirely from state — selected plan, billing cycle, and checked add-ons
- **Responsive layout** — Two-column card on desktop; stacked layout with a sticky nav bar on mobile
- **Accessible** — ARIA roles, labels, and keyboard navigation on interactive elements

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic) |
| Styling | Vanilla CSS (custom properties, flexbox, grid) |
| Logic | Vanilla JavaScript (ES6+, IIFE, no libraries) |
| Font | Ubuntu (400, 500, 700) — self-hosted |

---

## 📁 Project Structure

```
multi-step-form-main/
├── index.html          # All 5 step panels + sidebar markup
├── style.css           # Design tokens, layout, components, responsive
├── script.js           # State management, validation, step navigation
└── assets/
    ├── fonts/          # Ubuntu font files (ttf)
    └── images/         # SVG icons and background images
```

---

## 🚀 Running Locally

No build step needed. Just open `index.html` in your browser, or serve with any static server:

```bash
# Python
python -m http.server 3000

# Then open: http://localhost:3000
```

---

## 👤 Author

Built by [Sakirul](https://github.com/Sk-Sakirul)

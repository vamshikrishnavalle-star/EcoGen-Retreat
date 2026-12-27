# EcoGen Retreat — Full-Stack Booking Platform & AI Automation

Production client web application and automated booking/CRM ecosystem built for **EcoGen Retreat**.

- **Live Website:** https://www.ecogenretreat.com/

---

## ✨ Key Features

- **Multi-Step Booking Engine:** Custom reservation and inquiry flow (`BookingWidget.tsx`, `BookingPage.tsx`) synced to Google Apps Script & CRM pipelines.
- **Interactive Retreat Experience:** Gallery lightbox, room showcases, events, live weather widget (`WeatherWidget.tsx`), and an integrated client-facing chatbot (`Chatbot.tsx`).
- **Automated CRM & Follow-Up:** Lead capture routed through GoHighLevel, n8n workflows, and Google Apps Script for instant confirmation and multi-channel follow-up.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A["React + TypeScript + Vite Frontend"] --> B["Multi-Step Booking & Inquiry Forms"]
    B --> C["Google Apps Script Webhook"]
    C --> D["GoHighLevel CRM + n8n Workflows"]
    D --> E["Automated Email / SMS Follow-Ups"]
```

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite (`App.tsx`, `pages/`, `components/`)
- **Backend / Integration:** Google Apps Script (`GOOGLE_APPS_SCRIPT.js`), GoHighLevel CRM
- **Automation:** n8n, Python

---

## 💻 Local Development

```bash
npm install
npm run dev
```

---

## 👨‍💻 Author

**Vamshi Krishna Valle** — [github.com/vamshikrishnavalle-star](https://github.com/vamshikrishnavalle-star)

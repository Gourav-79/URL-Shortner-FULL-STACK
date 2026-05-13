# Zenith.ly - Premium URL Shortener 🚀

A high-end, full-stack URL shortening solution with a focus on modern aesthetics, speed, and reliability. Built for creators who value design as much as functionality.

![Version](https://img.shields.io/badge/version-1.0.0-indigo)
![Stack](https://img.shields.io/badge/stack-React%20%7C%20Node%20%7C%20SQLite-purple)
![UI](https://img.shields.io/badge/design-Glassmorphism-green)

## ✨ Premium Features

- **⚡ Instant Shortening**: Generate unique 6-character IDs in milliseconds.
- **🎨 Glassmorphism UI**: Stunning translucent cards with backdrop-blur effects and vibrant gradients.
- **🛡️ Duplicate Prevention**: Smart logic ensures existing URLs reuse their codes, keeping your database clean.
- **📋 One-Click Copy**: Integrated clipboard functionality with real-time UI feedback.
- **📱 Ultra-Responsive**: Hand-crafted CSS ensures a premium experience from iPhone to Ultra-wide monitors.
- **💾 Lightweight Persistence**: Powered by SQLite for zero-config, blazing-fast data handling.

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), Vanilla CSS (Custom Design System).
- **Backend**: Node.js, Express.js.
- **Database**: SQLite (`better-sqlite3`).
- **Icons**: Lucide-inspired SVG components.
- **Typography**: DM Sans & DM Serif Display.

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (Latest LTS)
- [Git](https://git-scm.com/)

### 2. Installation & Setup

```bash
# Clone the repository
git clone https://github.com/Gourav-79/URL-Shortner-FULL-STACK.git
cd URL-Shortner-FULL-STACK

# Setup Backend
cd server
npm install
node index.js

# Setup Frontend (In a new terminal)
cd client
npm install
npm run dev
```

### 3. Default Configuration
- **Server Port**: `5005` (Customizable in `index.js`)
- **Frontend Port**: `5173` (Vite Default)

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/shorten` | Accepts `{ original_url }`, returns short link. |
| `GET` | `/api/urls` | Returns a list of all shortened URLs. |
| `GET` | `/:short_id` | Handles the high-speed redirection. |

## 📸 Design Philosophy
The UI follows the **Zenith Design System**, characterized by:
- **Deep Charcoal** backgrounds for eye comfort.
- **Indigo & Purple** accents for a modern tech vibe.
- **Vibrant Green** for success confirmations.
- **12px Gaussian Blurs** on cards for depth.

---

Crafted with precision by **Gourav** & **Antigravity AI**.

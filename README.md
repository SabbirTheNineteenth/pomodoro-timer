# FocusFlow — Pomodoro Timer

> A Pomodoro focus timer that helps you work in intervals, take structured breaks, and see how many sessions you've actually finished.

🔗 **Live Demo:** [pomodoro-timer-eta-lyart.vercel.app](https://pomodoro-timer-eta-lyart.vercel.app/)

---

## 📸 Screenshot

![FocusFlow screenshot](./focusflow.png)

---

## 📖 Overview

FocusFlow is a Pomodoro timer built around a single idea: the timer should be readable from across the room and never get in your way. A large circular SVG ring counts down while it drains, so you can tell how much time is left at a glance without reading numbers.

The app cycles through three modes — Focus, Short Break, and Long Break — and keeps a running tally of completed focus sessions as a row of dots that fill in as you go. Durations for each mode are adjustable and persist in the browser, so your setup is still there when you come back.

---

## ✨ Features

- ⏱️ **Three timer modes** — Focus, Short Break, and Long Break, each independently configurable
- 🎯 **Animated countdown ring** — A large SVG progress ring that drains in real time as the session runs
- ▶️ **Simple controls** — Start, pause, and reset without digging through menus
- 📊 **Session tracker** — Dots fill in as focus sessions complete, giving you a visual record of the day
- ⚙️ **Adjustable durations** — Set your own interval lengths; preferences persist in the browser
- 🔔 **Audio chime** — A gentle tone generated with the Web Audio API signals the end of each session, with no audio files to load
- 🌙 **Responsive dark UI** — Built mobile-first and comfortable to leave open on a second monitor

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Audio | Web Audio API |
| Persistence | Browser local storage |
| Deployment | Vercel |

---

## 📦 Dependencies

```json
"next": "^15.0.0",
"react": "^19.0.0",
"react-dom": "^19.0.0",
"typescript": "^5.6.0",
"tailwindcss": "^4.0.0",
"framer-motion": "^11.0.0",
"lucide-react": "^0.4.0"
```

---

## 🧑‍💻 Run Locally

**Prerequisites:** Node.js v18.18 or newer, and npm.

**1. Clone the repository**
```bash
git clone https://github.com/SabbirTheNineteenth/pomodoro-timer.git
cd pomodoro-timer
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**4. Build for production**
```bash
npm run build
npm run start
```

> No environment variables are required — FocusFlow runs entirely in the browser.

---

## 🗂️ Project Structure

```
src/
├── app/              # App Router pages and layout
├── components/       # Timer ring, controls, session tracker, settings
├── hooks/            # useTimer, useSettings
└── lib/              # Audio chime and helper utilities
```

---

## 🔗 Links

- 🌐 [Live Demo](https://pomodoro-timer-eta-lyart.vercel.app/)
- 📂 [Repository](https://github.com/SabbirTheNineteenth/pomodoro-timer)

---

## 👤 Author

**Md Sabbir Hossain** — Full-Stack Web Developer, Kushtia, Bangladesh
[Portfolio](https://portfolio-lake-three-27.vercel.app/) · [GitHub](https://github.com/SabbirTheNineteenth) · sabbirahmed0a@gmail.com

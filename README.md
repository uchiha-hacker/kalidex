# KaliDex — Plug in. Learn. Hack (ethically).

The complete Kali Linux learning platform. From absolute beginner to professional ethical hacker.

## Features
- 4-stage learning path with 20 lessons
- 100+ Kali Linux tools reference
- AI Tutor powered by Groq (free) or Anthropic
- Progress tracking
- Quizzes after every lesson
- LinkedIn badges and certificates
- Natural language tool search
- My Arsenal (bookmark tools)
- Cheat sheet view

---

## Setup (5 minutes)

### Step 1 — Install dependencies
Open VS Code, open the kalidex folder, open Terminal (Ctrl + `) and run:
```
npm install
```

### Step 2 — Add your API key
Create a file called `.env.local` in the kalidex folder and add:
```
GROQ_API_KEY=your_groq_api_key_here
```
Get your free Groq key at: https://console.groq.com

### Step 3 — Run locally
```
npm run dev
```
Open http://localhost:3000 in your browser. Done!

---

## Deploy to Vercel (go live)

### Step 1 — Push to GitHub
```
git init
git add .
git commit -m "KaliDex launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kalidex.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to vercel.com
2. Click "New Project"
3. Import your GitHub repo
4. Add environment variable: GROQ_API_KEY = your key
5. Click Deploy

Your site will be live at kalidex.vercel.app in 30 seconds!

---

## Project Structure
```
kalidex/
├── app/
│   ├── api/chat/route.js    — AI chat API endpoint
│   ├── learn/page.js        — Learning page
│   ├── tools/page.js        — Tools directory
│   ├── roadmap/page.js      — Learning roadmap
│   ├── badges/page.js       — Badges & certificates
│   ├── layout.js            — Root layout
│   ├── page.js              — Home page
│   └── globals.css          — Global styles
├── components/
│   ├── Navbar.js            — Navigation bar
│   └── AITutor.js           — Floating AI chat
├── data/
│   ├── tools.js             — 100+ tools database
│   └── curriculum.js        — 20 lessons database
├── .env.example             — API key template
└── package.json
```

---

## Legal Disclaimer
This platform is for educational purposes only. Only use these tools on systems you own or have explicit written permission to test. Unauthorized access is illegal.

# CSP DailyReady — Interactive Prototype

**Self-Audit & Compliance Readiness App for Banking CSPs**

Built by [Eko India Financial Services](https://eko.in) — Business Correspondent Partner of State Bank of India

---

## 🚀 Deploy to Vercel (One-Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/csp-dailyready&project-name=csp-dailyready&framework=nextjs)

> Replace `YOUR_USERNAME` with your GitHub username after pushing the repo.

---

## 📱 What Is This?

An interactive clickable prototype of the **CSP DailyReady** app — a daily self-audit tool for CSP (Customer Service Point) operators under SBI and other banks. The prototype demonstrates:

- **Login** — OTP-based authentication with Hindi/English language toggle
- **Home Dashboard** — Compliance score gauge, streak tracking, recent activity
- **Selfie Verification** — Camera capture with geolocation and timestamp
- **Daily Quiz** — 5 randomized audit questions from SBI's 56-point checklist, with voice waveform, Yes/No answers, photo evidence upload
- **Score Summary** — Animated score reveal with question-by-question breakdown
- **History** — Calendar heatmap and 30-day trend chart
- **Admin Dashboard** — KPI cards, active alerts, CSP leaderboard

**Works on mobile browsers** — stakeholders can open the URL directly on their phones.

---

## 🛠 Quick Deploy Steps (3 minutes)

### Step 1: Push to GitHub

```bash
# Create a new repo on github.com, then:
git init
git add .
git commit -m "CSP DailyReady prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/csp-dailyready.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Select the `csp-dailyready` repository
4. Click **"Deploy"** — zero configuration needed
5. Your app will be live at `csp-dailyready-XXXXX.vercel.app` in ~60 seconds

### Step 3: Share the URL

Share the Vercel URL with SBI stakeholders. It works on any phone browser — no app installation needed.

---

## 💻 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
csp-dailyready/
├── app/
│   ├── layout.tsx          # Root layout with meta tags
│   └── page.tsx            # Home page
├── components/
│   └── CSPDailyReady.tsx   # Full prototype component
├── public/                 # Static assets
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## 🔧 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 15 | React-based SSR/SSG framework |
| UI | React 19 | Component library |
| Language | TypeScript | Type safety |
| Styling | Inline CSS | Zero dependencies, no build config |
| Hosting | Vercel | Free tier, global CDN |

---

## 📋 Features Demonstrated

- ✅ Hindi/English bilingual UI (toggle anytime)
- ✅ Voice waveform animation (simulated ASR)
- ✅ Selfie capture with GPS coordinates
- ✅ 5 real questions from SBI's audit checklist
- ✅ Weighted compliance scoring algorithm
- ✅ Streak tracking and gamification
- ✅ BC Admin dashboard with alerts
- ✅ Mobile-responsive (native feel on phones)
- ✅ Desktop mode with phone frame

---

## 📝 License

Confidential — Eko India Financial Services Pvt Ltd

---

Built with ❤️ by **Eko** | [eko.in](https://eko.in)

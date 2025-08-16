# Deployment Guide — Copy & Paste Commands

## 1) Create GitHub repo (via GitHub website) or use GitHub CLI (recommended)
### Option A — GitHub Website
1. Go to https://github.com and create a new repository (public or private).
2. Note the repository URL: `git@github.com:YOUR_GITHUB_USER/YOUR_REPO.git` or `https://github.com/YOUR_GITHUB_USER/YOUR_REPO.git`

### Option B — GitHub CLI (one-liner)
```bash
# Install GitHub CLI: https://cli.github.com/
gh auth login
gh repo create YOUR_REPO --public --source=. --remote=origin --push
```

## 2) Push local project to GitHub (copy-paste)
```bash
# From inside the project root
git init
git add .
git commit -m "Initial commit — Job Aggregator MVP"
git branch -M main
# either use SSH:
git remote add origin git@github.com:YOUR_GITHUB_USER/YOUR_REPO.git
# or HTTPS:
# git remote add origin https://github.com/YOUR_GITHUB_USER/YOUR_REPO.git
git push -u origin main
```

## 3) Deploy to Vercel (recommended for Next.js)
### Option A — Vercel Web UI (easiest)
1. Create an account at https://vercel.com (free).
2. Click **New Project** → **Import from GitHub** → select `YOUR_REPO`.
3. Vercel will auto-detect Next.js. Click **Deploy**.
4. Wait for build; your app will be live at `https://<project>.vercel.app`

### Option B — Vercel CLI (if you prefer terminal)
```bash
npm i -g vercel
vercel login
# link and deploy, follow interactive prompts
vercel --prod
```

## 4) (Optional) Add Custom Domain on Vercel
- In Vercel dashboard → Project Settings → Domains → Add your domain (e.g., jobs.yoursite.com)
- Update DNS records in your domain registrar with the records Vercel provides.

## 5) Environment variables
- If you have API keys (Stripe, Razorpay, etc.), add them in Vercel Dashboard → Settings → Environment Variables.
- Example: `NEXT_PUBLIC_STRIPE_KEY`, `NEXT_PUBLIC_API_URL`

## 6) Troubleshooting
- Build fails with Node version errors: set Node.js version in Vercel Project Settings or add `engines` in package.json
- Missing dependencies: run locally `npm install` and ensure package.json is correct

# Vinay Kumar Makvana — Portfolio Action Report & Launch Checklist

This report captures all pending actions on **Vinay's side** to take the portfolio from **87 / 100** to **95+ / 100** for global remote roles, full-stack internships, and international opportunities.

---

## 1. Environment Variables Setup (`frontend/.env` & Vercel)

Currently `frontend/.env` only contains `NEXT_PUBLIC_BACKEND_URL`. Add these values locally in `frontend/.env` and in your **Vercel Project Settings -> Environment Variables**:

| Variable | Purpose | Where It Is Used |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (e.g. `https://vinaymakvana.dev`) for OpenGraph, `sitemap.xml`, and `robots.txt` | `src/app/layout.tsx`, `src/app/sitemap.ts` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Your WhatsApp number with country code, **no `+` or spaces** (e.g. `919876543210`) | `Contact.tsx` ("Chat on WhatsApp" CTA) & `PortfolioCopilot.tsx` |
| `CONTACT_RECEIVER_EMAIL` | Destination inbox (`vkmakvana.dev@gmail.com`) | `src/app/api/contact/route.ts` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | Mail server settings (`smtp.gmail.com`, `465`, `true`) | `src/app/api/contact/route.ts` |
| `SMTP_USER` & `SMTP_PASS` | Gmail address + 16-char Google App Password so the form emails you directly (falls back to `mailto:` if unset) | `src/app/api/contact/route.ts` |
| `GEMINI_API_KEY` | Google AI Studio key so AI Copilot gives live LLM answers on top of grounded portfolio facts | `src/app/api/copilot/route.ts` |
| `GITHUB_TOKEN` | Optional Personal Access Token (public read scope) to prevent GitHub API rate limits on live stats | `src/app/api/github/route.ts` |

---

## 2. Sync External Google Doc Resume

- Check the external Google Doc linked inside `frontend/src/app/resume/page.tsx`:
  - `https://docs.google.com/document/d/1cW0W3FaR0ImNqtcg4APJV6QT8t3alWRQ/view`
- Verify that the Google Doc:
  1. Contains **zero C++** references and zero **"Senior"** wording.
  2. Lists **Python (FastAPI)** as primary backend and **Java (Spring Boot)** as secondary backend, plus **React / Next.js / TypeScript**.
  3. Matches the verified project summaries for **Zipflo**, **BugMind AI**, **Interview AI**, and **MCU BCA**.
- Also visit `/resume` on your deployed site and click **Save / Print PDF** to verify clean single/two-page print formatting.

---

## 3. Add Real Engineering Proof to GitHub Repositories

Recruiters and engineering managers at international companies evaluate early-career engineers heavily on repository discipline:

- **Upgrade Flagship `README.md` Files** (`bugmind-ai`, `Interview-Plan`, `anant-movies`):
  - Add architecture diagram / request flow, screenshots, `.env.example` setup instructions, and tech stack summary.
- **Add Real Automated Tests**:
  - Add pytest unit/API tests in Python repos (`bugmind-ai`), JUnit tests in Java services, or Jest/Vitest/Playwright tests in TypeScript repos.
- **Record 30-45 Second Product Walkthroughs**:
  - Capture quick screen recordings / GIFs of **Zipflo**, **BugMind AI**, and **Interview AI** in action and attach them to GitHub READMEs and LinkedIn Featured posts.
- **Measure Verified Benchmarks** *(do not guess numbers)*:
  - Run Chrome DevTools **Lighthouse** on deployed URLs and note real Performance / Accessibility / SEO scores.
  - Measure real FastAPI / Spring Boot endpoint response latency or test pass counts.
  - Once measured, update `frontend/src/data/portfolio.ts` with those real verified metrics.

---

## 4. Client Endorsements Attribution (Optional, High Trust)

- Currently `ExperienceSection.tsx` includes delivery summaries for **Zipflo Hyperlocal Marketplace** and **Anant Movies Studio**.
- Ask both clients for a 1-2 line written quote along with permission to display their **Name, Role/Company, or LinkedIn URL** — named attribution significantly increases international recruiter confidence.

---

## 5. Pre-Launch Mobile & End-to-End Test Checklist

After deploying to Vercel, open your live URL on your phone (and desktop) and verify every interactive flow:

- [ ] **Navbar**: Mobile menu opens/closes cleanly; **Recruiter Brief** modal opens and closes via button & `Esc`.
- [ ] **Hero**: Headline & metrics fit cleanly with zero horizontal scrollbar; Email Copy works; Switcher tabs (`Zipflo`, `BugMind AI`, `Interview AI`) change previews smoothly.
- [ ] **Projects**: Filter pills filter correctly; clicking a row opens the right **Architecture Drawer**; **Full Page** links navigate to `/projects/[id]`.
- [ ] **Systems (`EngineeringDepth`)**: **Run Live Trace** animates stages 01-04; stack tabs switch; `<pre>` code snippets scroll inside the code card without stretching the mobile page; Copy button works.
- [ ] **GitHub Section**: Live contribution calendar scrolls cleanly inside its card on mobile; repository cards link correctly.
- [ ] **Writing Section**: All 3 `/writing/[slug]` architecture articles load properly.
- [ ] **Contact Section**: Compact **Inquiry Context** pills (`Full-Stack Engineer`, `AI / LLM Systems Engineer`, `Python / FastAPI Engineer`, `Java Spring Boot Engineer`, `Full-Stack Internship`, `Freelance / Contract`, `Other`) work; clicking **Other** reveals custom text input; **Chat on WhatsApp** opens your WhatsApp chat; form submits or opens pre-filled email.
- [ ] **AI Copilot**: Floating drawer fits mobile viewport cleanly; starter prompts answer accurately; unknown/rate questions reveal **Direct Email** and **WhatsApp** buttons.

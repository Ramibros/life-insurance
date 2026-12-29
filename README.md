# NIRBHAR — Life Insurance Management Website

University group project: a zero-dependency static prototype built with plain HTML5, CSS3 and vanilla JavaScript. `localStorage` acts as a mock database, so the site runs from any static server or directly from disk — no build step and no framework.

## Run locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 5500 --bind 127.0.0.1
# http://127.0.0.1:5500/
```

## Project structure

```
index.html                    Home page (landing page)
assets/
  css/base.css                Design tokens, typography, buttons, forms, cards, tables
  css/layout.css              Header, footer, navigation and shared page shells
  css/home.css                Home page styles
  img/favicon.svg
  js/data.js                  Seed data (plans, FAQs, testimonials, sample records)
  js/store.js                 localStorage store, premium calculator, helpers
  js/components.js            Shared header/footer, icons, toasts, UI helpers
  js/pages/home.js            Home page interactions
pages/                        Team pages (sign-in, plans, dashboard, admin, ...)
```

## Team workflow

Every member works on their own pages and commits from their own GitHub account.

```powershell
# first time only
git clone https://github.com/Ramibros/life-insurance.git
cd life-insurance
git config user.name "Your Name"
git config user.email "your-github-email@example.com"

# every time you start working
git pull origin main
git checkout -b feature/<your-feature>

# ... make your changes ...

git add .
git commit -m "feat(<area>): short description"
git push -u origin feature/<your-feature>
```

Then open a pull request on GitHub and merge it into `main`.

## Pages

Routes already linked from the home page and the shared header/footer:

| Area | Files under `pages/` |
|---|---|
| Authentication | `login.html`, `register.html`, `verify-otp.html`, `forgot-password.html`, `admin/login.html` |
| Public | `plans.html`, `compare.html`, `calculator.html`, `about.html`, `chat.html`, `quiz.html` |
| Customer portal | `dashboard.html`, `profile.html`, `apply.html`, `policies.html`, `pay-premium.html`, `payment-history.html`, `claims.html`, `claim-status.html` |
| Admin console | `admin/index.html`, `admin/plans.html`, `admin/reports.html`, `admin/customers.html`, `admin/applications.html`, `admin/claims.html` |

## Notes

- Sign-in, OTP, password reset and payments are simulated in the browser for the prototype. Nothing is sent to a server.
- Deploy target: GitHub Pages (repository settings → Pages → deploy from `main` / root).

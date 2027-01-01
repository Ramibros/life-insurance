# NIRBHAR — Life Insurance Management Website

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

## Pages


| Area | Files under `pages/` |
|---|---|
| Authentication | `login.html`, `register.html`, `verify-otp.html`, `forgot-password.html`, `admin/login.html` |
| Public | `plans.html`, `compare.html`, `calculator.html`, `about.html`, `chat.html`, `quiz.html` |
| Customer portal | `dashboard.html`, `profile.html`, `apply.html`, `policies.html`, `pay-premium.html`, `payment-history.html`, `claims.html`, `claim-status.html` |
| Admin console | `admin/index.html`, `admin/plans.html`, `admin/reports.html`, `admin/customers.html`, `admin/applications.html`, `admin/claims.html` |

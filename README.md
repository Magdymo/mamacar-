# MamaCare — Bilingual Women's Health & Pregnancy Calculators

**Arabic-first, English secondary. Local-only privacy. No backend, no sign-up.**

Beautiful, medically responsible calculators for menstrual cycle, ovulation estimation, pregnancy dating, pregnancy weight guidance, and maternal health tools.

## Features
- **Home dashboard** — hero, 3 main cards, additional tools, articles, FAQ
- **Cycle calculator** — LMP, cycle length 21–45, period duration, regularity. Next period, ovulation = next period −14, fertile = ovulation −5 → ovulation. Colored monthly calendar. Not contraception.
- **Pregnancy calculator** — LMP + 280 + (cycle −28) OR clinician-confirmed due date as primary. Gestational age weeks+days, trimester, days remaining. No IVF dating.
- **Weight calculator** — BMI = kg / m². CDC singleton & twins ranges (see weight.html table). No diagnosis, no labeling gain as unsafe. No triplets extrapolation. Weight history chart.
- **Additional tools** — BMI, weeks-to-months, contraction timer (start/stop + history, not a substitute for medical assessment), due date calculator
- **Local journal** — notes + weight entries in localStorage only. Export JSON, Delete All.
- **Articles & FAQ** — sourced content with dates. Sources: CDC, ACOG, NHS, Office on Women's Health.
- **Privacy** — No trackers, no ads, no server transmission, no health data in URLs/logs. Clearing browser data erases records, no sync.
- **PWA** — manifest + service worker for offline shell. Service worker never caches health records.
- **SEO** — bilingual titles/meta, OG, sitemap.xml, robots.txt, semantic HTML.
- **Accessibility** — semantic HTML, labels, focus indicators, keyboard nav, mobile bottom nav, RTL/LTR switch.

## Medical Formulas (verified)
- Due date = LMP + 280 days + (cycle length − 28), conventional estimate for regular cycles
- Gestational age = days since reference LMP → completed weeks + remaining days
- Ovulation = next period − 14 days
- Fertile window = ovulation −5 days → ovulation day
- BMI = weight kg / (height m)²
- CDC singleton: <18.5: 12.7–18.1, 18.5–24.9: 11.3–15.9, 25–29.9: 6.8–11.3, 30–39.9: 5.0–9.1
- CDC twins: <18.5: 22.7–28.1, 18.5–24.9: 16.8–24.5, 25–29.9: 14.1–22.7, Obese: 11.3–19.1

## Tech
HTML5, CSS3, Vanilla JS only. No build tools. All UI text via `assets/js/i18n.js` dictionaries (ar/en). Date arithmetic uses UTC date-only to avoid timezone off-by-one.

## Files
```
index.html, cycle.html, pregnancy.html, weight.html, tools.html, articles.html, privacy.html
assets/css/style.css
assets/js/app.js, i18n.js, cycle.js, pregnancy.js, weight.js, tools.js, storage.js, calendar.js
assets/img/
manifest.webmanifest, service-worker.js, robots.txt, sitemap.xml, README.md
```

## GitHub Pages Deployment
1. Create repo, e.g. `MamaCare`
2. Upload all files/folders to repo root (keep structure). Or put in `docs/` and set Pages source to `docs`.
3. Repo → Settings → Pages → Source: Deploy from branch → Branch: `main` → Folder: `/ (root)` → Save
4. Wait 1–2 min. URL: `https://<username>.github.io/MamaCare/` (project) or `https://<username>.github.io/` (user site)
5. All links are relative (`assets/...`, `./index.html`) so subpath works. For sitemap, replace `index.html` with full URL if you want absolute URLs.

### Local test
```bash
# Python
python3 -m http.server 8000
# open http://localhost:8000/
# Service worker requires http, not file://
```

## QA Checklist (tested logic)
- Leap year: 2024-02-29 + 280 days, month/year boundaries
- Cycle 21, 28, 35 days
- Invalid dates, future LMP rejected, missing fields
- BMI boundaries: 18.5, 25, 30
- Singleton vs twins ranges
- Arabic RTL / English LTR toggle persists in localStorage
- Mobile 360px / desktop 1200px
- localStorage export/delete
- Offline shell after first load

## Medical Sources
- CDC — Pregnancy Weight Gain: https://www.cdc.gov/maternal-infant-health/pregnancy-weight-gain/
- CDC — BMI: https://www.cdc.gov/bmi/
- ACOG: https://www.acog.org/
- NHS — Pregnancy / Due Date: https://www.nhs.uk/pregnancy/
- Office on Women's Health — Pregnancy: https://www.womenshealth.gov/pregnancy

## Disclaimer
Educational estimates only. Not diagnosis, treatment, fertility guarantee, or contraception. Seek medical care for concerns.

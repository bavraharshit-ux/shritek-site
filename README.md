# SHRITEK ENERGY — Website

**Lithium-Ion Battery Supplier | NCR | B2B Lead Generation Website**

---

## Files

```
shritek-site/
├── index.html        ← Main website (all sections)
├── style.css         ← All styles (mobile-first)
├── main.js           ← Nav, tabs, form logic, Google Sheets
├── setup-sheets.gs   ← Google Apps Script (paste into script.google.com)
└── README.md         ← This file
```

---

## Deployment to GitHub Pages (5 minutes)

1. Go to github.com → your repo `bavraharshit-ux/shritek-site`
2. Replace all existing files with the new ones from this folder
3. Commit and push:
   ```bash
   git add .
   git commit -m "Upgrade: new B2B lead gen website"
   git push
   ```
4. Go to Settings → Pages → Source: Deploy from branch → `main` / `root`
5. Your site will be live at: `https://bavraharshit-ux.github.io/shritek-site/`

---

## Google Sheets Lead Capture Setup (10 minutes)

### Step 1 — Create the Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: `SHRITEK ENERGY — Leads`
4. Copy the Sheet ID from the URL  
   URL looks like: `https://docs.google.com/spreadsheets/d/SHEET_ID_IS_HERE/edit`

### Step 2 — Deploy the Apps Script
1. Go to [script.google.com](https://script.google.com)
2. Click **New Project**
3. Paste the full contents of `setup-sheets.gs`
4. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with your actual Sheet ID
5. Save the project
6. Click **Deploy → New Deployment**
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Click **Deploy** → **Authorize** when prompted
8. Copy the **Web App URL**

### Step 3 — Connect to the Website
1. Open `main.js`
2. Find this line:
   ```js
   const SHEET_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace with your actual URL:
   ```js
   const SHEET_URL = 'https://script.google.com/macros/s/YOUR_ID/exec';
   ```
4. Save and push to GitHub

**Done!** Every form submission will now:
- ✅ Save to Google Sheets automatically
- ✅ Send email notification to batterylinelaser@gmail.com
- ✅ Show success message to user with WhatsApp link

---

## WhatsApp Integration

The WhatsApp button is pre-configured with:
- **Number:** +91 98795 40202
- **Pre-filled message:** "Hello, I want to enquire about lithium-ion batteries."

No setup required — works immediately.

---

## SEO Keywords Already Included

- Lithium-ion battery supplier Noida
- 18650 cells supplier NCR
- LFP battery supplier India
- Lithium cell wholesale Delhi
- Battery pack supplier Greater Noida

---

## Customising Products

Edit the tab panels in `index.html`. Each product has:
- Spec grid (capacity, voltage, cycle life, chemistry, size, MOQ)
- Application tags
- Quote CTA buttons with pre-filled WhatsApp messages

---

## Contact Details in Website

| Field | Value |
|-------|-------|
| Phone | +91 98795 40202 |
| Email | batterylinelaser@gmail.com |
| WhatsApp | +91 98795 40202 |
| Address | 756/6 Pratibha Colony, Mawana, Meerut – 250401, U.P. |
| GSTIN | 09ABRCS2596N1Z7 |
| CIN | U27201UP2025PTC232223 |
| PAN | ABRCS2596N |

---

## Performance Notes

- No jQuery, no Bootstrap, no heavy frameworks
- Single CSS file (~8KB gzipped)
- Single JS file (~4KB gzipped)
- Google Fonts loaded with `preconnect` for speed
- All images: use WebP format if you add any
- Mobile-first responsive design

---

*Built for SHRITEK ENERGY — 2025*

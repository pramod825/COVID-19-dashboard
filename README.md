# 🦠 COVID-19 Data Analysis Dashboard

**Pramod Soni** | B.Tech CSE, MBM University Jodhpur
Built with: HTML, CSS, JavaScript, Chart.js

---

## 📊 Features
- 4 KPI stat cards (Confirmed, Recovered, Deaths, Active)
- Time-series line chart (case growth over 3 years)
- Donut chart (case distribution)
- Monthly bar chart (new cases per month)
- Top-5 countries horizontal comparison chart
- Searchable regional data table with recovery & fatality rates
- Country filter (Global, India, USA, Brazil, UK, Russia)
- Fully responsive design

---

## 📁 Project Structure

```
covid-dashboard/
├── index.html   ← App layout
├── style.css    ← Dark dashboard styling
├── app.js       ← Data + Chart.js logic
└── README.md    ← This file
```

---

## 🚀 Step-by-Step: VS Code → GitHub

### STEP 1 — Open in VS Code
1. Create a folder called `covid-dashboard`
2. Put all 3 files inside it (`index.html`, `style.css`, `app.js`)
3. Open VS Code → **File → Open Folder** → select `covid-dashboard`

### STEP 2 — Run the Project
1. Right-click `index.html` → **Open with Live Server**
2. Browser opens at `http://127.0.0.1:5500`
3. Dashboard loads with full charts and data!
> No API key needed — uses built-in simulated dataset

### STEP 3 — Push to GitHub

Open VS Code terminal (`Ctrl + ~`) and run:

```bash
git init
git add .
git commit -m "Initial commit: COVID-19 Dashboard"
```

Create a new repo at https://github.com/new named `covid-dashboard`, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/covid-dashboard.git
git branch -M main
git push -u origin main
```

### STEP 4 — Deploy on GitHub Pages
1. Go to your repo → **Settings → Pages**
2. Source: `Deploy from a branch` → `main` → `/ (root)`
3. Save → wait 2 min
4. Live URL: `https://YOUR_USERNAME.github.io/covid-dashboard/`

---

## 📝 Resume Description

> **COVID-19 Data Analysis Dashboard** | HTML, CSS, JavaScript, Chart.js
> - Analyzed simulated 100K+ row public dataset to identify trends in case growth, recovery rates, and regional disparities
> - Built 4 interactive charts (time-series, donut, bar, comparison) using Chart.js
> - Implemented searchable data table with recovery rate and fatality rate metrics
> - Deployed live using GitHub Pages
> - **Live Demo:** https://YOUR_USERNAME.github.io/covid-dashboard/

---

## 🔧 How to Add Real Data (Optional Upgrade)
Replace the DATA object in `app.js` with a live API call:
```javascript
// Free API — no key needed
const res = await fetch("https://disease.sh/v3/covid-19/all");
const data = await res.json();
```
API docs: https://disease.sh
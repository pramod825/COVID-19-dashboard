/**
 * COVID-19 Data Analysis Dashboard — app.js
 * Pramod Soni | Uses Chart.js + simulated dataset
 * (In real project, replace with live API or CSV data)
 */

// ============================================================
//  SIMULATED DATASET (mimics 100K+ row public dataset)
//  Source style: Johns Hopkins University / Our World in Data
// ============================================================
const DATA = {
  Global: {
    confirmed: 704753890, recovered: 675423121, deaths: 7010681,
    newConfirmed: 12400, newDeaths: 89,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [400,900000,12000000,42000000,95000000,132000000,195000000,244000000,310000000,497000000,562000000,623000000,671000000,704000000],
      recovered: [300,720000,10100000,38100000,83000000,117000000,172000000,218000000,279000000,450000000,510000000,567000000,615000000,675000000],
      deaths:    [15,46000,560000,1130000,2040000,2860000,4180000,4940000,5610000,6170000,6380000,6640000,6830000,7010000],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [4200000,3800000,6700000,8900000,7200000,6100000,9400000,8100000,5300000,4700000,3900000,3200000],
    }
  },
  India: {
    confirmed: 44690112, recovered: 44149406, deaths: 530779,
    newConfirmed: 340, newDeaths: 3,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [0,12000,900000,7490000,10600000,14000000,31200000,34100000,35600000,43000000,43800000,44400000,44600000,44690000],
      recovered: [0,10800,805000,7100000,10200000,12100000,30400000,33800000,35200000,42500000,43400000,44000000,44100000,44149000],
      deaths:    [0,415,25602,114031,152879,192311,419470,453708,481893,521745,525474,528935,530194,530779],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [11000,8900,22000,380000,160000,42000,37000,31000,22000,18000,13000,9000],
    }
  },
  USA: {
    confirmed: 103802702, recovered: 100900000, deaths: 1127152,
    newConfirmed: 5200, newDeaths: 40,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [1,800000,3500000,8300000,27000000,31400000,34400000,45100000,75000000,80300000,89000000,96600000,101000000,103800000],
      recovered: [0,650000,3100000,7600000,25000000,28900000,31500000,42000000,71000000,77000000,85800000,93700000,98200000,100900000],
      deaths:    [0,54881,150283,228279,412551,568968,626418,744986,871622,991502,1021496,1073404,1104490,1127152],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [2100000,1400000,1900000,2500000,1600000,980000,2900000,2100000,1200000,980000,720000,540000],
    }
  },
  Brazil: {
    confirmed: 37076053, recovered: 36700000, deaths: 699276,
    newConfirmed: 2100, newDeaths: 28,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [0,73000,2000000,5440000,9000000,14200000,19700000,21900000,24300000,29900000,33500000,34700000,36700000,37076000],
      recovered: [0,65000,1800000,5200000,8400000,12700000,18400000,21000000,23400000,29200000,32900000,34100000,36100000,36700000],
      deaths:    [0,5017,72100,160074,222666,362370,541266,607722,624891,661966,680048,688499,697100,699276],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [900000,700000,1400000,1900000,1200000,680000,1100000,860000,520000,410000,300000,220000],
    }
  },
  UK: {
    confirmed: 24649482, recovered: 24100000, deaths: 227070,
    newConfirmed: 980, newDeaths: 12,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [0,160000,294000,890000,3700000,4300000,5500000,8300000,16200000,21000000,22600000,23400000,24200000,24649000],
      recovered: [0,149000,278000,840000,3500000,4100000,5200000,8000000,15900000,20600000,22100000,22900000,23700000,24100000],
      deaths:    [0,21678,45752,47742,101612,127400,130497,139462,152479,171832,183964,194100,225000,227070],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [720000,540000,710000,890000,610000,490000,820000,720000,380000,310000,240000,180000],
    }
  },
  Russia: {
    confirmed: 22103358, recovered: 21600000, deaths: 399429,
    newConfirmed: 1800, newDeaths: 22,
    timeSeries: {
      labels: ["Jan'20","Apr'20","Jul'20","Oct'20","Jan'21","Apr'21","Jul'21","Oct'21","Jan'22","Apr'22","Jul'22","Oct'22","Jan'23","Jun'23"],
      confirmed: [0,94000,700000,1700000,3300000,4800000,5900000,7800000,10800000,17900000,18500000,21200000,21900000,22103000],
      recovered: [0,84000,654000,1510000,2900000,4300000,5200000,6800000,9900000,17400000,18000000,20700000,21400000,21600000],
      deaths:    [0,867,11659,29189,60965,105512,156170,224063,312993,368879,375068,393000,399000,399429],
    },
    monthly: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      cases:  [540000,480000,610000,780000,420000,300000,560000,440000,320000,280000,200000,160000],
    }
  }
};

// Top 5 countries comparison data
const TOP5 = {
  labels: ["USA", "India", "Brazil", "UK", "Russia"],
  confirmed: [103802702, 44690112, 37076053, 24649482, 22103358],
  deaths:    [1127152,   530779,   699276,   227070,   399429],
};

// Regional table data
const TABLE_DATA = [
  { country: "🇺🇸 USA",     confirmed: 103802702, recovered: 100900000, deaths: 1127152 },
  { country: "🇮🇳 India",   confirmed: 44690112,  recovered: 44149406,  deaths: 530779  },
  { country: "🇧🇷 Brazil",  confirmed: 37076053,  recovered: 36700000,  deaths: 699276  },
  { country: "🇫🇷 France",  confirmed: 38997490,  recovered: 38200000,  deaths: 167642  },
  { country: "🇩🇪 Germany", confirmed: 38436882,  recovered: 37900000,  deaths: 174979  },
  { country: "🇬🇧 UK",      confirmed: 24649482,  recovered: 24100000,  deaths: 227070  },
  { country: "🇷🇺 Russia",  confirmed: 22103358,  recovered: 21600000,  deaths: 399429  },
  { country: "🇰🇷 S. Korea",confirmed: 31719460,  recovered: 31500000,  deaths: 34571   },
  { country: "🇯🇵 Japan",   confirmed: 33803572,  recovered: 33400000,  deaths: 74694   },
  { country: "🇮🇹 Italy",   confirmed: 25908136,  recovered: 25500000,  deaths: 191232  },
  { country: "🇪🇸 Spain",   confirmed: 13897589,  recovered: 13600000,  deaths: 121852  },
  { country: "🇲🇽 Mexico",  confirmed: 7633355,   recovered: 7300000,   deaths: 333887  },
];

// ============================================================
//  CHART INSTANCES
// ============================================================
let lineChart, donutChart, barChart, countryChart;

// ============================================================
//  INITIALISE
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderAll("Global");
  renderTable(TABLE_DATA);

  document.getElementById("country-select").addEventListener("change", e => {
    renderAll(e.target.value);
  });

  document.getElementById("search-table").addEventListener("input", e => {
    const q = e.target.value.toLowerCase();
    const filtered = TABLE_DATA.filter(r => r.country.toLowerCase().includes(q));
    renderTable(filtered);
  });
});

// ============================================================
//  RENDER ALL
// ============================================================
function renderAll(country) {
  const d = DATA[country];
  renderStats(d);
  renderLineChart(d);
  renderDonut(d);
  renderBarChart(d);
  renderCountryChart();
}

// ============================================================
//  STAT CARDS
// ============================================================
function renderStats(d) {
  document.getElementById("total-confirmed").textContent = fmt(d.confirmed);
  document.getElementById("total-recovered").textContent  = fmt(d.recovered);
  document.getElementById("total-deaths").textContent    = fmt(d.deaths);
  document.getElementById("total-active").textContent    = fmt(d.confirmed - d.recovered - d.deaths);
  document.getElementById("confirmed-change").textContent = `+${fmt(d.newConfirmed)} today`;
  document.getElementById("recovered-change").textContent = `Recovery rate: ${((d.recovered/d.confirmed)*100).toFixed(1)}%`;
  document.getElementById("deaths-change").textContent   = `+${d.newDeaths} today | CFR: ${((d.deaths/d.confirmed)*100).toFixed(2)}%`;
  document.getElementById("active-change").textContent   = `${((( d.confirmed - d.recovered - d.deaths)/d.confirmed)*100).toFixed(1)}% of total`;
  document.getElementById("last-updated").textContent    = "Data as of: June 2023";
}

// ============================================================
//  LINE CHART
// ============================================================
function renderLineChart(d) {
  const ctx = document.getElementById("lineChart").getContext("2d");
  if (lineChart) lineChart.destroy();
  lineChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: d.timeSeries.labels,
      datasets: [
        { label: "Confirmed", data: d.timeSeries.confirmed, borderColor: "#f59e0b", backgroundColor: "rgba(245,158,11,0.07)", tension: 0.4, pointRadius: 3, borderWidth: 2 },
        { label: "Recovered", data: d.timeSeries.recovered, borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.07)", tension: 0.4, pointRadius: 3, borderWidth: 2 },
        { label: "Deaths",    data: d.timeSeries.deaths,    borderColor: "#ef4444", backgroundColor: "rgba(239,68,68,0.07)",   tension: 0.4, pointRadius: 3, borderWidth: 2 },
      ]
    },
    options: chartOptions("y", true)
  });
}

// ============================================================
//  DONUT CHART
// ============================================================
function renderDonut(d) {
  const ctx = document.getElementById("donutChart").getContext("2d");
  const active = d.confirmed - d.recovered - d.deaths;
  if (donutChart) donutChart.destroy();
  donutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Recovered", "Deaths", "Active"],
      datasets: [{
        data: [d.recovered, d.deaths, active],
        backgroundColor: ["#10b981","#ef4444","#60a5fa"],
        borderColor: "#0d1821",
        borderWidth: 3,
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom", labels: { color: "#64748b", font: { size: 11 }, padding: 14 } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)}` } }
      },
      cutout: "65%",
    }
  });
}

// ============================================================
//  BAR CHART
// ============================================================
function renderBarChart(d) {
  const ctx = document.getElementById("barChart").getContext("2d");
  if (barChart) barChart.destroy();
  barChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: d.monthly.labels,
      datasets: [{
        label: "New Cases",
        data: d.monthly.cases,
        backgroundColor: "rgba(96,165,250,0.7)",
        borderColor: "#60a5fa",
        borderWidth: 1,
        borderRadius: 4,
      }]
    },
    options: chartOptions("y", false)
  });
}

// ============================================================
//  COUNTRY COMPARISON CHART
// ============================================================
function renderCountryChart() {
  const ctx = document.getElementById("countryChart").getContext("2d");
  if (countryChart) countryChart.destroy();
  countryChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: TOP5.labels,
      datasets: [
        { label: "Confirmed", data: TOP5.confirmed, backgroundColor: "rgba(245,158,11,0.7)", borderRadius: 4 },
        { label: "Deaths",    data: TOP5.deaths,    backgroundColor: "rgba(239,68,68,0.7)",  borderRadius: 4 },
      ]
    },
    options: { ...chartOptions("y", false), indexAxis: "y" }
  });
}

// ============================================================
//  TABLE
// ============================================================
function renderTable(data) {
  const tbody = document.getElementById("table-body");
  tbody.innerHTML = data.map((r, i) => {
    const recoveryRate = ((r.recovered / r.confirmed) * 100).toFixed(1);
    const fatalityRate = ((r.deaths / r.confirmed) * 100).toFixed(2);
    const rClass = recoveryRate >= 95 ? "rate-high" : recoveryRate >= 85 ? "rate-medium" : "rate-low";
    const fClass = fatalityRate <= 1 ? "rate-high" : fatalityRate <= 3 ? "rate-medium" : "rate-low";
    return `<tr>
      <td style="color:var(--muted)">${i + 1}</td>
      <td><strong>${r.country}</strong></td>
      <td style="color:var(--confirmed)">${fmt(r.confirmed)}</td>
      <td style="color:var(--recovered)">${fmt(r.recovered)}</td>
      <td style="color:var(--deaths)">${fmt(r.deaths)}</td>
      <td><span class="rate-badge ${rClass}">${recoveryRate}%</span></td>
      <td><span class="rate-badge ${fClass}">${fatalityRate}%</span></td>
    </tr>`;
  }).join("");
}

// ============================================================
//  SHARED CHART OPTIONS
// ============================================================
function chartOptions(axis, fill) {
  return {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#132030",
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        titleColor: "#e2e8f0",
        bodyColor: "#94a3b8",
        callbacks: { label: ctx => ` ${ctx.dataset.label}: ${fmt(ctx.raw)}` }
      }
    },
    scales: {
      x: { ticks: { color: "#64748b", font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.04)" } },
      y: { ticks: { color: "#64748b", font: { size: 10 }, callback: v => shortFmt(v) }, grid: { color: "rgba(255,255,255,0.04)" } }
    }
  };
}

// ============================================================
//  HELPERS
// ============================================================
function fmt(n) {
  if (n === undefined || n === null) return "--";
  return Number(n).toLocaleString();
}
function shortFmt(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return n;
}
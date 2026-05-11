const salesData = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  revenue: [72000, 84000, 79000, 96000, 104000, 112000, 121000, 118000, 126000, 132000, 146000, 158000],
  regions: ["North", "South", "East", "West", "Central"],
  regionalSales: [310000, 245000, 285000, 265000, 175000],
  categories: ["Electronics", "Furniture", "Apparel", "Beauty", "Grocery", "Sports"],
  categorySales: [340000, 220000, 188000, 146000, 214000, 172000],
  channels: ["Website", "Retail", "Marketplace", "Partners", "Mobile"],
  currentChannel: [92, 76, 84, 68, 88],
  previousChannel: [80, 72, 77, 61, 74],
  quarters: ["Q1", "Q2", "Q3", "Q4"],
  profit: [118000, 146000, 172000, 205000]
};

const palette = {
  teal: "#0f766e",
  blue: "#2563eb",
  rose: "#e11d48",
  amber: "#d97706",
  violet: "#7c3aed",
  cyan: "#0891b2",
  grid: "#d9e1ea",
  ink: "#17202a"
};

Chart.defaults.font.family = 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
Chart.defaults.color = "#66758a";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.tooltip.backgroundColor = "#17202a";
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.cornerRadius = 8;

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function createRevenueChart() {
  const ctx = document.getElementById("revenueChart");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: salesData.months,
      datasets: [{
        label: "Revenue",
        data: salesData.revenue,
        borderColor: palette.teal,
        backgroundColor: "rgba(15, 118, 110, 0.12)",
        fill: true,
        tension: 0.35,
        pointBackgroundColor: palette.teal,
        pointBorderWidth: 0,
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: palette.grid },
          ticks: { callback: (value) => currency(value) }
        },
        x: { grid: { display: false } }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) => `Revenue: ${currency(context.parsed.y)}`
          }
        }
      }
    }
  });
}

function createRegionChart() {
  const ctx = document.getElementById("regionChart");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: salesData.regions,
      datasets: [{
        data: salesData.regionalSales,
        backgroundColor: [palette.teal, palette.blue, palette.rose, palette.amber, palette.violet],
        borderColor: "#ffffff",
        borderWidth: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) => `${context.label}: ${currency(context.parsed)}`
          }
        }
      }
    }
  });
}

function createCategoryChart() {
  const ctx = document.getElementById("categoryChart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: salesData.categories,
      datasets: [{
        label: "Sales",
        data: salesData.categorySales,
        backgroundColor: [palette.blue, palette.teal, palette.rose, palette.amber, palette.cyan, palette.violet],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: palette.grid },
          ticks: { callback: (value) => `$${value / 1000}k` }
        },
        x: { grid: { display: false } }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `Sales: ${currency(context.parsed.y)}`
          }
        }
      }
    }
  });
}

function createChannelChart() {
  const ctx = document.getElementById("channelChart");

  new Chart(ctx, {
    type: "radar",
    data: {
      labels: salesData.channels,
      datasets: [
        {
          label: "Current",
          data: salesData.currentChannel,
          borderColor: palette.blue,
          backgroundColor: "rgba(37, 99, 235, 0.16)",
          pointBackgroundColor: palette.blue
        },
        {
          label: "Previous",
          data: salesData.previousChannel,
          borderColor: palette.amber,
          backgroundColor: "rgba(217, 119, 6, 0.12)",
          pointBackgroundColor: palette.amber
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          suggestedMin: 0,
          suggestedMax: 100,
          grid: { color: palette.grid },
          angleLines: { color: palette.grid },
          pointLabels: { color: palette.ink, font: { weight: 700 } }
        }
      }
    }
  });
}

function createProfitChart() {
  const ctx = document.getElementById("profitChart");

  new Chart(ctx, {
    type: "polarArea",
    data: {
      labels: salesData.quarters,
      datasets: [{
        label: "Profit",
        data: salesData.profit,
        backgroundColor: [
          "rgba(15, 118, 110, 0.72)",
          "rgba(37, 99, 235, 0.72)",
          "rgba(225, 29, 72, 0.72)",
          "rgba(217, 119, 6, 0.72)"
        ],
        borderColor: "#ffffff",
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: palette.grid },
          ticks: {
            backdropColor: "transparent",
            callback: (value) => `$${value / 1000}k`
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) => `${context.label}: ${currency(context.parsed.r)}`
          }
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createRevenueChart();
  createRegionChart();
  createCategoryChart();
  createChannelChart();
  createProfitChart();
});

// ===== APP.JS — S&P 500 Investment Dashboard =====

// Register datalabels plugin if available
if (typeof ChartDataLabels !== 'undefined') {
  Chart.register(ChartDataLabels);
}

// Live date
const dateEl = document.getElementById('live-date');
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// ===== COLOR HELPERS =====
function getScoreColor(score) {
  if (score >= 90) return '#10b981';
  if (score >= 80) return '#6366f1';
  if (score >= 70) return '#f59e0b';
  return '#ef4444';
}

function getRatingClass(rating) {
  if (rating === 'Buy') return 'badge-buy';
  if (rating === 'Hold') return 'badge-hold';
  return 'badge-watch';
}

function formatNum(n) {
  if (n >= 1000) return '$' + (n / 1000).toFixed(1) + 'T';
  return '$' + n.toFixed(0) + 'B';
}

// ===== CHART 1: Sector Pie =====
(function() {
  const ctx = document.getElementById('sectorPieChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: SECTOR_DATA.labels,
      datasets: [{
        data: SECTOR_DATA.data,
        backgroundColor: SECTOR_DATA.colors,
        borderColor: '#141b2d',
        borderWidth: 2,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#94a3b8',
            font: { size: 10 },
            boxWidth: 10,
            padding: 8
          }
        },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              return ` ${ctx.label}: ${ctx.parsed.toFixed(1)}%`;
            }
          }
        }
      },
      cutout: '62%'
    }
  });
})();

// ===== CHART 2: Sector YTD Bar =====
(function() {
  const ctx = document.getElementById('sectorBarChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: SECTOR_PERFORMANCE.labels,
      datasets: [{
        label: 'YTD Return %',
        data: SECTOR_PERFORMANCE.data,
        backgroundColor: SECTOR_PERFORMANCE.colors,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.x.toFixed(1)}% YTD`
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#94a3b8', font: { size: 10 }, callback: v => v + '%' },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        },
        y: {
          ticks: { color: '#94a3b8', font: { size: 10 } },
          grid: { display: false },
          border: { color: 'transparent' }
        }
      }
    }
  });
})();

// ===== CHART 3: Revenue Bar Chart — Top 15 =====
(function() {
  const ctx = document.getElementById('revenueBarChart');
  if (!ctx) return;

  const top15 = [...SP500_DATA].sort((a, b) => b.revenue - a.revenue).slice(0, 15);
  const labels = top15.map(c => c.ticker);
  const revenues = top15.map(c => c.revenue);
  const netIncomes = top15.map(c => c.netIncome);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Revenue (B)',
          data: revenues,
          backgroundColor: 'rgba(99,102,241,0.75)',
          borderRadius: 4,
          borderSkipped: false,
          order: 1
        },
        {
          label: 'Net Income (B)',
          data: netIncomes,
          backgroundColor: 'rgba(16,185,129,0.75)',
          borderRadius: 4,
          borderSkipped: false,
          order: 2
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12 }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` $${ctx.parsed.y.toFixed(1)}B`
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#94a3b8', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.03)' },
          border: { color: 'transparent' }
        },
        y: {
          ticks: { color: '#94a3b8', font: { size: 10 }, callback: v => '$' + v + 'B' },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        }
      }
    }
  });
})();

// ===== CHART 4: Valuation Scatter (Bubble) =====
(function() {
  const ctx = document.getElementById('valuationScatter');
  if (!ctx) return;

  const sectorColors = {
    'Information Technology': '#6366f1',
    'Communication Services': '#f59e0b',
    'Financials': '#10b981',
    'Health Care': '#ec4899',
    'Consumer Discretionary': '#3b82f6',
    'Consumer Staples': '#14b8a6',
    'Energy': '#f97316'
  };

  // Group by sector
  const sectorGroups = {};
  SP500_DATA.forEach(c => {
    if (!sectorGroups[c.sector]) sectorGroups[c.sector] = [];
    sectorGroups[c.sector].push({
      x: c.peRatio,
      y: c.profitMargin,
      r: Math.max(5, Math.min(30, Math.sqrt(c.marketCap) * 0.6)),
      label: c.ticker
    });
  });

  const datasets = Object.entries(sectorGroups).map(([sector, pts]) => ({
    label: sector.replace('Information Technology','IT').replace('Communication Services','Comms').replace('Consumer Discretionary','Cons. Disc.'),
    data: pts,
    backgroundColor: (sectorColors[sector] || '#94a3b8') + 'bb',
    borderColor: sectorColors[sector] || '#94a3b8',
    borderWidth: 1.5
  }));

  new Chart(ctx, {
    type: 'bubble',
    data: { datasets },
    options: {
      responsive: true,
      interaction: { mode: 'point', intersect: true },
      plugins: {
        legend: {
          labels: { color: '#94a3b8', font: { size: 10 }, boxWidth: 10, padding: 8 },
          position: 'bottom'
        },
        tooltip: {
          callbacks: {
            label: ctx => {
              const d = ctx.raw;
              return ` ${d.label || ''} | P/E: ${d.x}x | Margin: ${d.y}%`;
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'P/E Ratio (lower = cheaper)', color: '#94a3b8', font: { size: 11 } },
          ticks: { color: '#94a3b8', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        },
        y: {
          title: { display: true, text: 'Net Profit Margin % (higher = better)', color: '#94a3b8', font: { size: 11 } },
          ticks: { color: '#94a3b8', font: { size: 10 }, callback: v => v + '%' },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        }
      }
    }
  });
})();

// ===== CHART 5: Risk/Reward Scatter =====
(function() {
  const ctx = document.getElementById('riskRewardChart');
  if (!ctx) return;

  const data = SP500_DATA.map(c => ({
    x: c.peRatio,
    y: c.revenueGrowth,
    r: 6,
    label: c.ticker
  }));

  new Chart(ctx, {
    type: 'bubble',
    data: {
      datasets: [{
        label: 'Companies',
        data,
        backgroundColor: data.map(d => {
          if (d.y > 30) return 'rgba(16,185,129,0.6)';
          if (d.y > 10) return 'rgba(99,102,241,0.6)';
          return 'rgba(245,158,11,0.5)';
        }),
        borderColor: 'transparent',
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => {
              const d = ctx.raw;
              return ` ${d.label}: Rev+${d.y}% | P/E ${d.x}x`;
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'P/E Ratio', color: '#94a3b8', font: { size: 9 } },
          ticks: { color: '#94a3b8', font: { size: 9 } },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        },
        y: {
          title: { display: true, text: 'Revenue Growth %', color: '#94a3b8', font: { size: 9 } },
          ticks: { color: '#94a3b8', font: { size: 9 }, callback: v => v + '%' },
          grid: { color: 'rgba(255,255,255,0.04)' },
          border: { color: 'transparent' }
        }
      }
    }
  });
})();

// ===== COMPANY CARDS =====
let currentSector = 'All';
let currentSort = 'score';
let currentData = [...SP500_DATA];

function renderCompanies(data) {
  const grid = document.getElementById('company-grid');
  const count = document.getElementById('showing-count');
  if (!grid) return;

  grid.innerHTML = '';
  if (count) count.textContent = `Showing ${data.length} companies`;

  data.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'company-card';
    card.style.animationDelay = `${i * 30}ms`;

    const scoreColor = getScoreColor(c.score);
    const badgeClass = getRatingClass(c.rating);

    card.innerHTML = `
      <div class="cc-header">
        <div class="cc-info">
          <span class="cc-ticker">${c.ticker}</span>
          <span class="cc-name" title="${c.name}">${c.name}</span>
        </div>
        <span class="cc-badge ${badgeClass}">${c.rating}</span>
      </div>
      <span class="cc-sector-tag">${c.sector.replace('Information Technology','IT').replace('Communication Services','Comms').replace('Consumer Discretionary','Consumer Disc.')}</span>
      <div class="cc-metrics">
        <div class="cc-metric">
          <span class="cc-metric-label">Mkt Cap</span>
          <span class="cc-metric-val">${formatNum(c.marketCap)}</span>
        </div>
        <div class="cc-metric">
          <span class="cc-metric-label">P/E</span>
          <span class="cc-metric-val">${c.peRatio}x</span>
        </div>
        <div class="cc-metric">
          <span class="cc-metric-label">Net Margin</span>
          <span class="cc-metric-val">${c.profitMargin}%</span>
        </div>
        <div class="cc-metric">
          <span class="cc-metric-label">Rev Growth</span>
          <span class="cc-metric-val" style="color:${c.revenueGrowth > 15 ? '#10b981' : '#e2e8f0'}">${c.revenueGrowth > 0 ? '+' : ''}${c.revenueGrowth}%</span>
        </div>
        <div class="cc-metric">
          <span class="cc-metric-label">Div Yield</span>
          <span class="cc-metric-val">${c.dividendYield > 0 ? c.dividendYield + '%' : '—'}</span>
        </div>
        <div class="cc-metric">
          <span class="cc-metric-label">Score</span>
          <span class="cc-metric-val" style="color:${scoreColor}">${c.score}/100</span>
        </div>
      </div>
      <div class="score-bar">
        <div class="score-fill" style="width:${c.score}%; background: linear-gradient(90deg, ${scoreColor}, ${scoreColor}88);"></div>
      </div>
    `;

    card.addEventListener('click', () => openModal(c));
    grid.appendChild(card);
  });
}

function filterAndSort() {
  let data = [...SP500_DATA];
  if (currentSector !== 'All') {
    data = data.filter(c => c.sector === currentSector);
  }
  data.sort((a, b) => {
    switch (currentSort) {
      case 'marketCap': return b.marketCap - a.marketCap;
      case 'peRatio': return a.peRatio - b.peRatio;
      case 'profitMargin': return b.profitMargin - a.profitMargin;
      case 'revenueGrowth': return b.revenueGrowth - a.revenueGrowth;
      default: return b.score - a.score;
    }
  });
  renderCompanies(data);
}

// Sector filter pills
document.getElementById('sector-filters')?.addEventListener('click', (e) => {
  if (e.target.classList.contains('pill')) {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    currentSector = e.target.dataset.sector;
    filterAndSort();
  }
});

// Sort select
document.getElementById('sort-select')?.addEventListener('change', (e) => {
  currentSort = e.target.value;
  filterAndSort();
});

// Initial render
filterAndSort();

// ===== TOP PICKS LIST =====
(function() {
  const list = document.getElementById('top-picks-list');
  if (!list) return;
  const topPicks = [...SP500_DATA].sort((a, b) => b.score - a.score).slice(0, 8);
  topPicks.forEach((c, i) => {
    const row = document.createElement('div');
    row.className = 'pick-row';
    row.innerHTML = `
      <span class="pick-rank">${i + 1}</span>
      <span class="pick-ticker">${c.ticker}</span>
      <span class="pick-name">${c.name.split(' ').slice(0, 2).join(' ')}</span>
      <span class="pick-score">${c.score}</span>
    `;
    row.addEventListener('click', () => openModal(c));
    list.appendChild(row);
  });
})();

// ===== MODAL =====
function openModal(c) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return;

  const scoreColor = getScoreColor(c.score);
  const badgeClass = getRatingClass(c.rating);

  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-ticker">${c.ticker} <span class="cc-badge ${badgeClass}" style="font-size:0.75rem;vertical-align:middle">${c.rating}</span></div>
      <div class="modal-company">${c.name} · ${c.sector}</div>
    </div>
    <p class="modal-desc">${c.description}</p>
    <div class="modal-metrics">
      <div class="modal-metric">
        <div class="modal-metric-label">Market Cap</div>
        <div class="modal-metric-val">${formatNum(c.marketCap)}</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">P/E Ratio</div>
        <div class="modal-metric-val">${c.peRatio}x</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">Revenue (FY24)</div>
        <div class="modal-metric-val">$${c.revenue}B</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">Net Income</div>
        <div class="modal-metric-val up">$${c.netIncome}B</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">Net Margin</div>
        <div class="modal-metric-val up">${c.profitMargin}%</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">Revenue Growth</div>
        <div class="modal-metric-val ${c.revenueGrowth > 0 ? 'up' : 'down'}">${c.revenueGrowth > 0 ? '+' : ''}${c.revenueGrowth}%</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">EPS</div>
        <div class="modal-metric-val">$${c.eps}</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-label">Dividend Yield</div>
        <div class="modal-metric-val">${c.dividendYield > 0 ? c.dividendYield + '%' : 'No Dividend'}</div>
      </div>
    </div>
    <div style="margin:0.5rem 0 1rem">
      <div style="font-size:0.8rem;color:#94a3b8;margin-bottom:0.4rem">Investment Score</div>
      <div style="display:flex;align-items:center;gap:0.75rem">
        <div style="flex:1;height:8px;background:rgba(255,255,255,0.08);border-radius:8px;overflow:hidden">
          <div style="width:${c.score}%;height:100%;background:linear-gradient(90deg,${scoreColor},${scoreColor}88);border-radius:8px"></div>
        </div>
        <span style="font-weight:700;color:${scoreColor};font-size:0.95rem">${c.score}/100</span>
      </div>
    </div>
    <div class="modal-pros-cons">
      <div class="modal-pros">
        <h4>✅ Bull Case</h4>
        <ul>${c.pros.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
      <div class="modal-cons">
        <h4>⚠️ Bear Case / Risks</h4>
        <ul>${c.cons.map(r => `<li>${r}</li>`).join('')}</ul>
      </div>
    </div>
  `;

  overlay.classList.add('open');
}

document.getElementById('modal-close')?.addEventListener('click', closeModal);
document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
  if (e.target.id === 'modal-overlay') closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function closeModal() {
  document.getElementById('modal-overlay')?.classList.remove('open');
}

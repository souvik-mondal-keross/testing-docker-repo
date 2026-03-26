/* ── Data ── */
const revenueData = {
  labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  revenue: [52000, 58000, 61000, 55000, 67000, 72000, 69000, 78000, 84320],
  target:  [55000, 58000, 62000, 60000, 65000, 68000, 72000, 75000, 82000],
};

const trafficData = {
  labels: ['Organic', 'Direct', 'Referral', 'Paid'],
  values: [42, 28, 18, 12],
  colors: ['#378add', '#5DCAA5', '#EF9F27', '#D85A30'],
};

const categoryData = {
  labels: ['Electronics', 'Apparel', 'Home', 'Sports', 'Beauty'],
  values: [320, 210, 185, 140, 88],
};

const transactions = [
  { customer: 'Sarah K.',  amount: '$240', status: 'paid'    },
  { customer: 'Tom R.',    amount: '$89',  status: 'pending' },
  { customer: 'Maya L.',   amount: '$512', status: 'paid'    },
  { customer: 'Dan P.',    amount: '$34',  status: 'failed'  },
  { customer: 'Rina S.',   amount: '$178', status: 'paid'    },
];

/* ── Chart defaults ── */
const tickStyle = { font: { size: 11 }, color: '#888780' };
const gridStyle = { color: 'rgba(128,128,128,0.1)' };

/* ── Line chart ── */
new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: revenueData.labels,
    datasets: [
      {
        label: 'Revenue',
        data: revenueData.revenue,
        borderColor: '#378add',
        backgroundColor: 'rgba(55,138,221,0.08)',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#378add',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Target',
        data: revenueData.target,
        borderColor: '#9FE1CB',
        borderWidth: 1.5,
        pointRadius: 0,
        borderDash: [4, 3],
        tension: 0.4,
        fill: false,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false },
    },
    scales: {
      x: { grid: { display: false }, ticks: tickStyle },
      y: {
        grid: gridStyle,
        ticks: {
          ...tickStyle,
          callback: v => '$' + (v / 1000).toFixed(0) + 'k',
        },
      },
    },
  },
});

/* ── Donut chart ── */
new Chart(document.getElementById('donutChart'), {
  type: 'doughnut',
  data: {
    labels: trafficData.labels,
    datasets: [{
      data: trafficData.values,
      backgroundColor: trafficData.colors,
      borderWidth: 0,
      hoverOffset: 4,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    cutout: '68%',
  },
});

/* ── Bar chart ── */
new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: categoryData.labels,
    datasets: [{
      data: categoryData.values,
      backgroundColor: '#B5D4F4',
      borderRadius: 4,
      borderSkipped: false,
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: tickStyle },
      y: { grid: gridStyle, ticks: tickStyle },
    },
  },
});

/* ── Transactions table ── */
const tbody = document.querySelector('#txTable tbody');

transactions.forEach(tx => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${tx.customer}</td>
    <td>${tx.amount}</td>
    <td><span class="status ${tx.status}">${tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}</span></td>
  `;
  tbody.appendChild(row);
});

/* ── Nav active state ── */
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});
import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import useFinanceStore from '../store/useFinanceStore';
import KPICard from './KPICard';
import LoadingSkeleton from './LoadingSkeleton';
import { formatCurrency, formatDate } from '../utils/financeCalculations';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
);

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const { getSummary, getCategorySpending, getMonthlyData, transactions } = useFinanceStore();
  
  const summary = getSummary();
  const categorySpending = getCategorySpending();
  const monthlyData = getMonthlyData();

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const kpiItems = [
    { label: "Total Balance", value: formatCurrency(summary.balance), color: "primary", formula: true },
    { label: "Total Income", value: formatCurrency(summary.totalIncome), color: "positive", formula: true },
    { label: "Total Expenses", value: formatCurrency(summary.totalExpenses), color: "negative", formula: true },
    { label: "Savings Rate", value: `${summary.savingsRate.toFixed(1)}%`, color: "warning", formula: true }
  ];

  const lineChartData = {
    labels: monthlyData.map(d => d.month),
    datasets: [
      {
        label: 'Income',
        data: monthlyData.map(d => d.income),
        borderColor: '#3B6D11',
        backgroundColor: 'rgba(59, 109, 17, 0.1)',
        fill: true,
        tension: 0.3,
        pointRadius: 3,
        pointHoverRadius: 5
      },
      {
        label: 'Expenses',
        data: monthlyData.map(d => d.expense),
        borderColor: '#A32D2D',
        backgroundColor: 'rgba(163, 45, 45, 0.1)',
        fill: true,
        tension: 0.3,
        pointRadius: 3,
        pointHoverRadius: 5
      }
    ]
  };

  const donutData = {
    labels: categorySpending.map(c => c.name),
    datasets: [{
      data: categorySpending.map(c => c.value),
      backgroundColor: ['#185FA5', '#3B6D11', '#BA7517', '#888780', '#A32D2D', '#1D9E75', '#534AB7'],
      borderWidth: 0,
      cutout: '60%'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${formatCurrency(ctx.raw)}` } }
    }
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.raw)}` } }
    }
  };

  if (loading) return <LoadingSkeleton type="dashboard" />;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid-4">
        {kpiItems.map((kpi, idx) => (
          <div
            key={idx}
            className="stagger-item"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <KPICard {...kpi} />
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid-2">
        {/* Time-based Chart */}
        <div className="card">
          <h3 className="font-semibold mb-4">Income vs Expenses Over Time</h3>
          <div className="h-75">
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        {/* Categorical Chart */}
        <div className="card">
          <h3 className="font-semibold mb-4">Spending by Category</h3>
          <div className="h-75 flex items-center justify-center">
            {categorySpending.length > 0 ? (
              <Doughnut data={donutData} options={donutOptions} />
            ) : (
              <div className="empty-state">No expense data available</div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions Preview */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Recent Transactions</h3>
          <button
            onClick={() => document.querySelector('[data-section="transactions"]')?.click()}
            className="text-primary text-sm hover:underline"
          >
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-tertiary">
                <th className="text-left py-2 text-xs text-text-muted">Date</th>
                <th className="text-left py-2 text-xs text-text-muted">Description</th>
                <th className="text-left py-2 text-xs text-text-muted">Category</th>
                <th className="text-right py-2 text-xs text-text-muted">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((t, idx) => (
                <tr key={t.id} className="border-b border-border-tertiary/50">
                  <td className="py-2 text-sm">{formatDate(t.date)}</td>
                  <td className="py-2 text-sm">{t.description}</td>
                  <td className="py-2 text-sm">{t.category}</td>
                  <td className={`py-2 text-sm text-right ${t.type === 'income' ? 'text-positive' : 'text-negative'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
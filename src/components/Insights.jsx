import React, { useState, useEffect } from 'react';
import useFinanceStore from '../store/useFinanceStore';
import LoadingSkeleton from './LoadingSkeleton';
import EmptyState from './EmptyState';
import {
  formatCurrency,
  getTopSpendingCategory,
  getMonthlyComparison,
  getLargestExpense,
  getExpenseToIncomeRatio
} from '../utils/financeCalculations';

const Insights = () => {
  const [loading, setLoading] = useState(true);
  const { transactions, getSummary } = useFinanceStore();
  const summary = getSummary();
  
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);
  
  const topCategory = getTopSpendingCategory(transactions);
  const monthlyComp = getMonthlyComparison(transactions);
  const largestExpense = getLargestExpense(transactions);
  const expenseRatio = getExpenseToIncomeRatio(transactions);
  const currentMonthSavings = monthlyComp.current.savings;
  const savingsTrend = currentMonthSavings - monthlyComp.previous.savings;
  
  const insights = [
    {
      id: 'top_category',
      title: 'Highest Spending Category',
      value: topCategory.category || 'N/A',
      subtitle: formatCurrency(topCategory.amount),
      icon: '📊',
      color: 'warning'
    },
    {
      id: 'monthly_comparison',
      title: 'Monthly Comparison',
      value: `${formatCurrency(monthlyComp.current.income - monthlyComp.current.expense)} saved`,
      subtitle: `${monthlyComp.currentMonth} vs ${monthlyComp.prevMonth}`,
      delta: savingsTrend,
      icon: '📅',
      color: savingsTrend >= 0 ? 'positive' : 'negative'
    },
    {
      id: 'savings_trend',
      title: 'Savings This Month',
      value: formatCurrency(currentMonthSavings),
      subtitle: `${savingsTrend >= 0 ? '+' : ''}${formatCurrency(Math.abs(savingsTrend))} vs last month`,
      icon: '💰',
      color: currentMonthSavings >= 0 ? 'positive' : 'negative'
    },
    {
      id: 'largest_expense',
      title: 'Largest Single Expense',
      value: largestExpense ? largestExpense.description : 'N/A',
      subtitle: largestExpense ? `${formatCurrency(largestExpense.amount)} - ${largestExpense.category}` : 'No expenses',
      icon: '💸',
      color: 'negative'
    }
  ];
  
  if (loading) return <LoadingSkeleton type="insights" />;
  
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No data available"
        message="Add some transactions to see insights about your financial behavior."
        icon="💡"
      />
    );
  }
  
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-semibold">Financial Insights</h2>
      
      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, idx) => (
          <div
            key={insight.id}
            className="card stagger-item"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-2xl mb-2">{insight.icon}</div>
                <h3 className="text-text-muted text-sm">{insight.title}</h3>
                <p className="text-xl font-semibold mt-1">{insight.value}</p>
                <p className="text-xs text-text-muted mt-1">{insight.subtitle}</p>
                {insight.delta !== undefined && (
                  <p className={`text-xs mt-1 ${insight.delta >= 0 ? 'text-positive' : 'text-negative'}`}>
                    {insight.delta >= 0 ? '↑' : '↓'} {formatCurrency(Math.abs(insight.delta))}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Expense-to-Income Ratio Progress Bar */}
      <div className="card">
        <h3 className="font-semibold mb-2">Expense-to-Income Ratio</h3>
        <p className="text-sm text-text-muted mb-3">
          You're spending {expenseRatio.toFixed(1)}% of your income
        </p>
        <div className="progress-bar-bg">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(expenseRatio, 100)}%`,
              backgroundColor: expenseRatio > 70 ? 'var(--color-negative)' : expenseRatio > 40 ? 'var(--color-warning)' : 'var(--color-positive)'
            }}
          />
        </div>
        <p className="text-xs text-text-muted mt-2">
          {expenseRatio > 70
            ? '⚠️ High spending rate. Consider reducing expenses or increasing income.'
            : expenseRatio > 40
            ? '📊 Moderate spending. You\'re on a balanced track.'
            : '✅ Excellent! You\'re saving a healthy portion of your income.'}
        </p>
      </div>
      
      {/* Monthly Breakdown */}
      <div className="card">
        <h3 className="font-semibold mb-4">Monthly Breakdown</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-bg-secondary rounded-md">
            <p className="text-text-muted text-sm">Current Month</p>
            <p className="text-positive font-semibold">Income: {formatCurrency(monthlyComp.current.income)}</p>
            <p className="text-negative font-semibold">Expenses: {formatCurrency(monthlyComp.current.expense)}</p>
            <p className={`font-semibold mt-1 ${monthlyComp.current.savings >= 0 ? 'text-positive' : 'text-negative'}`}>
              Savings: {formatCurrency(monthlyComp.current.savings)}
            </p>
          </div>
          <div className="text-center p-3 bg-bg-secondary rounded-md">
            <p className="text-text-muted text-sm">Previous Month</p>
            <p className="text-positive font-semibold">Income: {formatCurrency(monthlyComp.previous.income)}</p>
            <p className="text-negative font-semibold">Expenses: {formatCurrency(monthlyComp.previous.expense)}</p>
            <p className={`font-semibold mt-1 ${monthlyComp.previous.savings >= 0 ? 'text-positive' : 'text-negative'}`}>
              Savings: {formatCurrency(monthlyComp.previous.savings)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
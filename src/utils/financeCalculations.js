// Get current month in YYYY-MM format
export const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Get top spending category
export const getTopSpendingCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryTotal = {};
  expenses.forEach(exp => {
    categoryTotal[exp.category] = (categoryTotal[exp.category] || 0) + exp.amount;
  });
  let topCategory = null;
  let maxAmount = 0;
  for (const [category, amount] of Object.entries(categoryTotal)) {
    if (amount > maxAmount) {
      maxAmount = amount;
      topCategory = category;
    }
  }
  return { category: topCategory, amount: maxAmount };
};

// Get monthly comparison
export const getMonthlyComparison = (transactions) => {
  const currentMonth = getCurrentMonth();
  const prevMonth = new Date();
  prevMonth.setMonth(prevMonth.getMonth() - 1);
  const prevMonthStr = `${prevMonth.getFullYear()}-${String(prevMonth.getMonth() + 1).padStart(2, '0')}`;

  const getMonthTotals = (month) => {
    const monthTrans = transactions.filter(t => t.date.startsWith(month));
    const income = monthTrans.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = monthTrans.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, savings: income - expense };
  };

  return {
    current: getMonthTotals(currentMonth),
    previous: getMonthTotals(prevMonthStr),
    currentMonth,
    prevMonth: prevMonthStr
  };
};

// Get largest single expense
export const getLargestExpense = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  if (expenses.length === 0) return null;
  return expenses.reduce((max, curr) => curr.amount > max.amount ? curr : max, expenses[0]);
};

// Get expense-to-income ratio
export const getExpenseToIncomeRatio = (transactions) => {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  if (totalIncome === 0) return 0;
  return (totalExpense / totalIncome) * 100;
};
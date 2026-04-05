import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const sampleTransactions = [
  { id: 1, date: "2024-05-01", amount: 3200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: 2, date: "2024-05-03", amount: 120, category: "Food", type: "expense", description: "Grocery shopping" },
  { id: 3, date: "2024-05-05", amount: 800, category: "Rent", type: "expense", description: "Monthly rent" },
  { id: 4, date: "2024-05-08", amount: 60, category: "Transport", type: "expense", description: "Fuel refill" },
  { id: 5, date: "2024-05-10", amount: 500, category: "Freelance", type: "income", description: "Design project" },
  { id: 6, date: "2024-05-12", amount: 200, category: "Entertainment", type: "expense", description: "Streaming + dining" },
  { id: 7, date: "2024-05-15", amount: 90, category: "Health", type: "expense", description: "Pharmacy" },
  { id: 8, date: "2024-05-18", amount: 150, category: "Utilities", type: "expense", description: "Electricity + water" },
  { id: 9, date: "2024-05-22", amount: 300, category: "Shopping", type: "expense", description: "Clothing" },
  { id: 10, date: "2024-05-28", amount: 1000, category: "Bonus", type: "income", description: "Performance bonus" },
  { id: 11, date: "2024-04-01", amount: 3200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: 12, date: "2024-04-04", amount: 95, category: "Food", type: "expense", description: "Supermarket" },
  { id: 13, date: "2024-04-10", amount: 800, category: "Rent", type: "expense", description: "Monthly rent" },
  { id: 14, date: "2024-04-14", amount: 45, category: "Transport", type: "expense", description: "Bus pass" },
  { id: 15, date: "2024-04-20", amount: 180, category: "Entertainment", type: "expense", description: "Cinema + dinner" }
];

const initialState = {
  transactions: sampleTransactions,
  filters: {
    type: 'all',
    category: null,
    search: '',
    dateRange: { start: null, end: null },
    sortBy: 'date',
    sortDir: 'desc'
  },
  role: 'viewer',
  theme: 'light'
};

const useFinanceStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // Transaction Actions
      addTransaction: (transaction) => {
        const newId = Math.max(...get().transactions.map(t => t.id), 0) + 1;
        set((state) => ({
          transactions: [{ ...transaction, id: newId }, ...state.transactions]
        }));
      },

      editTransaction: (id, updatedTransaction) => {
        set((state) => ({
          transactions: state.transactions.map(t =>
            t.id === id ? { ...t, ...updatedTransaction } : t
          )
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter(t => t.id !== id)
        }));
      },

      // Filter Actions
      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value }
        }));
      },

      resetFilters: () => {
        set({ filters: initialState.filters });
      },

      // Role & Theme Actions
      setRole: (role) => {
        set({ role });
      },

      toggleTheme: () => {
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
      },

      // Computed selectors (derived data)
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        // Type filter
        if (filters.type !== 'all') {
          filtered = filtered.filter(t => t.type === filters.type);
        }

        // Category filter
        if (filters.category) {
          filtered = filtered.filter(t => t.category === filters.category);
        }

        // Search filter
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(t =>
            t.description.toLowerCase().includes(searchLower) ||
            t.category.toLowerCase().includes(searchLower)
          );
        }

        // Date range filter
        if (filters.dateRange.start) {
          filtered = filtered.filter(t => t.date >= filters.dateRange.start);
        }
        if (filters.dateRange.end) {
          filtered = filtered.filter(t => t.date <= filters.dateRange.end);
        }

        // Sorting
        filtered.sort((a, b) => {
          let aVal = a[filters.sortBy];
          let bVal = b[filters.sortBy];
          if (filters.sortBy === 'amount') {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
          }
          if (filters.sortDir === 'asc') {
            return aVal > bVal ? 1 : -1;
          } else {
            return aVal < bVal ? 1 : -1;
          }
        });

        return filtered;
      },

      getSummary: () => {
        const transactions = get().transactions;
        const totalIncome = transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        const balance = totalIncome - totalExpenses;
        const savingsRate = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;

        return { totalIncome, totalExpenses, balance, savingsRate };
      },

      getCategorySpending: () => {
        const expenses = get().transactions.filter(t => t.type === 'expense');
        const categoryMap = {};
        expenses.forEach(exp => {
          categoryMap[exp.category] = (categoryMap[exp.category] || 0) + exp.amount;
        });
        return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
      },

      getMonthlyData: () => {
        const transactions = get().transactions;
        const monthlyMap = {};
        transactions.forEach(t => {
          const month = t.date.substring(0, 7);
          if (!monthlyMap[month]) {
            monthlyMap[month] = { income: 0, expense: 0, balance: 0 };
          }
          if (t.type === 'income') {
            monthlyMap[month].income += t.amount;
          } else {
            monthlyMap[month].expense += t.amount;
          }
          monthlyMap[month].balance = monthlyMap[month].income - monthlyMap[month].expense;
        });
        return Object.entries(monthlyMap).map(([month, data]) => ({ month, ...data }));
      }
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme
      })
    }
  )
);

export default useFinanceStore;
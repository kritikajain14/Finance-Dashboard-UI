import React, { useState, useEffect } from 'react';
import useFinanceStore from '../store/useFinanceStore';
import TransactionRow from './TransactionRow';
import TransactionForm from './TransactionForm';
import EmptyState from './EmptyState';
import LoadingSkeleton from './LoadingSkeleton';
import { exportToCSV, exportToJSON } from '../utils/exportData';
import { formatDate } from '../utils/financeCalculations';

const Transactions = () => {
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  const {
    role,
    filters,
    setFilter,
    resetFilters,
    getFilteredTransactions,
    transactions
  } = useFinanceStore();

  const filteredTransactions = getFilteredTransactions();
  const allCategories = [...new Set(transactions.map(t => t.category))];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleExport = (format) => {
    if (format === 'csv') {
      exportToCSV(filteredTransactions);
    } else {
      exportToJSON(filteredTransactions);
    }
  };

  if (loading) return <LoadingSkeleton type="transactions" />;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header with Add Button (Admin only) */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h2 className="text-xl font-semibold">Transactions</h2>
        <div className="flex gap-2">
          {role === 'admin' && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
            >
              + Add Transaction
            </button>
          )}
          {role === 'admin' && filteredTransactions.length > 0 && (
            <select
              onChange={(e) => handleExport(e.target.value)}
              className="text-sm"
              defaultValue=""
            >
              <option value="" disabled>Export</option>
              <option value="csv">Export CSV</option>
              <option value="json">Export JSON</option>
            </select>
          )}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="card">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-30">
            <label className="text-xs text-text-muted block mb-1">Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilter('type', e.target.value)}
              className="w-full text-sm"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          
          <div className="flex-1 min-w-35">
            <label className="text-xs text-text-muted block mb-1">Category</label>
            <select
              value={filters.category || ''}
              onChange={(e) => setFilter('category', e.target.value || null)}
              className="w-full text-sm"
            >
              <option value="">All Categories</option>
              {allCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 min-w-37.5">
            <label className="text-xs text-text-muted block mb-1">Search</label>
            <input
              type="text"
              placeholder="Description or category..."
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
              className="w-full text-sm"
            />
          </div>
          
          <div className="flex-1 min-w-30">
            <label className="text-xs text-text-muted block mb-1">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilter('sortBy', e.target.value)}
              className="w-full text-sm"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
            </select>
          </div>
          
          <div className="flex-1 min-w-25">
            <label className="text-xs text-text-muted block mb-1">Order</label>
            <select
              value={filters.sortDir}
              onChange={(e) => setFilter('sortDir', e.target.value)}
              className="w-full text-sm"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
          
          <button
            onClick={resetFilters}
            className="px-3 py-2 text-sm border border-border-tertiary rounded-md hover:bg-bg-secondary transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card overflow-x-auto">
        {filteredTransactions.length === 0 ? (
          <EmptyState
            title="No transactions found"
            message="Try adjusting your filters or add a new transaction."
            icon="📭"
          />
        ) : (
          <table className="transactions-table w-full">
            <thead>
              <tr>
                <th onClick={() => setFilter('sortBy', 'date')}>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => setFilter('sortBy', 'amount')}>Amount</th>
                {role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction, idx) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  onEdit={() => setEditingTransaction(transaction)}
                  isAdmin={role === 'admin'}
                  style={{ animationDelay: `${idx * 0.02}s` }}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingTransaction) && (
        <div className="modal-overlay" onClick={() => {
          setShowAddModal(false);
          setEditingTransaction(null);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <TransactionForm
              transaction={editingTransaction}
              onClose={() => {
                setShowAddModal(false);
                setEditingTransaction(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
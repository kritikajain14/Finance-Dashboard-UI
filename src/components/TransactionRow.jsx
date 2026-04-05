import React from 'react';
import useFinanceStore from '../store/useFinanceStore';
import { formatCurrency, formatDate } from '../utils/financeCalculations';

const TransactionRow = ({ transaction, onEdit, isAdmin, style }) => {
  const { deleteTransaction } = useFinanceStore();
  
  const handleDelete = () => {
    if (window.confirm(`Delete transaction "${transaction.description}"?`)) {
      deleteTransaction(transaction.id);
    }
  };
  
  return (
    <tr className="hover:bg-bg-secondary/50 transition-colors" style={style}>
      <td className="py-2">{formatDate(transaction.date)}</td>
      <td className="py-2 font-medium">{transaction.description}</td>
      <td className="py-2">{transaction.category}</td>
      <td className="py-2">
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          transaction.type === 'income' ? 'bg-positive/10 text-positive' : 'bg-negative/10 text-negative'
        }`}>
          {transaction.type}
        </span>
      </td>
      <td className={`py-2 text-right font-medium ${transaction.type === 'income' ? 'text-positive' : 'text-negative'}`}>
        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
      </td>
      {isAdmin && (
        <td className="py-2">
          <div className="flex gap-2">
            <button
              onClick={onEdit}
              className="text-text-muted hover:text-primary transition-colors"
              aria-label="Edit transaction"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="text-text-muted hover:text-negative transition-colors"
              aria-label="Delete transaction"
            >
              🗑️
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};

export default TransactionRow;
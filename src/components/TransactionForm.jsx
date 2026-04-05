import React, { useState } from 'react';
import useFinanceStore from '../store/useFinanceStore';

const TransactionForm = ({ transaction, onClose }) => {
  const [formData, setFormData] = useState({
    date: transaction?.date || new Date().toISOString().split('T')[0],
    amount: transaction?.amount || '',
    category: transaction?.category || 'Salary',
    type: transaction?.type || 'income',
    description: transaction?.description || ''
  });
  
  const [errors, setErrors] = useState({});
  const { addTransaction, editTransaction } = useFinanceStore();
  
  const categories = {
    income: ['Salary', 'Freelance', 'Bonus', 'Investment', 'Other Income'],
    expense: ['Food', 'Rent', 'Transport', 'Entertainment', 'Health', 'Utilities', 'Shopping', 'Other Expense']
  };
  
  const validate = () => {
    const newErrors = {};
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Amount must be positive';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    const transactionData = {
      ...formData,
      amount: parseFloat(formData.amount)
    };
    
    if (transaction) {
      editTransaction(transaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }
    onClose();
  };
  
  return (
    <div>
      <h3 className="font-semibold mb-4">{transaction ? 'Edit' : 'Add'} Transaction</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full"
          />
          {errors.date && <p className="text-negative text-xs mt-1">{errors.date}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value, category: '' })}
            className="w-full"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full"
          >
            <option value="">Select category</option>
            {categories[formData.type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <p className="text-negative text-xs mt-1">{errors.category}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Amount ($)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full"
            placeholder="0.00"
          />
          {errors.amount && <p className="text-negative text-xs mt-1">{errors.amount}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full"
            placeholder="Transaction description"
          />
          {errors.description && <p className="text-negative text-xs mt-1">{errors.description}</p>}
        </div>
        
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-md hover:bg-primary/90">
            {transaction ? 'Update' : 'Add'} Transaction
          </button>
          <button type="button" onClick={onClose} className="flex-1 border border-border-tertiary py-2 rounded-md hover:bg-bg-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
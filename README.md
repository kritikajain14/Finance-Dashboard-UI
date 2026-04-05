# Finance Dashboard — Frontend Assignment

## Project Overview

A comprehensive finance dashboard application built with React, Zustand, Chart.js, and Tailwind CSS v4. Features include transaction management, financial visualizations, role-based UI (Viewer/Admin), dark mode, and localStorage persistence.

## Tech Stack

- **React 18** - UI framework
- **Zustand** - State management with persistence
- **Chart.js 4.4.1** - Data visualizations
- **Tailwind CSS v4** - Styling (CSS-only, no JS config)
- **date-fns** - Date formatting utilities
- **Vite** - Build tool

## Setup & Run Instructions

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build


# Feature Walkthrough
1. Dashboard
-- 4 KPI cards (Total Balance, Income, Expenses, Savings Rate)
-- Line chart showing income vs expenses over time
-- Donut chart showing spending by category
-- Preview of recent transactions

2. Transactions
-- Full CRUD operations (Admin only for add/edit/delete)
-- Filtering by type, category, search text
-- Sorting by date and amount
-- Export to CSV/JSON (Admin only)
-- Responsive table with color-coded amounts

3. Insights
-- Top spending category
-- Month-over-month comparison
-- Savings trend indicator
-- Largest single expense
-- Expense-to-income ratio with progress bar
-- Monthly breakdown view

4. Role-Based UI
-- Viewer: Read-only access, no edit/delete buttons
-- Admin: Full CRUD, export, add transaction button
-- Role switcher in header persists via localStorage

5. Theme Support
-- Light/Dark mode toggle
-- CSS custom properties + class-based dark mode
-- Persists user preference

# State Management Approach
-- Using Zustand with persistence middleware:
-- Centralized store for transactions, filters, role, theme
-- Derived selectors for filtered transactions and summaries
-- localStorage sync for transactions, role, and theme
-- Actions: ADD, EDIT, DELETE, SET_FILTER, RESET_FILTERS, SET_ROLE, TOGGLE_THEME

# Role Switching Instructions
-- Click the dropdown in the top-right header
-- Select "Admin Mode" to enable full CRUD capabilities
-- Select "Viewer Mode" to enter read-only mode
-- Selection persists across page refreshes

# Assumptions Made
-- Sample data provided matches the specification
-- Month boundaries use ISO date strings (YYYY-MM-DD)
-- Currency is USD with 2 decimal places
-- Empty states show helpful messages with icons
-- Mobile sidebar is collapsible with overlay

# Known Limitations
-- No actual API integration (simulated with setTimeout loading)
-- Date range picker simplified to month-based filtering
-- Multi-category filter not implemented (single select)
-- No pagination for transaction list

# Future Improvements
-- Add real API integration (Alpha Vantage, Plaid)
-- Implement date range picker with calendar
-- Add multi-category filtering
-- Add pagination for large transaction lists
-- Implement drag-and-drop for transaction categorization
-- Add budget setting and tracking features
-- Implement PWA support for offline access

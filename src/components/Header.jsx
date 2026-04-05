import React from 'react';
import useFinanceStore from '../store/useFinanceStore';

const Header = () => {
  const { role, setRole, theme, toggleTheme } = useFinanceStore();

  return (
    <header className=" z-30 bg-bg-primary border-b border-border-tertiary px-4 md:px-6 py-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-primary">FinanceFlow</h1>
        
        <div className="flex items-center gap-3">
          {/* Role Badge */}
          <div className={`role-badge ${role}`}>
            {role === 'admin' ? '👑 Admin' : '👁️ Viewer'}
          </div>
          
          {/* Role Switcher */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="text-sm py-1.5 px-2"
            aria-label="Switch role"
          >
            <option value="viewer">Viewer Mode</option>
            <option value="admin">Admin Mode</option>
          </select>
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-bg-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
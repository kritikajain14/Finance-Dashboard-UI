import React, { useState } from 'react';

const Sidebar = ({ currentSection, setCurrentSection }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'transactions', label: 'Transactions', icon: '📝' },
    { id: 'insights', label: 'Insights', icon: '💡' }
  ];

  const SidebarContent = () => (
    <nav className="flex-1 py-6">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            setCurrentSection(item.id);
            setIsMobileOpen(false);
          }}
          className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
            currentSection === item.id
              ? 'bg-primary/10 text-primary border-r-2 border-primary'
              : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="md:hidden fixed bottom-4 left-4 z-50 bg-primary text-white p-3 rounded-full shadow-lg"
        aria-label="Open menu"
      >
        ☰
      </button>
      
      {/* Mobile sidebar overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
     <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
      <div className="flex items-center justify-between p-4 border-b border-border-tertiary md:hidden">
        <span className="font-bold text-primary">Menu</span>
        <button onClick={() => setIsMobileOpen(false)} className="text-xl">✕</button>
      </div>
      <SidebarContent />
    </aside>
    
    </>
  );
};

export default Sidebar;
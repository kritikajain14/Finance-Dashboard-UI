import React, { useEffect } from 'react';
import { useState } from 'react';
import useFinanceStore from './store/useFinanceStore';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';

function App() {
  const [currentSection, setCurrentSection] = useState('dashboard');
  const { theme } = useFinanceStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentSection={currentSection} setCurrentSection={setCurrentSection}>
      {renderSection()}
    </Layout>
  );
}

export default App;
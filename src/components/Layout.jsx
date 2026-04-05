import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children, currentSection, setCurrentSection }) => {
  return (
    <div className="flex min-h-screen">
  <Sidebar className="w-65 min-w-65" />

  <div className="flex-1 min-w-0">
    <Header />
    <main className="p-4 md:p-6">
      {children}
    </main>
  </div>
</div>
  );
};

export default Layout;
import React from 'react';

const AuthTabs = ({ activeTab, onTabChange, isLoading }) => {
  const tabs = [
    { id: 'login', label: 'Iniciar Sesión' },
    { id: 'register', label: 'Crear Cuenta' }
  ];

  const handleTabClick = (tabId) => {
    if (!isLoading && onTabChange) {
      onTabChange(tabId);
    }
  };

  const handleKeyDown = (e, tabId) => {
    if ((e.key === 'Enter' || e.key === ' ') && !isLoading) {
      e.preventDefault();
      onTabChange(tabId);
    }
  };

  return (
    <div className="flex bg-muted p-1 rounded-lg mb-8" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`${tab.id}-panel`}
          tabIndex={activeTab === tab.id ? 0 : -1}
          onClick={() => handleTabClick(tab.id)}
          onKeyDown={(e) => handleKeyDown(e, tab.id)}
          disabled={isLoading}
          className={`
            flex-1 px-4 py-3 text-sm font-medium rounded-md transition-all duration-200
            focus-visible-ring min-h-[44px]
            ${activeTab === tab.id
              ? 'bg-surface text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
            }
            ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default AuthTabs;
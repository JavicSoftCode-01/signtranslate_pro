import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      id: 'translate',
      label: 'Traducir',
      icon: 'Video',
      route: '/real-time-translation-interface',
      ariaLabel: 'Interfaz de traducción en tiempo real'
    },
    {
      id: 'history',
      label: 'Historial',
      icon: 'History',
      route: '/translation-history-conversations',
      ariaLabel: 'Historial de traducciones y conversaciones'
    },
    {
      id: 'analytics',
      label: 'Análisis',
      icon: 'BarChart3',
      route: '/performance-analytics-dashboard',
      ariaLabel: 'Panel de análisis de rendimiento'
    },
    {
      id: 'settings',
      label: 'Ajustes',
      icon: 'Settings',
      route: '/settings-personalization',
      ariaLabel: 'Configuración y personalización'
    }
  ];

  const handleTabClick = (route) => {
    navigate(route);
  };

  const handleKeyDown = (event, route) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigate(route);
    }
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav 
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-100"
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="flex items-center justify-around px-4 py-2 safe-area-pb">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.route;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.route)}
                onKeyDown={(e) => handleKeyDown(e, tab.route)}
                className={`
                  flex flex-col items-center justify-center min-h-[44px] px-2 py-1 rounded-lg
                  transition-all duration-200 ease-out focus-visible-ring
                  ${isActive 
                    ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
                aria-label={tab.ariaLabel}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon 
                  name={tab.icon} 
                  size={24} 
                  className={`mb-1 ${isActive ? 'text-primary' : 'text-current'}`}
                />
                <span className="text-xs font-medium leading-none">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Sidebar Navigation */}
      <aside 
        className="hidden lg:flex lg:fixed lg:left-0 lg:top-0 lg:bottom-0 lg:w-60 lg:flex-col lg:bg-surface lg:border-r lg:border-border lg:z-60"
        role="navigation"
        aria-label="Navegación principal"
      >
        {/* Logo Section */}
        <div className="flex items-center px-6 py-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Languages" size={20} color="white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">SignTranslate</h1>
              <p className="text-xs text-muted-foreground">Pro</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {tabs.map((tab) => {
              const isActive = location.pathname === tab.route;
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => handleTabClick(tab.route)}
                    onKeyDown={(e) => handleKeyDown(e, tab.route)}
                    className={`
                      w-full flex items-center px-3 py-3 rounded-lg text-left
                      transition-all duration-200 ease-out focus-visible-ring
                      ${isActive 
                        ? 'bg-primary text-primary-foreground shadow-soft' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                    aria-label={tab.ariaLabel}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon 
                      name={tab.icon} 
                      size={20} 
                      className={`mr-3 ${isActive ? 'text-primary-foreground' : 'text-current'}`}
                    />
                    <span className="font-medium">
                      {tab.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Section */}
        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center px-3 py-2">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <Icon name="User" size={16} className="text-muted-foreground" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-foreground">Usuario</p>
              <p className="text-xs text-muted-foreground">Conectado</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default BottomTabNavigation;
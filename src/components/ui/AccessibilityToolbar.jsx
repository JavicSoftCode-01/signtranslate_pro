import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AccessibilityToolbar = ({ isVisible = false, onToggle, className = '' }) => {
  const [preferences, setPreferences] = useState({
    highContrast: false,
    fontSize: 'medium',
    reducedMotion: false,
    screenReaderMode: false,
    theme: 'light'
  });

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedPreferences = localStorage.getItem('accessibilityPreferences');
    if (savedPreferences) {
      const parsed = JSON.parse(savedPreferences);
      setPreferences(parsed);
      applyPreferences(parsed);
    }

    // Check for system preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
    
    if (prefersReducedMotion || prefersHighContrast) {
      const systemPreferences = {
        ...preferences,
        reducedMotion: prefersReducedMotion,
        highContrast: prefersHighContrast
      };
      setPreferences(systemPreferences);
      applyPreferences(systemPreferences);
    }
  }, []);

  const applyPreferences = (prefs) => {
    const root = document.documentElement;
    
    // High contrast mode
    if (prefs.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Font size
    root.classList.remove('text-small', 'text-medium', 'text-large', 'text-extra-large');
    root.classList.add(`text-${prefs.fontSize}`);

    // Reduced motion
    if (prefs.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    // Theme
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Screen reader mode
    if (prefs.screenReaderMode) {
      root.classList.add('screen-reader-mode');
    } else {
      root.classList.remove('screen-reader-mode');
    }
  };

  const updatePreference = (key, value) => {
    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);
    applyPreferences(newPreferences);
    localStorage.setItem('accessibilityPreferences', JSON.stringify(newPreferences));
  };

  const resetPreferences = () => {
    const defaultPreferences = {
      highContrast: false,
      fontSize: 'medium',
      reducedMotion: false,
      screenReaderMode: false,
      theme: 'light'
    };
    setPreferences(defaultPreferences);
    applyPreferences(defaultPreferences);
    localStorage.setItem('accessibilityPreferences', JSON.stringify(defaultPreferences));
  };

  const fontSizeOptions = [
    { value: 'small', label: 'Pequeño', size: '14px' },
    { value: 'medium', label: 'Mediano', size: '16px' },
    { value: 'large', label: 'Grande', size: '18px' },
    { value: 'extra-large', label: 'Extra Grande', size: '20px' }
  ];

  const themeOptions = [
    { value: 'light', label: 'Claro', icon: 'Sun' },
    { value: 'dark', label: 'Oscuro', icon: 'Moon' }
  ];

  if (!isVisible) {
    return (
      <Button
        variant="outline"
        size="icon"
        onClick={onToggle}
        className={`fixed bottom-20 lg:bottom-4 right-4 z-90 shadow-soft-lg ${className}`}
        aria-label="Abrir herramientas de accesibilidad"
      >
        <Icon name="Settings" size={20} />
      </Button>
    );
  }

  return (
    <div 
      className={`
        fixed bottom-20 lg:bottom-4 right-4 z-90 bg-surface border border-border rounded-2xl shadow-soft-xl
        w-80 max-w-[calc(100vw-2rem)] transition-all duration-200 ${className}
      `}
      role="dialog"
      aria-labelledby="accessibility-title"
      aria-expanded={isExpanded}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Accessibility" size={20} className="text-primary" />
          <h3 id="accessibility-title" className="font-semibold text-foreground">
            Accesibilidad
          </h3>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? "Contraer opciones" : "Expandir opciones"}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Cerrar herramientas de accesibilidad"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <Icon name="Eye" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium">Alto contraste</span>
          </label>
          <button
            onClick={() => updatePreference('highContrast', !preferences.highContrast)}
            className={`
              relative w-11 h-6 rounded-full transition-colors duration-200 focus-visible-ring
              ${preferences.highContrast ? 'bg-primary' : 'bg-muted'}
            `}
            role="switch"
            aria-checked={preferences.highContrast}
            aria-label="Alternar alto contraste"
          >
            <div className={`
              absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
              ${preferences.highContrast ? 'translate-x-5' : 'translate-x-0.5'}
            `} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <Icon name="Zap" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium">Reducir movimiento</span>
          </label>
          <button
            onClick={() => updatePreference('reducedMotion', !preferences.reducedMotion)}
            className={`
              relative w-11 h-6 rounded-full transition-colors duration-200 focus-visible-ring
              ${preferences.reducedMotion ? 'bg-primary' : 'bg-muted'}
            `}
            role="switch"
            aria-checked={preferences.reducedMotion}
            aria-label="Alternar reducción de movimiento"
          >
            <div className={`
              absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
              ${preferences.reducedMotion ? 'translate-x-5' : 'translate-x-0.5'}
            `} />
          </button>
        </div>
      </div>

      {/* Expanded Options */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-border pt-4">
          {/* Font Size */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Tamaño de texto
            </label>
            <div className="grid grid-cols-2 gap-2">
              {fontSizeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updatePreference('fontSize', option.value)}
                  className={`
                    px-3 py-2 text-sm rounded-lg border transition-colors duration-200 focus-visible-ring
                    ${preferences.fontSize === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-foreground border-border hover:bg-muted'
                    }
                  `}
                  aria-pressed={preferences.fontSize === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Tema
            </label>
            <div className="grid grid-cols-2 gap-2">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updatePreference('theme', option.value)}
                  className={`
                    flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors duration-200 focus-visible-ring
                    ${preferences.theme === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-foreground border-border hover:bg-muted'
                    }
                  `}
                  aria-pressed={preferences.theme === option.value}
                >
                  <Icon name={option.icon} size={16} className="mr-2" />
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Screen Reader Mode */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 cursor-pointer">
              <Icon name="Volume2" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium">Modo lector de pantalla</span>
            </label>
            <button
              onClick={() => updatePreference('screenReaderMode', !preferences.screenReaderMode)}
              className={`
                relative w-11 h-6 rounded-full transition-colors duration-200 focus-visible-ring
                ${preferences.screenReaderMode ? 'bg-primary' : 'bg-muted'}
              `}
              role="switch"
              aria-checked={preferences.screenReaderMode}
              aria-label="Alternar modo lector de pantalla"
            >
              <div className={`
                absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                ${preferences.screenReaderMode ? 'translate-x-5' : 'translate-x-0.5'}
              `} />
            </button>
          </div>

          {/* Reset Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={resetPreferences}
            className="w-full"
          >
            <Icon name="RotateCcw" size={16} className="mr-2" />
            Restablecer configuración
          </Button>
        </div>
      )}
    </div>
  );
};

export default AccessibilityToolbar;
import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

import { Checkbox } from '../../../components/ui/Checkbox';

const VisualSettingsCard = ({ isExpanded, onToggle, settings, onSettingsChange }) => {
  const [previewText, setPreviewText] = useState("Texto de ejemplo para vista previa");

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleToggleChange = (key, checked) => {
    onSettingsChange({
      ...settings,
      [key]: checked
    });
  };

  const handleThemeChange = (theme) => {
    onSettingsChange({
      ...settings,
      theme: theme
    });
    
    // Apply theme immediately
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const fontSizeOptions = [
    { value: 'small', label: 'Pequeño', size: '14px' },
    { value: 'medium', label: 'Mediano', size: '16px' },
    { value: 'large', label: 'Grande', size: '18px' },
    { value: 'extra-large', label: 'Extra Grande', size: '20px' }
  ];

  const landmarkStyles = [
    { value: 'dots', label: 'Puntos', icon: 'Circle' },
    { value: 'lines', label: 'Líneas', icon: 'Minus' },
    { value: 'skeleton', label: 'Esqueleto', icon: 'Zap' },
    { value: 'none', label: 'Ninguno', icon: 'EyeOff' }
  ];

  useEffect(() => {
    // Apply current theme on component mount
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const getPreviewStyle = () => {
    const baseSize = {
      'small': '14px',
      'medium': '16px', 
      'large': '18px',
      'extra-large': '20px'
    }[settings.fontSize] || '16px';

    return {
      fontSize: baseSize,
      filter: settings.highContrast ? 'contrast(1.5)' : 'none'
    };
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-soft">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus-visible-ring rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="visual-settings-content"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Eye" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Configuración Visual</h3>
            <p className="text-sm text-muted-foreground">Personaliza la apariencia</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>

      {isExpanded && (
        <div id="visual-settings-content" className="px-6 pb-6 space-y-6">
          {/* Theme Selection */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Palette" size={16} className="mr-2 text-primary" />
              Tema de Apariencia
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleThemeChange('light')}
                className={`
                  flex items-center justify-center p-4 rounded-lg border transition-all duration-200 focus-visible-ring
                  ${settings.theme === 'light' ?'bg-primary text-primary-foreground border-primary' :'bg-surface border-border hover:bg-muted'
                  }
                `}
                aria-pressed={settings.theme === 'light'}
              >
                <Icon name="Sun" size={20} className="mr-2" />
                <span className="font-medium">Claro</span>
              </button>
              <button
                onClick={() => handleThemeChange('dark')}
                className={`
                  flex items-center justify-center p-4 rounded-lg border transition-all duration-200 focus-visible-ring
                  ${settings.theme === 'dark' ?'bg-primary text-primary-foreground border-primary' :'bg-surface border-border hover:bg-muted'
                  }
                `}
                aria-pressed={settings.theme === 'dark'}
              >
                <Icon name="Moon" size={20} className="mr-2" />
                <span className="font-medium">Oscuro</span>
              </button>
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Type" size={16} className="mr-2 text-secondary" />
              Tamaño de Texto
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {fontSizeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSliderChange('fontSize', option.value)}
                  className={`
                    p-3 rounded-lg border text-center transition-all duration-200 focus-visible-ring
                    ${settings.fontSize === option.value
                      ? 'bg-secondary text-secondary-foreground border-secondary'
                      : 'bg-surface border-border hover:bg-muted'
                    }
                  `}
                  aria-pressed={settings.fontSize === option.value}
                >
                  <div className="font-medium text-sm">{option.label}</div>
                  <div className="text-xs mt-1 opacity-70">{option.size}</div>
                </button>
              ))}
            </div>
            
            {/* Preview */}
            <div className="bg-muted/30 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">Vista previa:</p>
              <p 
                className="text-foreground transition-all duration-200"
                style={getPreviewStyle()}
              >
                {previewText}
              </p>
            </div>
          </div>

          {/* Landmark Overlay Preferences */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Target" size={16} className="mr-2 text-accent" />
              Estilo de Puntos de Referencia
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {landmarkStyles.map((style) => (
                <button
                  key={style.value}
                  onClick={() => handleSliderChange('landmarkStyle', style.value)}
                  className={`
                    flex flex-col items-center p-3 rounded-lg border transition-all duration-200 focus-visible-ring
                    ${settings.landmarkStyle === style.value
                      ? 'bg-accent text-accent-foreground border-accent'
                      : 'bg-surface border-border hover:bg-muted'
                    }
                  `}
                  aria-pressed={settings.landmarkStyle === style.value}
                >
                  <Icon name={style.icon} size={20} className="mb-1" />
                  <span className="text-xs font-medium">{style.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Landmark Opacity */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Opacidad de Puntos de Referencia
            </label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.1"
              value={settings.landmarkOpacity}
              onChange={(e) => handleSliderChange('landmarkOpacity', parseFloat(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              aria-label="Ajustar opacidad de puntos de referencia"
              disabled={settings.landmarkStyle === 'none'}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Transparente</span>
              <span className="font-medium text-foreground">
                {Math.round(settings.landmarkOpacity * 100)}%
              </span>
              <span>Opaco</span>
            </div>
          </div>

          {/* Visual Toggles */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Settings" size={16} className="mr-2 text-success" />
              Opciones Visuales
            </h4>

            <Checkbox
              label="Alto Contraste"
              description="Aumenta el contraste para mejor visibilidad"
              checked={settings.highContrast}
              onChange={(e) => handleToggleChange('highContrast', e.target.checked)}
            />

            <Checkbox
              label="Mostrar Cuadrícula de Referencia"
              description="Superpone una cuadrícula en el video para mejor orientación"
              checked={settings.showGrid}
              onChange={(e) => handleToggleChange('showGrid', e.target.checked)}
            />

            <Checkbox
              label="Indicadores de Confianza"
              description="Muestra barras de confianza junto a las traducciones"
              checked={settings.showConfidence}
              onChange={(e) => handleToggleChange('showConfidence', e.target.checked)}
            />

            <Checkbox
              label="Animaciones Suaves"
              description="Habilita transiciones y animaciones en la interfaz"
              checked={settings.smoothAnimations}
              onChange={(e) => handleToggleChange('smoothAnimations', e.target.checked)}
            />

            <Checkbox
              label="Modo Pantalla Completa Automático"
              description="Cambiar a pantalla completa durante traducciones activas"
              checked={settings.autoFullscreen}
              onChange={(e) => handleToggleChange('autoFullscreen', e.target.checked)}
            />
          </div>

          {/* Color Customization */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Paintbrush" size={16} className="mr-2 text-warning" />
              Colores de Acento
            </h4>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {[
                { name: 'blue', color: '#2563EB', label: 'Azul' },
                { name: 'purple', color: '#7C3AED', label: 'Morado' },
                { name: 'green', color: '#059669', label: 'Verde' },
                { name: 'orange', color: '#F59E0B', label: 'Naranja' },
                { name: 'red', color: '#DC2626', label: 'Rojo' },
                { name: 'pink', color: '#EC4899', label: 'Rosa' }
              ].map((colorOption) => (
                <button
                  key={colorOption.name}
                  onClick={() => handleSliderChange('accentColor', colorOption.name)}
                  className={`
                    w-12 h-12 rounded-lg border-2 transition-all duration-200 focus-visible-ring
                    ${settings.accentColor === colorOption.name
                      ? 'border-foreground scale-110'
                      : 'border-border hover:scale-105'
                    }
                  `}
                  style={{ backgroundColor: colorOption.color }}
                  aria-label={`Seleccionar color ${colorOption.label}`}
                  title={colorOption.label}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisualSettingsCard;
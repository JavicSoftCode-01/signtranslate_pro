import React from 'react';
import Icon from '../../../components/AppIcon';


const ModeToggle = ({ 
  currentMode = 'asl-to-text', 
  onModeChange, 
  isActive = false,
  className = '' 
}) => {
  const modes = [
    {
      id: 'asl-to-text',
      label: 'ASL a Texto',
      shortLabel: 'ASL→Texto',
      icon: 'Hand',
      description: 'Traduce lenguaje de señas a texto',
      color: 'text-primary'
    },
    {
      id: 'voice-to-text',
      label: 'Voz a Texto',
      shortLabel: 'Voz→Texto',
      icon: 'Mic',
      description: 'Convierte voz a texto',
      color: 'text-secondary'
    },
    {
      id: 'bidirectional',
      label: 'Bidireccional',
      shortLabel: 'Bidireccional',
      icon: 'ArrowLeftRight',
      description: 'Comunicación en ambas direcciones',
      color: 'text-accent'
    }
  ];

  const currentModeData = modes.find(mode => mode.id === currentMode);

  return (
    <div className={`bg-surface border border-border rounded-2xl p-4 ${className}`}>
      {/* Current Mode Display */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center`}>
            <Icon 
              name={currentModeData?.icon || 'Hand'} 
              size={20} 
              className={currentModeData?.color || 'text-primary'} 
            />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {currentModeData?.label || 'Modo de traducción'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentModeData?.description || 'Selecciona un modo de traducción'}
            </p>
          </div>
        </div>
        
        <div className={`
          px-3 py-1 rounded-full text-xs font-medium
          ${isActive 
            ? 'bg-success/10 text-success border border-success/20' :'bg-muted text-muted-foreground'
          }
        `}>
          {isActive ? 'Activo' : 'Inactivo'}
        </div>
      </div>

      {/* Mode Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground mb-2">
          Seleccionar modo
        </label>
        
        {/* Desktop: Horizontal Layout */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`
                flex flex-col items-center p-3 rounded-xl border transition-all duration-200
                ${currentMode === mode.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-soft'
                  : 'bg-surface text-foreground border-border hover:bg-muted hover:border-muted-foreground/20'
                }
              `}
              aria-pressed={currentMode === mode.id}
            >
              <Icon 
                name={mode.icon} 
                size={20} 
                className={`mb-2 ${currentMode === mode.id ? 'text-primary-foreground' : mode.color}`}
              />
              <span className="text-xs font-medium text-center leading-tight">
                {mode.shortLabel}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile: Vertical Layout */}
        <div className="md:hidden space-y-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`
                w-full flex items-center p-3 rounded-xl border transition-all duration-200
                ${currentMode === mode.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-soft'
                  : 'bg-surface text-foreground border-border hover:bg-muted'
                }
              `}
              aria-pressed={currentMode === mode.id}
            >
              <Icon 
                name={mode.icon} 
                size={20} 
                className={`mr-3 ${currentMode === mode.id ? 'text-primary-foreground' : mode.color}`}
              />
              <div className="text-left">
                <div className="font-medium">{mode.label}</div>
                <div className={`text-xs ${currentMode === mode.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {mode.description}
                </div>
              </div>
              {currentMode === mode.id && (
                <Icon name="Check" size={16} className="ml-auto text-primary-foreground" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mode-specific Settings */}
      {currentMode === 'voice-to-text' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-foreground">
                Detección automática
              </label>
              <p className="text-xs text-muted-foreground">
                Iniciar grabación automáticamente
              </p>
            </div>
            <button
              className="relative w-11 h-6 bg-primary rounded-full transition-colors duration-200"
              role="switch"
              aria-checked="true"
            >
              <div className="absolute top-0.5 translate-x-5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200" />
            </button>
          </div>
        </div>
      )}

      {currentMode === 'bidirectional' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-center">
            <Icon name="ArrowLeftRight" size={24} className="text-accent mb-2 mx-auto" />
            <p className="text-sm text-muted-foreground">
              Modo bidireccional activo\nCambia automáticamente entre ASL y voz
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModeToggle;
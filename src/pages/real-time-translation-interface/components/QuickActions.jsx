import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ 
  onStartRecording, 
  onStopRecording, 
  isRecording = false,
  onPlayback,
  onSaveSession,
  className = '' 
}) => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handlePlayback = async () => {
    setIsPlaying(true);
    try {
      await onPlayback?.();
      // Simulate playback duration
      setTimeout(() => setIsPlaying(false), 3000);
    } catch (error) {
      setIsPlaying(false);
    }
  };

  const handleSaveSession = async () => {
    setIsSaving(true);
    try {
      await onSaveSession?.();
      setTimeout(() => setIsSaving(false), 1500);
    } catch (error) {
      setIsSaving(false);
    }
  };

  const handleViewHistory = () => {
    navigate('/translation-history-conversations');
  };

  const handleOpenSettings = () => {
    navigate('/settings-personalization');
  };

  const quickActionButtons = [
    {
      id: 'record',
      label: isRecording ? 'Detener grabación' : 'Iniciar grabación',
      icon: isRecording ? 'Square' : 'Circle',
      variant: isRecording ? 'destructive' : 'default',
      onClick: isRecording ? onStopRecording : onStartRecording,
      loading: false,
      disabled: false
    },
    {
      id: 'playback',
      label: 'Reproducir último',
      icon: 'Play',
      variant: 'outline',
      onClick: handlePlayback,
      loading: isPlaying,
      disabled: isPlaying
    },
    {
      id: 'save',
      label: 'Guardar sesión',
      icon: 'Save',
      variant: 'outline',
      onClick: handleSaveSession,
      loading: isSaving,
      disabled: isSaving
    },
    {
      id: 'history',
      label: 'Ver historial',
      icon: 'History',
      variant: 'ghost',
      onClick: handleViewHistory,
      loading: false,
      disabled: false
    }
  ];

  const settingsActions = [
    {
      id: 'settings',
      label: 'Configuración',
      icon: 'Settings',
      onClick: handleOpenSettings
    },
    {
      id: 'help',
      label: 'Ayuda',
      icon: 'HelpCircle',
      onClick: () => console.log('Help clicked')
    }
  ];

  return (
    <div className={`bg-surface border border-border rounded-2xl p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={20} className="text-accent" />
          <h3 className="font-semibold text-foreground">Acciones rápidas</h3>
        </div>
        
        <div className="flex items-center space-x-1">
          {settingsActions.map((action) => (
            <Button
              key={action.id}
              variant="ghost"
              size="icon"
              onClick={action.onClick}
              aria-label={action.label}
            >
              <Icon name={action.icon} size={16} />
            </Button>
          ))}
        </div>
      </div>

      {/* Main Actions - Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-3 mb-4">
        {quickActionButtons.map((button) => (
          <Button
            key={button.id}
            variant={button.variant}
            size="lg"
            onClick={button.onClick}
            loading={button.loading}
            disabled={button.disabled}
            iconName={button.icon}
            iconPosition="left"
            className="justify-start"
          >
            {button.label}
          </Button>
        ))}
      </div>

      {/* Main Actions - Mobile Stack */}
      <div className="md:hidden space-y-2 mb-4">
        {quickActionButtons.map((button) => (
          <Button
            key={button.id}
            variant={button.variant}
            size="lg"
            fullWidth
            onClick={button.onClick}
            loading={button.loading}
            disabled={button.disabled}
            iconName={button.icon}
            iconPosition="left"
          >
            {button.label}
          </Button>
        ))}
      </div>

      {/* Session Status */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-muted-foreground">Sesión actual:</span>
            <span className="text-foreground font-medium">
              {isRecording ? 'Grabando...' : '00:00:00'}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              isRecording ? 'bg-error animate-pulse' : 'bg-muted'
            }`} />
            <span className="text-xs text-muted-foreground">
              {isRecording ? 'Activa' : 'Inactiva'}
            </span>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Keyboard" size={16} className="text-muted-foreground mt-0.5" />
          <div className="text-xs text-muted-foreground">
            <p className="font-medium mb-1">Atajos de teclado:</p>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span>Iniciar/Detener grabación</span>
                <kbd className="px-2 py-1 bg-surface border border-border rounded text-xs">
                  Espacio
                </kbd>
              </div>
              <div className="flex items-center justify-between">
                <span>Reproducir último</span>
                <kbd className="px-2 py-1 bg-surface border border-border rounded text-xs">
                  P
                </kbd>
              </div>
              <div className="flex items-center justify-between">
                <span>Guardar sesión</span>
                <kbd className="px-2 py-1 bg-surface border border-border rounded text-xs">
                  Ctrl + S
                </kbd>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SettingsDrawer = ({ 
  isOpen = false, 
  onClose, 
  className = '' 
}) => {
  const [settings, setSettings] = useState({
    sensitivity: 75,
    grammarCorrection: true,
    autoSave: true,
    audioVolume: 80,
    speechRate: 1.0,
    confidenceThreshold: 60,
    showLandmarks: true,
    darkMode: false,
    language: 'es',
    notifications: true
  });

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('translationSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  useEffect(() => {
    // Save settings to localStorage
    localStorage.setItem('translationSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetSettings = () => {
    const defaultSettings = {
      sensitivity: 75,
      grammarCorrection: true,
      autoSave: true,
      audioVolume: 80,
      speechRate: 1.0,
      confidenceThreshold: 60,
      showLandmarks: true,
      darkMode: false,
      language: 'es',
      notifications: true
    };
    setSettings(defaultSettings);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-100 lg:z-50"
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Drawer Content */}
      <div className={`
        absolute right-0 top-0 h-full w-full lg:w-96 bg-surface border-l border-border
        transform transition-transform duration-300 ease-out overflow-y-auto
        ${className}
      `}>
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-6 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Settings" size={24} className="text-primary" />
              <h2 id="settings-title" className="text-xl font-semibold text-foreground">
                Configuración
              </h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Cerrar configuración"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="p-6 space-y-8">
          {/* Detection Settings */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Eye" size={20} className="mr-2 text-primary" />
              Detección
            </h3>
            
            <div className="space-y-4">
              {/* Sensitivity */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sensibilidad de detección: {settings.sensitivity}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.sensitivity}
                  onChange={(e) => updateSetting('sensitivity', parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Baja</span>
                  <span>Alta</span>
                </div>
              </div>

              {/* Confidence Threshold */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Umbral de confianza: {settings.confidenceThreshold}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.confidenceThreshold}
                  onChange={(e) => updateSetting('confidenceThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Mínimo nivel de confianza para mostrar traducciones
                </p>
              </div>

              {/* Show Landmarks */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Mostrar puntos de referencia
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Visualizar detección de manos en cámara
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('showLandmarks', !settings.showLandmarks)}
                  className={`
                    relative w-11 h-6 rounded-full transition-colors duration-200
                    ${settings.showLandmarks ? 'bg-primary' : 'bg-muted'}
                  `}
                  role="switch"
                  aria-checked={settings.showLandmarks}
                >
                  <div className={`
                    absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                    ${settings.showLandmarks ? 'translate-x-5' : 'translate-x-0.5'}
                  `} />
                </button>
              </div>
            </div>
          </div>

          {/* Audio Settings */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Volume2" size={20} className="mr-2 text-secondary" />
              Audio
            </h3>
            
            <div className="space-y-4">
              {/* Volume */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Volumen: {settings.audioVolume}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.audioVolume}
                  onChange={(e) => updateSetting('audioVolume', parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Speech Rate */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Velocidad de voz: {settings.speechRate}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={settings.speechRate}
                  onChange={(e) => updateSetting('speechRate', parseFloat(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Lenta</span>
                  <span>Rápida</span>
                </div>
              </div>
            </div>
          </div>

          {/* Translation Settings */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Languages" size={20} className="mr-2 text-accent" />
              Traducción
            </h3>
            
            <div className="space-y-4">
              {/* Grammar Correction */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Corrección gramatical
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Mejorar gramática automáticamente
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('grammarCorrection', !settings.grammarCorrection)}
                  className={`
                    relative w-11 h-6 rounded-full transition-colors duration-200
                    ${settings.grammarCorrection ? 'bg-primary' : 'bg-muted'}
                  `}
                  role="switch"
                  aria-checked={settings.grammarCorrection}
                >
                  <div className={`
                    absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                    ${settings.grammarCorrection ? 'translate-x-5' : 'translate-x-0.5'}
                  `} />
                </button>
              </div>

              {/* Language Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Idioma de traducción
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => updateSetting('language', e.target.value)}
                  className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="es">Español</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>
            </div>
          </div>

          {/* General Settings */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Sliders" size={20} className="mr-2 text-muted-foreground" />
              General
            </h3>
            
            <div className="space-y-4">
              {/* Auto Save */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Guardado automático
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Guardar sesiones automáticamente
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('autoSave', !settings.autoSave)}
                  className={`
                    relative w-11 h-6 rounded-full transition-colors duration-200
                    ${settings.autoSave ? 'bg-primary' : 'bg-muted'}
                  `}
                  role="switch"
                  aria-checked={settings.autoSave}
                >
                  <div className={`
                    absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                    ${settings.autoSave ? 'translate-x-5' : 'translate-x-0.5'}
                  `} />
                </button>
              </div>

              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Notificaciones
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Recibir alertas del sistema
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('notifications', !settings.notifications)}
                  className={`
                    relative w-11 h-6 rounded-full transition-colors duration-200
                    ${settings.notifications ? 'bg-primary' : 'bg-muted'}
                  `}
                  role="switch"
                  aria-checked={settings.notifications}
                >
                  <div className={`
                    absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                    ${settings.notifications ? 'translate-x-5' : 'translate-x-0.5'}
                  `} />
                </button>
              </div>

              {/* Dark Mode */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">
                    Modo oscuro
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Cambiar tema de la aplicación
                  </p>
                </div>
                <button
                  onClick={() => updateSetting('darkMode', !settings.darkMode)}
                  className={`
                    relative w-11 h-6 rounded-full transition-colors duration-200
                    ${settings.darkMode ? 'bg-primary' : 'bg-muted'}
                  `}
                  role="switch"
                  aria-checked={settings.darkMode}
                >
                  <div className={`
                    absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200
                    ${settings.darkMode ? 'translate-x-5' : 'translate-x-0.5'}
                  `} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-surface border-t border-border p-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={resetSettings}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Restablecer
            </Button>
            
            <Button
              variant="default"
              onClick={onClose}
              iconName="Check"
              iconPosition="left"
            >
              Guardar cambios
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsDrawer;